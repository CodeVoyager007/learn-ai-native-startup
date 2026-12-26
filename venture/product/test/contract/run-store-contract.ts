/** One contract for every expiry-run store (memory in tests, Neon on the dev branch). Made-up data. */
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { matterIdOf, resumeMatter, type CaseEntry } from "../../src/expiry-run/case-file.ts";
import type { OutboxEvent, ReturnDraftRecord, RunStore } from "../../src/expiry-run/run-store.ts";
import { expiryRunId } from "../../src/expiry-run/starter.ts";

export type RunStoreHarness = {
  store: RunStore;
  seedCompany(companyId: string, shopId: string, ownerSubject: string): Promise<void>;
  cleanup(): Promise<void>;
};

const PERIOD = "2027-01";
const AT = Date.parse("2027-01-01T00:00:00.000Z");
const A = "test-company";
const B = "test-company-b";
const SHOP = "test-shop";
const RUN = expiryRunId(A, PERIOD);
const MATTER = matterIdOf(RUN, SHOP);

const matter = { matterId: MATTER, companyId: A, shopId: SHOP, runId: RUN, period: PERIOD, openedAt: AT };

function entry(id: string, over: Partial<CaseEntry> = {}): CaseEntry {
  return {
    recordId: `${MATTER}:${id}`, matterId: MATTER, companyId: A, shopId: SHOP, type: "run_started",
    data: { runId: RUN }, occurredAt: "2027-01-01T00:00:00.000Z", recordedAt: AT, ...over,
  };
}

function draft(over: Partial<ReturnDraftRecord> = {}): ReturnDraftRecord {
  return {
    draftId: "rdraft-demo-1", companyId: A, shopId: SHOP, runId: RUN, matterId: MATTER,
    distributor: "Demo Distributor (made-up)",
    lines: [{ medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00", condition: "expiring" }],
    fingerprint: "f1", asOf: "2027-01-01", throughDate: "2027-01-31", version: 1, status: "pending",
    tokenHash: null, linkExpiresAt: null, preparedRecordId: `${MATTER}:prepared`, createdAt: AT, updatedAt: AT, ...over,
  };
}

const event = (eventId: string, companyId = A): OutboxEvent => ({
  eventId, companyId, type: "drafts.prepared", payload: { runId: expiryRunId(companyId, PERIOD) }, createdAt: AT,
});

export function defineRunStoreContract(name: string, create: () => Promise<RunStoreHarness>): void {
  describe(`expiry run store contract: ${name}`, () => {
    let h: RunStoreHarness;
    beforeEach(async () => {
      h = await create();
      await h.cleanup();
      await h.seedCompany(A, SHOP, "demo-owner");
      await h.seedCompany(B, "test-shop-b", "demo-owner-b");
    });
    afterAll(async () => {
      await h?.cleanup();
    });

    it("lists companies for the schedule and each shop with its owner", async () => {
      expect([...(await h.store.listActiveCompanies())].sort()).toEqual([A, B]);
      expect(await h.store.listShops(A)).toEqual([{ shopId: SHOP, ownerSubject: "demo-owner" }]);
    });

    it("keeps one start record per run", async () => {
      expect(await h.store.findStart(RUN)).toBeNull();
      expect(await h.store.startedAt(A, RUN)).toBeNull();
      await h.store.recordStart(RUN, RUN);
      await h.store.recordStart(RUN, RUN);
      expect(await h.store.findStart(RUN)).toBe(RUN);
      expect(await h.store.startedAt(A, RUN)).toBeGreaterThan(Date.now() - 3_600_000);
      expect(await h.store.startedAt(B, RUN)).toBeNull();
    });

    it("lists delivered events in order, after a position, of the types asked for, for one company", async () => {
      const ended = { ...event("e3"), type: "run.ended" } as OutboxEvent;
      await h.store.commit(A, { events: [event("e1"), event("e2"), ended, event("e4")] });
      await h.store.commit(B, { events: [event("e1", B)] });
      const listed = async (companyId: string, after: { at: number; eventId: string }, limit = 10) =>
        (await h.store.listDelivered(companyId, ["drafts.prepared"], after, limit)).map((e) => e.eventId);
      const start = { at: AT, eventId: "" };
      // Written to the outbox is not delivered.
      expect(await listed(A, start)).toEqual([]);
      for (const [eventId, at] of [["e2", AT + 1], ["e1", AT + 1], ["e3", AT + 2], ["e4", AT + 3]] as const) await h.store.consumeOnce(A, { eventId, at, records: [] });
      expect(await listed(A, start)).toEqual(["e1", "e2", "e4"]);
      expect(await listed(A, start, 1)).toEqual(["e1"]);
      expect(await listed(A, { at: AT + 1, eventId: "e1" })).toEqual(["e2", "e4"]);
      expect(await listed(B, start)).toEqual([]);
      expect(await h.store.listDelivered(A, ["run.ended"], start, 10)).toEqual([{ eventId: "e3", type: "run.ended", runId: RUN, at: AT + 2 }]);
    });

    it("writes the change and its event together, and a repeat changes nothing", async () => {
      const change = { matters: [matter], records: [entry("start")], drafts: [draft()], events: [event("e1")] };
      await h.store.commit(A, change);
      await h.store.commit(A, change);
      expect(await h.store.listRecords(A, MATTER)).toHaveLength(1);
      expect(await h.store.listDrafts(A, { runId: RUN })).toEqual([draft()]);
      expect((await h.store.listUnpublished(A, 10)).map((e) => e.eventId)).toEqual(["e1"]);
    });

    it("writes neither the change nor the event when one part fails", async () => {
      const orphan = entry("orphan", { matterId: `${MATTER}-missing` });
      await expect(h.store.commit(A, { records: [orphan], events: [event("e-orphan")] })).rejects.toThrow();
      expect(await h.store.listUnpublished(A, 10)).toEqual([]);
    });

    it("assigns the origin itself, whatever the writer claims", async () => {
      const forged = { ...entry("d1", { type: "distributor_confirmed" }), origin: "observed" } as CaseEntry;
      await h.store.commit(A, {
        matters: [matter],
        records: [entry("start"), entry("ok", { type: "owner_approved" }), forged, entry("n1", { type: "worker_note" })],
      });
      const rows = await h.store.listRecords(A, MATTER);
      expect(rows.map((r) => [r.type, r.kind, r.origin])).toEqual([
        ["run_started", "episode", "observed"],
        ["owner_approved", "decision", "confirmed"],
        ["distributor_confirmed", "claim", "reported"],
        ["worker_note", "claim", "inferred"],
      ]);
      expect(rows[0]).toMatchObject({ occurredAt: "2027-01-01T00:00:00.000Z", recordedAt: AT });
    });

    it("supersedes by adding a record and leaves the old one as written", async () => {
      await h.store.commit(A, { matters: [matter], records: [entry("p1", { type: "draft_prepared", data: { n: 1 } })] });
      await h.store.commit(A, { records: [entry("p2", { type: "draft_prepared", data: { n: 2 }, supersedesId: `${MATTER}:p1` })] });
      const rows = await h.store.listRecords(A, MATTER);
      expect(rows.map((r) => [r.data, r.superseded])).toEqual([[{ n: 1 }, true], [{ n: 2 }, false]]);
    });

    it("moves a draft once, with its record and event, and never from an old version", async () => {
      await h.store.commit(A, { matters: [matter], drafts: [draft({ tokenHash: "h1", linkExpiresAt: AT + 1 })] });
      const move = {
        draftId: "rdraft-demo-1", expect: { status: "pending" as const, version: 1, tokenHash: "h1" },
        patch: { status: "approved" as const, tokenHash: null, linkExpiresAt: null, updatedAt: AT + 2 },
        records: [entry("approved", { type: "owner_approved" })], events: [event("e-approved")],
      };
      expect(await h.store.transitionDraft(A, { ...move, expect: { ...move.expect, tokenHash: "old" } })).toBe(false);
      // Another company cannot move the draft, with its own rows or with someone else's.
      expect(await h.store.transitionDraft(B, { ...move, records: [], events: [event("e-other", B)] })).toBe(false);
      expect(await h.store.listUnpublished(B, 10)).toEqual([]);
      await expect(h.store.transitionDraft(B, move)).rejects.toThrow("names another company");
      expect(await h.store.getDraft(A, "rdraft-demo-1")).toMatchObject({ status: "pending", tokenHash: "h1" });
      expect(await h.store.transitionDraft(A, move)).toBe(true);
      expect(await h.store.transitionDraft(A, move)).toBe(false);
      expect(await h.store.getDraft(A, "rdraft-demo-1")).toMatchObject({ status: "approved", tokenHash: null, version: 1 });
      expect(await h.store.listRecords(A, MATTER)).toHaveLength(1);
      expect(await h.store.listUnpublished(A, 10)).toHaveLength(1);
    });

    it("accepts an event once per company, with its records", async () => {
      await h.store.commit(A, { matters: [matter] });
      const records = [entry("conf", { type: "distributor_confirmed" })];
      expect(await h.store.consumeOnce(A, { eventId: "e1", at: AT, records })).toBe(true);
      expect(await h.store.consumeOnce(A, { eventId: "e1", at: AT, records })).toBe(false);
      expect(await h.store.wasConsumed(A, "e1")).toBe(true);
      expect(await h.store.wasConsumed(B, "e1")).toBe(false);
      expect(await h.store.consumeOnce(B, { eventId: "e1", at: AT, records: [] })).toBe(true);
      expect(await h.store.listRecords(A, MATTER)).toHaveLength(1);
    });

    it("marks events published for one company only", async () => {
      await h.store.commit(A, { events: [event("e1")] });
      await h.store.commit(B, { events: [event("e1", B)] });
      await h.store.markPublished(A, ["e1"], AT);
      expect(await h.store.listUnpublished(A, 10)).toEqual([]);
      expect(await h.store.listUnpublished(B, 10)).toHaveLength(1);
    });

    it("never writes or reads across companies", async () => {
      await h.store.commit(A, { matters: [matter], records: [entry("start")], drafts: [draft()] });
      await expect(h.store.commit(B, { records: [entry("x")] })).rejects.toThrow(/company/);
      expect(await h.store.listRecords(B, MATTER)).toEqual([]);
      expect(await h.store.getDraft(B, "rdraft-demo-1")).toBeNull();
      expect(await h.store.listDrafts(B, {})).toEqual([]);
    });

    it("lets a new worker with no chat history resume from the case file alone", async () => {
      const prepared = (id: string, draftId: string, quantity: number, supersedesId?: string) =>
        entry(id, { type: "draft_prepared", data: { draftId, distributor: "Demo (made-up)", lines: [{ quantity }] }, supersedesId });
      await h.store.commit(A, {
        matters: [matter],
        records: [
          entry("start"), prepared("p1", "d1", 6), prepared("p2", "d2", 4),
          entry("wait", { type: "waiting_on_owner", occurredAt: "2027-01-01T00:05:00.000Z", data: { runId: RUN } }),
          prepared("p1b", "d1", 5, `${MATTER}:p1`),
          entry("ok", { type: "owner_approved", data: { draftId: "d2" } }),
        ],
      });
      expect(resumeMatter(await h.store.listRecords(A, MATTER))).toEqual({
        runId: RUN, status: "waiting_on_owner", waitingSince: "2027-01-01T00:05:00.000Z", outcome: null,
        drafts: [
          { draftId: "d2", distributor: "Demo (made-up)", lines: [{ quantity: 4 }], status: "approved" },
          { draftId: "d1", distributor: "Demo (made-up)", lines: [{ quantity: 5 }], status: "pending" },
        ],
      });
    });
  });
}
