/** Step 19: the real Workflow, Cron handler, Queue, webhook and review page, in the Workers runtime. Made-up data. */
import { createExecutionContext, createScheduledController, introspectWorkflowInstance, waitOnExecutionContext } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "../src/index.ts";
import { matterIdOf, resumeMatter } from "../src/expiry-run/case-file.ts";
import { expiryCoordinator } from "../src/expiry-run/coordinator-object.ts";
import { decideReturnDraft, surfaceReturnDrafts } from "../src/expiry-run/owner-review.ts";
import { closeRun, prepareShopDrafts } from "../src/expiry-run/prepare.ts";
import { overrideExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { expiryRunId } from "../src/expiry-run/starter.ts";
import { cloudflareInstanceId } from "../src/expiry-run/workflow-id.ts";
import { EXPIRY_CRON } from "../src/expiry-run/schedule.ts";
import { JAN_1, makeWorld, OWNER, SHOP, testEnv, type World } from "./step19-fixtures.ts";

const SIGNED_IN = { cookie: "made-up-owner", origin: "https://expiry-tracking.invalid" };
const runOf = (companyId: string, period = "2027-01") => expiryRunId(companyId, period);
const coordinator = () => expiryCoordinator(testEnv);
const watch = (runId: string) => introspectWorkflowInstance(testEnv.EXPIRY_RETURN, cloudflareInstanceId(runId));

async function world(companyId: string, options?: { emptyShelf?: boolean }): Promise<World> {
  const made = await makeWorld(companyId, options);
  overrideExpiryRuntime(async () => made.runtime);
  return made;
}
async function cron(at = JAN_1) {
  const ctx = createExecutionContext();
  await worker.scheduled(createScheduledController({ scheduledTime: at, cron: EXPIRY_CRON }), testEnv, ctx);
  await waitOnExecutionContext(ctx);
}
async function call(request: Request) {
  const ctx = createExecutionContext();
  const response = await worker.fetch(request, testEnv, ctx);
  await waitOnExecutionContext(ctx);
  return response;
}
const matterOf = async (w: World) => resumeMatter(await w.store.listRecords(w.companyId, matterIdOf(runOf(w.companyId), SHOP)));

async function confirmation(w: World, over: Record<string, unknown> = {}) {
  const [draft] = await w.store.listDrafts(w.companyId, {});
  const raw = JSON.stringify({
    eventId: "evt-1", companyId: w.companyId, runId: runOf(w.companyId), distributor: "Demo Distributor (made-up)",
    returnDraftId: draft.draftId, creditPkr: "270.00", simulated: true, ...over,
  });
  const at = String(Math.floor(w.clock.now / 1000));
  const key = await crypto.subtle.importKey("raw", w.webhookSecret as unknown as BufferSource, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${at}.${raw}`)))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  return new Request("https://expiry-tracking.invalid/webhooks/distributor-confirmation", {
    method: "POST", headers: { "x-sim-timestamp": at, "x-sim-signature": signature }, body: raw,
  });
}

afterEach(() => overrideExpiryRuntime(null));

describe("step 19 expiry return run", () => {
  it("runs from Cron to the owner's last decision, through the real Queue", async () => {
    const w = await world("flow-co");
    await using run = await watch(runOf("flow-co"));
    await cron();
    await cron();
    await run.waitForStepResult({ name: "relay prepared drafts" });
    expect(await w.store.findStart(runOf("flow-co"))).toBe(runOf("flow-co"));
    expect((await coordinator().status()).locks).toEqual([]);
    for (const { token } of await surfaceReturnDrafts(w.runtime, w.tenant)) {
      const body = new URLSearchParams({ token, decision: "approve" });
      const page = await call(new Request("https://expiry-tracking.invalid/expiry-return/review", { method: "POST", body, headers: SIGNED_IN }));
      expect(page.status).toBe(200);
    }
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toEqual({ status: "reviewed", runId: runOf("flow-co"), drafts: 2, approved: 2 });
    expect(await matterOf(w)).toMatchObject({ status: "ended", outcome: "reviewed" });
  });

  // A restart in the Cloudflare dashboard erases the steps, but our records stay.
  it("finishes a restarted run from its records instead of waiting for decisions already made", async () => {
    for (const [companyId, decided, status, approved] of [
      ["again-co", true, "reviewed", 1],
      ["again-quiet-co", false, "expired_unreviewed", 0],
    ] as const) {
      const w = await world(companyId);
      const runId = runOf(companyId);
      const shop = { runId, companyId, period: "2027-01", shopId: SHOP, ownerSubject: OWNER, asOf: "2027-01-01" };
      await prepareShopDrafts(w.runtime, shop);
      if (decided) {
        const [first, second] = await surfaceReturnDrafts(w.runtime, w.tenant);
        await decideReturnDraft(w.runtime, first.token, "approve", w.tenant);
        await decideReturnDraft(w.runtime, second.token, "reject", w.tenant);
      }
      await closeRun(w.runtime, { runId, companyId, shopIds: [SHOP] });
      const before = await w.store.listRecords(companyId, matterIdOf(runId, SHOP));

      await using run = await watch(runId);
      await cron();
      await run.waitForStatus("complete");
      expect(await run.getOutput()).toEqual({ status, runId, drafts: 2, approved });
      expect(await w.store.listRecords(companyId, matterIdOf(runId, SHOP))).toEqual(before);
    }
  }, 15_000);

  it("still waits after a restart while one draft is undecided", async () => {
    const w = await world("half-co");
    const runId = runOf("half-co");
    await prepareShopDrafts(w.runtime, { runId, companyId: "half-co", period: "2027-01", shopId: SHOP, ownerSubject: OWNER, asOf: "2027-01-01" });
    const [first] = await surfaceReturnDrafts(w.runtime, w.tenant);
    await decideReturnDraft(w.runtime, first.token, "approve", w.tenant);
    await using run = await watch(runId);
    await cron();
    await run.waitForStepResult({ name: "relay prepared drafts" });
    const [last] = await surfaceReturnDrafts(w.runtime, w.tenant);
    const body = new URLSearchParams({ token: last.token, decision: "reject" });
    await call(new Request("https://expiry-tracking.invalid/expiry-return/review", { method: "POST", body, headers: SIGNED_IN }));
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toEqual({ status: "reviewed", runId, drafts: 2, approved: 1 });
  });

  it("ends as expired_unreviewed after 7 quiet days, and a late link does nothing", async () => {
    const w = await world("quiet-co");
    await using run = await watch(runOf("quiet-co"));
    await run.modify(async (m) => m.forceEventTimeout({ name: "wait for owner review" }));
    await cron();
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toMatchObject({ status: "expired_unreviewed", drafts: 2, approved: 0 });
    expect(await matterOf(w)).toMatchObject({ status: "ended", outcome: "expired_unreviewed" });
    expect(await surfaceReturnDrafts(w.runtime, w.tenant)).toEqual([]);
  });

  it("never marks an owner who answered as unreviewed, even when the wake-up was lost", async () => {
    const w = await world("lost-co");
    const runId = runOf("lost-co");
    // The timeout is held back until both drafts are decided without any wake-up being sent.
    await using run = await watch(runId);
    const closing = w.store.listDrafts.bind(w.store);
    let answered = false;
    w.store.listDrafts = async (companyId, filter) => {
      const drafts = await closing(companyId, filter);
      if (!answered && filter.shopId === undefined && drafts.length === 2) {
        answered = true; // The check before the wait has seen two open drafts.
        const waiting = structuredClone(drafts);
        for (const { token } of await surfaceReturnDrafts(w.runtime, w.tenant)) await decideReturnDraft(w.runtime, token, "approve", w.tenant);
        return waiting;
      }
      return drafts;
    };
    await run.modify(async (m) => m.forceEventTimeout({ name: "wait for owner review" }));
    await cron();
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toEqual({ status: "reviewed", runId, drafts: 2, approved: 2 });
    expect(await matterOf(w)).toMatchObject({ status: "ended", outcome: "reviewed" });
  });

  it("ends at once when nothing needs returning", async () => {
    await world("empty-co", { emptyShelf: true });
    await using run = await watch(runOf("empty-co"));
    await cron();
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toMatchObject({ status: "nothing_to_return", drafts: 0 });
  });

  it("does no work while the stop switch is on", async () => {
    const w = await world("stopped-co");
    await coordinator().stop({ by: "human:founder", reason: "test" });
    try {
      await using run = await watch(runOf("stopped-co"));
      await run.modify(async (m) => m.disableRetryDelays());
      await cron();
      await run.waitForStatus("complete");
      expect(await run.getOutput()).toMatchObject({ status: "not_run", drafts: 0 });
      expect(await w.store.listDrafts("stopped-co", {})).toEqual([]);
    } finally {
      await coordinator().resume();
    }
  });

  it("refuses to run when the params name another company than the instance", async () => {
    const w = await world("victim-co");
    await using run = await watch(runOf("other-co"));
    await testEnv.EXPIRY_RETURN.create({
      id: cloudflareInstanceId(runOf("other-co")),
      params: { runId: runOf("victim-co"), companyId: "victim-co", period: "2027-01" },
    });
    await run.waitForStatus("errored");
    expect(await w.store.listDrafts("victim-co", {})).toEqual([]);
  });

  it("takes the month from the Karachi date, and one company's failure does not stop the next", async () => {
    const w = await world("second-co");
    w.store.seedCompany("bad:id", []);
    w.store.seedCompany("second-co", [{ shopId: SHOP, ownerSubject: null }]);
    await using run = await watch(runOf("second-co", "2027-02"));
    // 31 Jan 20:00 UTC is already 1 Feb in Karachi.
    await expect(cron(Date.parse("2027-01-31T20:00:00.000Z"))).rejects.toThrow(/bad:id/);
    await run.waitForStatus("complete");
    expect(await w.store.findStart(runOf("second-co", "2027-02"))).not.toBeNull();
  });

  it("records a signed distributor confirmation once, as reported, for its own company only", async () => {
    const w = await world("hook-co");
    await using run = await watch(runOf("hook-co"));
    await cron();
    await run.waitForStepResult({ name: "relay prepared drafts" });
    const [surfaced] = await surfaceReturnDrafts(w.runtime, w.tenant);
    await decideReturnDraft(w.runtime, surfaced.token, "approve", w.tenant);
    expect(await (await call(await confirmation(w))).json()).toMatchObject({ status: "accepted" });
    expect(await (await call(await confirmation(w))).json()).toMatchObject({ status: "duplicate" });
    expect((await call(await confirmation(w, { companyId: "victim-co" }))).status).toBe(401);
    expect((await call(await confirmation(w, { eventId: "evt-2", runId: runOf("victim-co") }))).status).toBe(400);
    const reported = async () =>
      (await w.store.listRecords("hook-co", matterIdOf(runOf("hook-co"), SHOP))).filter((r) => r.origin === "reported");
    await vi.waitFor(async () => expect(await reported()).toHaveLength(1), { timeout: 10_000, interval: 50 });
  });

  it("shows the draft on GET without deciding it, and escapes what came from outside", async () => {
    const w = await world("page-co");
    await using run = await watch(runOf("page-co"));
    await cron();
    await run.waitForStepResult({ name: "relay prepared drafts" });
    const [{ url }] = await surfaceReturnDrafts(w.runtime, w.tenant);
    const [draft] = await w.store.listDrafts("page-co", {});
    await w.store.transitionDraft("page-co", {
      draftId: draft.draftId, expect: { status: "pending", version: 1 }, records: [], events: [],
      patch: { lines: [{ ...draft.lines[0], medicine: "<script>x</script>" }], updatedAt: JAN_1 },
    });
    const page = await call(new Request(url, { headers: SIGNED_IN }));
    const html = await page.text();
    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
    expect(html).toContain("DRAFT");
    expect((await w.store.getDraft("page-co", draft.draftId))?.status).toBe("pending");
    expect((await call(new Request("https://expiry-tracking.invalid/expiry-return/review?token=bad", { headers: SIGNED_IN }))).status).toBe(403);
    // Signed out: the page sends you to sign in. A post from another site is refused.
    const signedOut = await call(new Request("https://expiry-tracking.invalid/expiry-return/review?token=bad", { redirect: "manual" }));
    expect([signedOut.status, signedOut.headers.get("location")]).toEqual([303, "/app?next=%2Fexpiry-return%2Freview%3Ftoken%3Dbad"]);
    const foreign = { ...SIGNED_IN, origin: "https://evil.example" };
    expect((await call(new Request("https://expiry-tracking.invalid/expiry-return/review", { method: "POST", body: new URLSearchParams({ token: "bad", decision: "approve" }), headers: foreign }))).status).toBe(403);
  });
});
