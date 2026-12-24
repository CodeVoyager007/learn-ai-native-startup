/** Step 19: the coordinator's state survives its object being evicted. */
import { evictDurableObject } from "cloudflare:test";
import { describe, expect, it } from "vitest";
import { expiryCoordinator } from "../src/expiry-run/coordinator-object.ts";
import { testEnv } from "./step19-fixtures.ts";

const object = (name: string) => expiryCoordinator(testEnv, name);
const work = (company: string, period = "2027-01") => ({
  lockKey: `${company}:${period}`, holder: `run-${company}-${period}`, costPkr: "200.00", period,
});

describe("step 19 coordinator object", () => {
  it("keeps locks, budget and the stop after eviction, and a running step can still finish", async () => {
    const stub = object("evict");
    const first = await stub.begin(work("a"));
    expect(first.ok).toBe(true);
    await stub.stop({ by: "human:founder", reason: "test stop" });
    await evictDurableObject(stub);
    expect(await stub.status()).toEqual({
      remainingPkr: "300.00", locks: ["a:2027-01"], stopped: { by: "human:founder", reason: "test stop" },
    });
    expect(await stub.begin(work("b"))).toEqual({ ok: false, reason: "stopped" });
    if (first.ok) expect(await stub.finish(first.ticket)).toEqual({ ok: true });
    await evictDurableObject(stub);
    expect((await stub.status()).locks).toEqual([]);
  });

  it("gives a retried step the same ticket and charges once, but refuses another holder", async () => {
    const stub = object("retry");
    const first = await stub.begin(work("a"));
    expect(await stub.begin(work("a"))).toEqual(first);
    expect((await stub.status()).remainingPkr).toBe("300.00");
    expect(await stub.begin({ ...work("a"), holder: "someone-else" })).toEqual({ ok: false, reason: "locked" });
  });

  it("refuses work over the budget and refills it in a new month", async () => {
    const stub = object("budget");
    await stub.begin(work("a"));
    await stub.begin(work("b"));
    expect(await stub.begin(work("c"))).toEqual({ ok: false, reason: "over_budget" });
    expect((await stub.begin(work("c", "2027-02"))).ok).toBe(true);
    expect((await stub.status()).locks).toHaveLength(3);
  });

  it("starts new work again after a person lifts the stop", async () => {
    const stub = object("resume");
    await stub.stop({ by: "human:founder", reason: "test" });
    await stub.resume();
    expect((await stub.begin(work("a"))).ok).toBe(true);
  });
});
