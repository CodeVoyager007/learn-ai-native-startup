/**
 * Read-only keys for a shop's own software. The secret is shown once and only its hash is kept. A key acts for the
 * owner who made it, with the role they have now, so it stops when they leave or lose the role.
 */
import { neon } from "@neondatabase/serverless";
import { sha256Hex } from "../dsor/canonical.ts";
import { AS_LEDGER } from "../neon-roles.ts";

/** The founder's choice of 27 December 2026: keys can only read, for now. */
export const SCOPES = ["stock.read"] as const;
export type Scope = (typeof SCOPES)[number];
export const CALLS_A_MINUTE = 60;
export const MAX_KEYS = 10;

export type ApiKey = { keyId: string; name: string; scopes: Scope[]; createdAt: number; lastUsedAt: number | null; revoked: boolean };
export type KeyUse = { ok: true; companyId: string; createdBy: string; scopes: Scope[] } | { ok: false; reason: "unknown" | "too_many" };

export interface ApiKeyStore {
  /** False when the shop already has as many keys as it may. */
  add(companyId: string, key: { keyId: string; keyHash: string; name: string; createdBy: string }): Promise<boolean>;
  list(companyId: string): Promise<ApiKey[]>;
  /** False when there is no such working key in this shop. */
  revoke(companyId: string, keyId: string, by: string): Promise<boolean>;
  /** Counts the call. A stopped key is unknown at once. */
  use(keyHash: string, now: number): Promise<KeyUse>;
}

export const hashApiKey = (secret: string) => sha256Hex(`api-key:${secret}`);

export function newApiKey(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return `exp_${btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "")}`;
}

type Row = Record<string, unknown>;

export class NeonApiKeyStore implements ApiKeyStore {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(setting: "app.company_id" | "app.lookup_key_hash", value: string, query: string, params: unknown[]): Promise<Row[]> {
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER), txn.query("select set_config($1, $2, true)", [setting, value]), txn.query(query, params),
    ]);
    return results[2] as Row[];
  }

  async add(companyId: string, { keyId, keyHash, name, createdBy }: Parameters<ApiKeyStore["add"]>[1]): Promise<boolean> {
    const made = await this.#run("app.company_id", companyId,
      `insert into api_keys (key_id, company_id, key_hash, name, scopes, created_by)
       select $1, $2, $3, $4, $5::text[], $6 where (select count(*) from api_keys where company_id = $2 and revoked_at is null) < $7 returning 1`,
      [keyId, companyId, keyHash, name, SCOPES, createdBy, MAX_KEYS]);
    return made.length === 1;
  }

  async list(companyId: string): Promise<ApiKey[]> {
    const rows = await this.#run("app.company_id", companyId,
      `select key_id, name, scopes, extract(epoch from created_at) * 1000 as created, extract(epoch from last_used_at) * 1000 as used, revoked_at is not null as revoked
         from api_keys where company_id = $1 order by created_at desc, key_id`, [companyId]);
    return rows.map((r) => ({
      keyId: String(r.key_id), name: String(r.name), scopes: r.scopes as Scope[], createdAt: Number(r.created),
      lastUsedAt: r.used === null ? null : Number(r.used), revoked: r.revoked === true,
    }));
  }

  async revoke(companyId: string, keyId: string, by: string): Promise<boolean> {
    const stopped = await this.#run("app.company_id", companyId,
      "update api_keys set revoked_at = now(), revoked_by = $3 where company_id = $1 and key_id = $2 and revoked_at is null returning 1", [companyId, keyId, by]);
    return stopped.length === 1;
  }

  async use(keyHash: string, now: number): Promise<KeyUse> {
    const [found] = await this.#run("app.lookup_key_hash", keyHash, "select company_id from api_keys where key_hash = $1 and revoked_at is null", [keyHash]);
    if (found === undefined) return { ok: false, reason: "unknown" };
    const companyId = String(found.company_id);
    // Counted and checked in one statement, so calls at the same moment can't slip past the limit.
    const [used] = await this.#run("app.company_id", companyId,
      `update api_keys set last_used_at = now(), calls = case when minute = $2 then calls + 1 else 1 end, minute = $2
        where key_hash = $1 and revoked_at is null returning calls, created_by, scopes`, [keyHash, Math.floor(now / 60_000)]);
    if (used === undefined) return { ok: false, reason: "unknown" };
    if (Number(used.calls) > CALLS_A_MINUTE) return { ok: false, reason: "too_many" };
    return { ok: true, companyId, createdBy: String(used.created_by), scopes: used.scopes as Scope[] };
  }
}
