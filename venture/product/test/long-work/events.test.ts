/** Step 23: events that went through the Queue, served to the same shop only. Made-up shops only. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { overrideExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { callTool, signInMcp } from "../mcp/client.ts";
import { overrideCustomer } from "../tenant/world.ts";
import { EVERYTHING, longWorld, modern, type LongWorld } from "./world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
});

const poll = (w: LongWorld, token: string, name: string, cursor: string | null = null, over = {}) =>
  modern(w, token, "events/poll", { name, arguments: {}, cursor, ...over }, EVERYTHING);

describe("step 23 events", () => {
  it("lists the founder's two events", async () => {
    const w = await longWorld();
    const { result } = await modern(w, w.owner, "events/list", {}, EVERYTHING);
    expect(result.events.map((e: any) => [e.name, e.delivery])).toEqual([["returns.waiting_for_you", ["poll"]], ["run.finished", ["poll"]]]);
  });

  it("delivers each event once, after the Queue, with IDs and a short summary only, and to no other shop", async () => {
    const w = await longWorld();
    const viewer = (await signInMcp(w, await w.join(w.ownerA, "viewer-a", "viewer"))).token;
    const from = (await poll(w, w.owner, "returns.waiting_for_you")).result.cursor;
    const elsewhere = (await poll(w, w.other, "returns.waiting_for_you")).result.cursor;
    w.clock.now += 1000;
    await using run = await w.watch();
    await run.modify(async (m) => m.forceEventTimeout({ name: "wait for owner review" }));
    const { confirmationCode } = (await callTool(w, w.owner, "start_expiry_run")).result.structuredContent.needsConfirmation;
    await callTool(w, w.owner, "start_expiry_run", { confirmationCode });
    await run.waitForStatus("complete");

    for (const name of ["returns.waiting_for_you", "run.finished"]) {
      const got = await vi.waitFor(async () => {
        const answer = await poll(w, w.owner, name, from);
        expect(answer.result.events).toHaveLength(1);
        return answer;
      }, { timeout: 10_000, interval: 50 });
      const [event] = got.result.events;
      expect(event).toEqual({ eventId: expect.any(String), name, timestamp: expect.any(String), cursor: expect.any(String), data: { jobId: w.runId, summary: expect.any(String) } });
      expect(event.data.summary.length).toBeLessThan(120);
      expect(got.text).not.toMatch(/Medicine|ALPHA-1|45\.00|Distributor|Alpha/);
      expect((await poll(w, w.owner, name, got.result.cursor)).result.events).toEqual([]);
      const theirs = await poll(w, w.other, name, elsewhere);
      expect(theirs.result.events).toEqual([]);
      expect(theirs.text).not.toContain(w.a);
      // A viewer has no part in returns, so they get no events about them.
      expect((await poll(w, viewer, name, from)).error.code).toBe(-32024);
    }
    // Old events can be bounded by age, and the app is told some were left out.
    w.clock.now += 3_600_000;
    expect((await poll(w, w.owner, "run.finished", from, { maxAgeMs: 1000 })).result).toMatchObject({ events: [], truncated: true });
  });

  it("does not serve an event the Queue has not delivered yet", async () => {
    const w = await longWorld();
    const from = (await poll(w, w.owner, "run.finished")).result.cursor;
    w.clock.now += 1000;
    await w.store.commit(w.a, { events: [{ eventId: "e-1", companyId: w.a, type: "run.ended", payload: { runId: w.runId }, createdAt: w.clock.now }] });
    expect((await poll(w, w.owner, "run.finished", from)).result.events).toEqual([]);
  });

  it("refuses an unknown event and a cursor it did not write", async () => {
    const w = await longWorld();
    expect((await poll(w, w.owner, "bill.approved")).error.code).toBe(-32023);
    expect((await poll(w, w.owner, "run.finished", "' or 1=1")).error.code).toBe(-32602);
  });
});
