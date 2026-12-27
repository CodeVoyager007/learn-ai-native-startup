/** In-memory worker switches and API keys for tests. The real ones are checked on Neon. */
import type { WorkerStates, WorkerStatus } from "../src/platform/workers.ts";
import { CALLS_A_MINUTE, MAX_KEYS, SCOPES, type ApiKeyStore, type Scope } from "../src/tenant/api-keys.ts";

export function memoryWorkers(status: WorkerStatus | null = "active"): WorkerStates & { set(worker: string, next: WorkerStatus | null): void } {
  const states = new Map<string, WorkerStatus | null>();
  return {
    set: (worker, next) => void states.set(worker, next),
    status: async (worker) => (states.has(worker) ? states.get(worker)! : status),
  };
}

type Saved = { companyId: string; keyId: string; keyHash: string; name: string; createdBy: string; scopes: Scope[]; revoked: boolean; minute: number; calls: number };

export class MemoryApiKeys implements ApiKeyStore {
  rows: Saved[] = [];
  async add(companyId: string, key: Parameters<ApiKeyStore["add"]>[1]) {
    if (this.rows.filter((r) => r.companyId === companyId && !r.revoked).length >= MAX_KEYS) return false;
    this.rows.push({ companyId, ...key, scopes: [...SCOPES], revoked: false, minute: 0, calls: 0 });
    return true;
  }
  async list(companyId: string) {
    return this.rows.filter((r) => r.companyId === companyId).map(({ keyId, name, scopes, revoked, calls }) => ({ keyId, name, scopes, createdAt: 1, lastUsedAt: calls > 0 ? 1 : null, revoked }));
  }
  async revoke(companyId: string, keyId: string) {
    const row = this.rows.find((r) => r.companyId === companyId && r.keyId === keyId && !r.revoked);
    if (row === undefined) return false;
    row.revoked = true;
    return true;
  }
  async use(keyHash: string, now: number) {
    const row = this.rows.find((r) => r.keyHash === keyHash && !r.revoked);
    if (row === undefined) return { ok: false as const, reason: "unknown" as const };
    const minute = Math.floor(now / 60_000);
    row.calls = row.minute === minute ? row.calls + 1 : 1;
    row.minute = minute;
    return row.calls > CALLS_A_MINUTE ? { ok: false as const, reason: "too_many" as const } : { ok: true as const, companyId: row.companyId, createdBy: row.createdBy, scopes: row.scopes };
  }
}
