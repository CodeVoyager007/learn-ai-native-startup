/** Step 23: the monthly expiry run as a task, with a status tool for apps without Tasks. Made-up shops only. */
import { afterEach, describe, expect, it } from "vitest";
import { surfaceReturnDrafts, decideReturnDraft } from "../../src/expiry-run/owner-review.ts";
import { overrideExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { expiryRunId } from "../../src/expiry-run/starter.ts";
import { callTool, rpc, signInMcp, textOf } from "../mcp/client.ts";
import { overrideCustomer } from "../tenant/world.ts";
import { ask, EVERYTHING, EVENTS, longWorld, modern, reply, TASKS, type LongWorld } from "./world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
});

/** Starts the run the way an app without forms or Tasks does. */
async function start(w: LongWorld, token = w.owner) {
  const { confirmationCode } = (await callTool(w, token, "start_expiry_run")).result.structuredContent.needsConfirmation;
  return callTool(w, token, "start_expiry_run", { confirmationCode });
}
const status = async (w: LongWorld, token = w.owner, args = {}) => (await callTool(w, token, "get_job_status", args)).result;
const task = (w: LongWorld, token: string, taskId: string) => modern(w, token, "tasks/get", { taskId }, EVERYTHING);
const tenant = (w: LongWorld) => ({ companyId: w.a, shopId: "main", subject: w.ownerA.userId, role: "owner" as const, auth: { method: "session" as const, detail: "test" } });

describe("step 23 a job with a handle", () => {
  it("returns a task handle at once, reports the same status both ways, and gives the result at the end", async () => {
    const w = await longWorld();
    await using run = await w.watch();
    const asked = await ask(w, w.owner, "start_expiry_run", {}, EVERYTHING);
    const started = await reply(w, w.owner, "start_expiry_run", {}, asked.result.requestState, "accept", EVERYTHING);
    expect(started.result).toMatchObject({ resultType: "task", taskId: w.runId, status: "working", ttlMs: null, pollIntervalMs: expect.any(Number) });
    expect(Date.parse(started.result.createdAt)).not.toBeNaN();

    await run.waitForStepResult({ name: "relay prepared drafts" });
    const waiting = await task(w, w.owner, w.runId);
    expect(waiting.result).toMatchObject({ resultType: "complete", taskId: w.runId, status: "working" });
    expect(waiting.result.statusMessage).toMatch(/1 return draft is waiting for you/);
    const same = await status(w);
    expect(same.structuredContent).toMatchObject({ jobId: w.runId, state: "waiting_for_you", message: waiting.result.statusMessage, returnsWaiting: 1 });

    const [{ token }] = await surfaceReturnDrafts(w.runtime, tenant(w));
    await decideReturnDraft(w.runtime, token, "approve", tenant(w));
    const { relayOutbox } = await import("../../src/expiry-run/outbox.ts");
    const { testEnv } = await import("../tenant/world.ts");
    await relayOutbox({ store: w.store, queue: testEnv.EXPIRY_OUTBOX, companyId: w.a, now: w.clock.now });
    await run.waitForStatus("complete");
    const done = await task(w, w.owner, w.runId);
    expect(done.result).toMatchObject({ status: "completed", result: { structuredContent: { state: "finished", returnsApproved: 1, returnsWaiting: 0 } } });
    expect((await status(w, w.owner, { jobId: w.runId })).structuredContent).toEqual(done.result.result.structuredContent);
  });

  it("gives an app without Tasks an ordinary answer with the same handle, and never starts a second run", async () => {
    const w = await longWorld();
    await using run = await w.watch();
    const first = await start(w);
    expect(first.result.resultType).toBeUndefined();
    expect(first.result.structuredContent).toMatchObject({ jobId: w.runId, alreadyStarted: false });
    expect(textOf(first)).toContain("get_job_status");
    await run.waitForStepResult({ name: "relay prepared drafts" });
    // Already started, so there is nothing to confirm.
    const again = await callTool(w, w.owner, "start_expiry_run");
    expect(again.result.structuredContent).toMatchObject({ jobId: w.runId, alreadyStarted: true });
  });

  it("hides a job from another shop and from a viewer, exactly as if it did not exist", async () => {
    const w = await longWorld();
    const viewer = (await signInMcp(w, await w.join(w.ownerA, "viewer-a", "viewer"))).token;
    await using run = await w.watch();
    await start(w);
    await run.waitForStepResult({ name: "relay prepared drafts" });
    const missing = expiryRunId(w.b, "2026-11");
    const refusals = [await task(w, w.other, w.runId), await task(w, w.other, missing), await task(w, w.other, "nonsense"), await task(w, viewer, w.runId)];
    for (const { error } of refusals) expect(error).toMatchObject({ code: -32602, message: "Failed to retrieve task: Task not found" });
    const [theirs, none] = [await status(w, w.other, { jobId: w.runId }), await status(w, w.other, { jobId: missing })];
    expect(theirs).toEqual(none);
    expect(theirs.isError).toBe(true);
    expect((await status(w, viewer)).isError).toBe(true);
    // Only an owner may start one, so nobody else is even asked.
    expect((await callTool(w, viewer, "start_expiry_run")).result.isError).toBe(true);
  });

  it("carries no medicine, price or distributor in a status", async () => {
    const w = await longWorld();
    await using run = await w.watch();
    await start(w);
    await run.waitForStepResult({ name: "relay prepared drafts" });
    for (const text of [JSON.stringify(await status(w)), (await task(w, w.owner, w.runId)).text]) {
      expect(text).not.toMatch(/Medicine|ALPHA-1|45\.00|Distributor/);
    }
  });

  it("says a run failed when it ended without a result, and does not leave the person waiting", async () => {
    const w = await longWorld();
    await using run = await w.watch();
    await run.modify(async (m) => { await m.disableRetryDelays(); await m.mockStepError({ name: "list shops" }, new Error("made-up outage")); });
    await start(w);
    await run.waitForStatus("errored");
    expect((await status(w)).structuredContent).toMatchObject({ state: "failed", message: expect.stringMatching(/did not finish/) });
    expect((await task(w, w.owner, w.runId)).result).toMatchObject({ status: "failed", error: { code: -32603 } });
  });

  it("tells the app which extensions the server has, and refuses a task to an app that never said it knows them", async () => {
    const w = await longWorld();
    const { result } = await modern(w, w.owner, "server/discover");
    expect(Object.keys(result.capabilities.extensions).sort()).toEqual([EVENTS, TASKS]);
    expect((await modern(w, w.owner, "tasks/get", { taskId: w.runId })).error.code).toBe(-32021);
    expect((await rpc(w, w.owner, "tools/list")).result.tools.map((t: any) => t.name)).toContain("get_job_status");
  });
});

describe("step 23 status on the bill screen", () => {
  it("shows the run on the step 22 screen and in its text version, and the bill still opens when the status fails", async () => {
    const w = await longWorld();
    const { billRead, linkPhone, until, whatsapp } = await import("../tenant/world.ts");
    const viewer = await w.join(w.ownerA, "viewer-a", "viewer");
    const phone = `demo-${crypto.randomUUID().slice(0, 8)}`;
    await linkPhone(w, viewer, phone);
    w.photos.bill = billRead();
    await whatsapp(w, { from: phone, text: "bill photo", photo: "bill" });
    const { proposalId: itemId } = await until(async () => (await w.port.snapshot(w.a)).proposals[0]);
    const jobOf = async (tool: string) => (await callTool(w, w.owner, tool, { itemId })).result.structuredContent.jobStatus;
    expect(await jobOf("review_waiting_bill")).toBeNull();
    await using run = await w.watch();
    await start(w);
    await run.waitForStepResult({ name: "relay prepared drafts" });
    for (const tool of ["review_waiting_bill", "list_bill_lines"]) expect(await jobOf(tool)).toMatch(/1 return draft is waiting for you/);
    w.store.startedAt = async () => { throw new Error("made-up outage"); };
    expect(await jobOf("review_waiting_bill")).toBeNull();
  });
});
