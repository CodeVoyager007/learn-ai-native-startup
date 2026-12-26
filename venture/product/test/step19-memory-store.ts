/** In-memory RunStore for tests. Each method finishes without awaiting, so it is atomic. */
import { toCaseRow, type CaseRow, type Matter, type StoredCaseRow } from "../src/expiry-run/case-file.ts";
import {
  assertOneCompany,
  type DeliveredEvent,
  type DraftTransition,
  type EventPosition,
  type OutboxEvent,
  type ReturnDraftRecord,
  type RunChange,
  type RunStore,
} from "../src/expiry-run/run-store.ts";

type Shop = { shopId: string; ownerSubject: string | null };

export class MemoryRunStore implements RunStore {
  #companies = new Map<string, Shop[]>();
  #starts = new Map<string, { instanceId: string; at: number }>();
  #matters = new Map<string, Matter>();
  #records: CaseRow[] = [];
  #drafts: ReturnDraftRecord[] = [];
  #outbox: Array<{ event: OutboxEvent; publishedAt: number | null }> = [];
  #consumed = new Map<string, number>();

  reset(): void {
    this.#companies.clear();
    this.#starts.clear();
    this.#matters.clear();
    this.#records = [];
    this.#drafts = [];
    this.#outbox = [];
    this.#consumed.clear();
  }

  seedCompany(companyId: string, shops: Shop[]): void {
    this.#companies.set(companyId, shops);
  }

  async listActiveCompanies() {
    return [...this.#companies.keys()];
  }
  async listShops(companyId: string) {
    return structuredClone(this.#companies.get(companyId) ?? []);
  }
  async findStart(runId: string) {
    return this.#starts.get(runId)?.instanceId ?? null;
  }
  async recordStart(runId: string, instanceId: string) {
    if (!this.#starts.has(runId)) this.#starts.set(runId, { instanceId, at: Date.now() });
  }
  async startedAt(companyId: string, runId: string): Promise<number | null> {
    return runId.startsWith(`company:${companyId}:`) ? (this.#starts.get(runId)?.at ?? null) : null;
  }

  async commit(companyId: string, change: RunChange) {
    assertOneCompany(companyId, change);
    const known = new Set([...this.#matters.keys(), ...(change.matters ?? []).map((m) => m.matterId)]);
    for (const row of [...(change.records ?? []), ...(change.drafts ?? [])]) {
      if (!known.has(row.matterId)) throw new Error(`matter not found: ${row.matterId}`);
    }
    const copy = structuredClone(change);
    for (const m of copy.matters ?? []) if (!this.#matters.has(m.matterId)) this.#matters.set(m.matterId, m);
    for (const r of copy.records ?? []) {
      if (!this.#records.some((x) => x.recordId === r.recordId)) this.#records.push(toCaseRow(r));
    }
    for (const d of copy.drafts ?? []) if (!this.#drafts.some((x) => x.draftId === d.draftId)) this.#drafts.push(d);
    let fresh = 0;
    for (const event of copy.events ?? []) {
      if (!this.#outbox.some((x) => x.event.companyId === companyId && x.event.eventId === event.eventId)) {
        this.#outbox.push({ event, publishedAt: null });
        fresh += 1;
      }
    }
    return fresh;
  }

  async transitionDraft(companyId: string, move: DraftTransition) {
    assertOneCompany(companyId, { records: move.records, events: move.events });
    const draft = this.#drafts.find((d) => d.companyId === companyId && d.draftId === move.draftId);
    if (draft === undefined || draft.status !== move.expect.status || draft.version !== move.expect.version) return false;
    if (move.expect.tokenHash !== undefined && draft.tokenHash !== move.expect.tokenHash) return false;
    await this.commit(companyId, { records: move.records, events: move.events });
    Object.assign(draft, structuredClone(move.patch));
    return true;
  }

  async getDraft(companyId: string, draftId: string) {
    return structuredClone(this.#drafts.find((d) => d.companyId === companyId && d.draftId === draftId) ?? null);
  }
  async listDrafts(companyId: string, filter: { runId?: string; shopId?: string }) {
    return structuredClone(
      this.#drafts.filter(
        (d) =>
          d.companyId === companyId &&
          (filter.runId === undefined || d.runId === filter.runId) &&
          (filter.shopId === undefined || d.shopId === filter.shopId),
      ),
    );
  }
  async listRecords(companyId: string, matterId: string): Promise<StoredCaseRow[]> {
    const rows = this.#records.filter((r) => r.companyId === companyId && r.matterId === matterId);
    return structuredClone(rows.map((r) => ({ ...r, superseded: rows.some((x) => x.supersedesId === r.recordId) })));
  }
  async listUnpublished(companyId: string, limit: number) {
    const rows = this.#outbox.filter((x) => x.event.companyId === companyId && x.publishedAt === null);
    return structuredClone(rows.slice(0, limit).map((x) => x.event));
  }
  async markPublished(companyId: string, eventIds: string[], at: number) {
    for (const x of this.#outbox) if (x.event.companyId === companyId && eventIds.includes(x.event.eventId)) x.publishedAt = at;
  }
  async listDelivered(companyId: string, types: OutboxEvent["type"][], after: EventPosition, limit: number): Promise<DeliveredEvent[]> {
    return this.#outbox
      .filter(({ event }) => event.companyId === companyId && types.includes(event.type))
      .map(({ event }) => ({ eventId: event.eventId, type: event.type, runId: event.payload.runId, at: this.#consumed.get(JSON.stringify([companyId, event.eventId])) ?? -1 }))
      .filter((e) => e.at > after.at || (e.at === after.at && e.eventId > after.eventId))
      .sort((a, b) => a.at - b.at || (a.eventId < b.eventId ? -1 : 1))
      .slice(0, limit);
  }
  async wasConsumed(companyId: string, eventId: string) {
    return this.#consumed.has(JSON.stringify([companyId, eventId]));
  }
  async consumeOnce(companyId: string, input: { eventId: string; at: number; records: RunChange["records"] }) {
    const key = JSON.stringify([companyId, input.eventId]);
    if (this.#consumed.has(key)) return false;
    await this.commit(companyId, { records: input.records });
    this.#consumed.set(key, input.at);
    return true;
  }
}
