/**
 * Which member a WhatsApp number belongs to. A number is linked by sending, from that
 * phone, a one-time code shown to the signed-in member. Only the code's hash is kept.
 */
import { neon } from "@neondatabase/serverless";
import { sha256Hex } from "../dsor/canonical.ts";
import { AS_LEDGER } from "../neon-roles.ts";

export const LINK_CODE_TTL_MS = 10 * 60 * 1000;
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no letters that look like digits

export type LinkCode = { companyId: string; shopId: string; subject: string; codeHash: string; expiresAt: number };
export type Redeemed = "linked" | "invalid" | "number_taken";

export interface NumberStore {
  /** Replaces the member's earlier code. */
  createCode(code: LinkCode): Promise<void>;
  /** Uses the code once and links the phone. Moves the member from any earlier phone. */
  redeem(input: { codeHash: string; phone: string; now: number }): Promise<Redeemed>;
  unlinkMember(companyId: string, subject: string): Promise<void>;
  unlinkPhone(phone: string): Promise<void>;
  phoneOf(companyId: string, subject: string): Promise<{ phone: string; lastInboundAt: number } | null>;
  lastInbound(phone: string): Promise<number | null>;
  touch(companyId: string, phone: string, at: number): Promise<void>;
}

/** Eight letters from 31, so about 40 bits, good for ten minutes and one use. */
export function newLinkCode(): string {
  let code = "";
  while (code.length < 8) {
    for (const byte of crypto.getRandomValues(new Uint8Array(16))) {
      // Drops the uneven tail, so every letter is equally likely.
      if (byte < ALPHABET.length * 8 && code.length < 8) code += ALPHABET[byte % ALPHABET.length];
    }
  }
  return code;
}

export const hashLinkCode = (code: string) => sha256Hex(`whatsapp-link:${code.toUpperCase()}`);

type Row = Record<string, unknown>;
type Spec = [text: string, params: unknown[]];

export class NeonNumberStore implements NumberStore {
  readonly #sql: ReturnType<typeof neon>;

  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(settings: Record<string, string>, specs: Spec[]): Promise<Row[][]> {
    const entries = Object.entries(settings);
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER),
      ...entries.map(([name, value]) => txn.query("select set_config($1::text, $2::text, true)", [name, value])),
      ...specs.map(([text, params]) => txn.query(text, params)),
    ]);
    return results.slice(entries.length + 1) as unknown as Row[][];
  }

  async createCode({ companyId, shopId, subject, codeHash, expiresAt }: LinkCode): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [[
      `insert into whatsapp_link_codes (company_id, subject, shop_id, code_hash, expires_at) values ($1, $2, $3, $4, $5)
       on conflict (company_id, subject) do update set
         shop_id = excluded.shop_id, code_hash = excluded.code_hash, expires_at = excluded.expires_at`,
      [companyId, subject, shopId, codeHash, expiresAt],
    ]]);
  }

  async redeem({ codeHash, phone, now }: { codeHash: string; phone: string; now: number }): Promise<Redeemed> {
    const [found] = await this.#run({ "app.company_id": "", "app.lookup_code_hash": codeHash }, [
      ["select company_id from whatsapp_link_codes where code_hash = $1 and expires_at > $2", [codeHash, now]],
    ]);
    if (found.length === 0) return "invalid";
    const companyId = String(found[0].company_id);
    // Deleting the code claims it, so a second message with it finds nothing.
    const [claimed] = await this.#run({ "app.company_id": companyId }, [
      ["delete from whatsapp_link_codes where code_hash = $1 and expires_at > $2 returning subject, shop_id", [codeHash, now]],
    ]);
    if (claimed.length === 0) return "invalid";
    const subject = String(claimed[0].subject);
    const [, , mine] = await this.#run({ "app.company_id": companyId, "app.lookup_phone": phone }, [
      [
        `delete from linked_numbers where company_id = $1 and subject = $2 and phone <> $3
            and not exists (select 1 from linked_numbers taken where taken.phone = $3
                             and (taken.company_id <> $1 or taken.subject <> $2))`,
        [companyId, subject, phone],
      ],
      [
        `insert into linked_numbers (phone, company_id, shop_id, subject, opted_in_at, last_inbound_at)
         select $3, $1, $4, $2, $5, $5
          where not exists (select 1 from linked_numbers where company_id = $1 and subject = $2)
         on conflict (phone) do nothing`,
        [companyId, subject, phone, String(claimed[0].shop_id), now],
      ],
      ["select 1 as ok from linked_numbers where phone = $1 and company_id = $2 and subject = $3", [phone, companyId, subject]],
    ]);
    return mine.length === 1 ? "linked" : "number_taken";
  }

  async unlinkMember(companyId: string, subject: string): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [
      ["delete from linked_numbers where company_id = $1 and subject = $2", [companyId, subject]],
    ]);
  }

  async unlinkPhone(phone: string): Promise<void> {
    await this.#run({ "app.company_id": "", "app.lookup_phone": phone }, [
      ["delete from linked_numbers where phone = $1", [phone]],
    ]);
  }

  async phoneOf(companyId: string, subject: string): Promise<{ phone: string; lastInboundAt: number } | null> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      ["select phone, last_inbound_at from linked_numbers where company_id = $1 and subject = $2", [companyId, subject]],
    ]);
    return rows.length === 0 ? null : { phone: String(rows[0].phone), lastInboundAt: Number(rows[0].last_inbound_at ?? 0) };
  }

  async lastInbound(phone: string): Promise<number | null> {
    const [rows] = await this.#run({ "app.company_id": "", "app.lookup_phone": phone }, [
      ["select last_inbound_at from linked_numbers where phone = $1", [phone]],
    ]);
    return rows.length === 0 ? null : Number(rows[0].last_inbound_at ?? 0);
  }

  async touch(companyId: string, phone: string, at: number): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [
      ["update linked_numbers set last_inbound_at = $3 where company_id = $1 and phone = $2", [companyId, phone, at]],
    ]);
  }
}
