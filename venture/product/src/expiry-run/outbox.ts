/**
 * The outbox row is written in the same transaction as the change. The relay
 * sends it to the Queue and only then marks it published, so a crash can send it
 * twice but never lose it. The consumer accepts each event id once per company.
 */
import { matterIdOf, type CaseEntry } from "./case-file.ts";
import type { OutboxEvent, RunStore } from "./run-store.ts";
import { parseRunId } from "./workflow-id.ts";

const RELAY_BATCH = 50;

export type OutboxQueue = { sendBatch(messages: Array<{ body: OutboxEvent }>): Promise<unknown> };

export async function relayOutbox(input: {
  store: RunStore;
  queue: OutboxQueue;
  companyId: string;
  now: number;
}): Promise<number> {
  const { store, queue, companyId, now } = input;
  let sent = 0;
  for (;;) {
    const events = await store.listUnpublished(companyId, RELAY_BATCH);
    if (events.length === 0) return sent;
    await queue.sendBatch(events.map((body) => ({ body })));
    await store.markPublished(companyId, events.map((event) => event.eventId), now);
    sent += events.length;
  }
}

export type ConsumerDeps = {
  store: RunStore;
  now(): number;
  /** Must be safe to repeat: it runs before the event is marked handled. */
  notifyReviewed(runId: string): Promise<void>;
};

/** Throws when the event must be delivered again. */
export async function consumeEvent(
  event: OutboxEvent,
  deps: ConsumerDeps,
): Promise<"accepted" | "duplicate" | "unmatched"> {
  const { store } = deps;
  const { companyId, eventId } = event;
  const { runId } = event.payload;
  if (parseRunId(runId).companyId !== companyId) throw new Error("the event's run belongs to another company");
  if (await store.wasConsumed(companyId, eventId)) return "duplicate";

  const records: CaseEntry[] = [];
  let matched = true;
  const at = deps.now();

  if (event.type === "draft.decided") {
    const drafts = await store.listDrafts(companyId, { runId });
    if (!drafts.some((draft) => draft.status === "pending")) await deps.notifyReviewed(runId);
  }
  if (event.type === "distributor.confirmed") {
    const { draftId, distributor, creditPkr, simulated } = event.payload;
    const draft = await store.getDraft(companyId, draftId);
    matched = draft !== null && draft.runId === runId && draft.status === "approved";
    if (draft !== null && matched) {
      const matterId = matterIdOf(runId, draft.shopId);
      records.push({
        recordId: `${matterId}:event:${eventId}`,
        matterId,
        companyId,
        shopId: draft.shopId,
        type: "distributor_confirmed",
        data: { draftId, distributor, creditPkr, simulated },
        occurredAt: new Date(event.createdAt).toISOString(),
        recordedAt: at,
      });
    }
  }

  const fresh = await store.consumeOnce(companyId, { eventId, at, records });
  if (!fresh) return "duplicate";
  return matched ? "accepted" : "unmatched";
}
