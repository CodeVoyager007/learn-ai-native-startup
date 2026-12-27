/** Step 23: the run checks again that the person who started it still may, before each step that matters. Made-up data. */
import { introspectWorkflowInstance } from "cloudflare:test";
import { afterEach, describe, expect, it } from "vitest";
import { matterIdOf, resumeMatter } from "../../src/expiry-run/case-file.ts";
import { overrideExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { expiryRunId, startExpiryRun } from "../../src/expiry-run/starter.ts";
import { cloudflareInstanceId, cloudflareWorkflowPort } from "../../src/expiry-run/workflow-id.ts";
import { makeWorld, SHOP, testEnv } from "../step19-fixtures.ts";

afterEach(() => overrideExpiryRuntime(null));

const STARTER = "demo-starter";

async function runWith(companyId: string, prepare: (w: Awaited<ReturnType<typeof makeWorld>>) => void) {
  const w = await makeWorld(companyId);
  w.adapter.seedCompany({ companyId, shops: [{ shopId: SHOP }], memberships: [{ subject: STARTER, role: "owner", shopIds: [SHOP] }], linkedNumbers: [], stock: [] });
  overrideExpiryRuntime(async () => w.runtime);
  const runId = expiryRunId(companyId, "2027-01");
  await using run = await introspectWorkflowInstance(testEnv.EXPIRY_RETURN, cloudflareInstanceId(runId));
  await run.modify(async (m) => m.forceEventTimeout({ name: "wait for owner review" }));
  prepare(w);
  await startExpiryRun({
    workflow: cloudflareWorkflowPort(testEnv.EXPIRY_RETURN), store: w.store, workers: w.runtime.workers, companyId, period: "2027-01", startedBy: { subject: STARTER, requestId: "request-1" },
  });
  await run.waitForStatus("complete");
  const records = await w.store.listRecords(companyId, matterIdOf(runId, SHOP));
  return { w, output: await run.getOutput(), records, drafts: await w.store.listDrafts(companyId, {}), events: await w.store.listDelivered(companyId, ["run.ended", "drafts.prepared"], { at: 0, eventId: "" }, 10) };
}

/** Changes the starter's membership the moment a step's own work is about to happen. */
const before = (target: object, method: string, change: () => void) => {
  const real = Reflect.get(target, method) as (...args: unknown[]) => unknown;
  let done = false;
  Reflect.set(target, method, (...args: unknown[]) => {
    const result = real.apply(target, args);
    if (!done) { done = true; return Promise.resolve(result).then((value) => { change(); return value; }); }
    return result;
  });
};

describe("step 23 authority at run time", () => {
  it("finishes when the person who started it still may, and writes down who that was", async () => {
    const { output, records, drafts } = await runWith("still-co", () => {});
    expect(output).toMatchObject({ status: "expired_unreviewed", drafts: 2 });
    expect(drafts).toHaveLength(2);
    expect(records.find((r) => r.type === "run_started")?.data).toMatchObject({ startedBy: STARTER, requestId: "request-1" });
  });

  it.each([
    ["removed before the stock is read", "listShops", { status: "revoked" as const }],
    ["removed after the decision, before the drafts", "commit", { status: "revoked" as const }],
    ["demoted after the decision, before the drafts", "commit", { role: "viewer" as const }],
  ])("stops with a clear reason when they were %s", async (label, method, change) => {
    const companyId = `gone-${label.replace(/\W+/g, "-").slice(0, 40)}`;
    const { output, records, drafts } = await runWith(companyId, (w) => before(w.store, method, () => w.adapter.updateMembership(companyId, STARTER, change)));
    expect(output).toMatchObject({ status: "stopped", drafts: 0, approved: 0, reason: expect.stringMatching(/started this run .*no longer/) });
    expect(drafts).toEqual([]);
    expect(resumeMatter(records)).toMatchObject({ status: "ended", outcome: "stopped" });
    expect(records.find((r) => r.type === "run_ended")?.data.reason).toMatch(/no longer/);
  });

  it("keeps the monthly schedule working, which nobody started by hand", async () => {
    const w = await makeWorld("cron-co");
    overrideExpiryRuntime(async () => w.runtime);
    await using run = await introspectWorkflowInstance(testEnv.EXPIRY_RETURN, cloudflareInstanceId(expiryRunId("cron-co", "2027-01")));
    await run.modify(async (m) => m.forceEventTimeout({ name: "wait for owner review" }));
    await startExpiryRun({ workflow: cloudflareWorkflowPort(testEnv.EXPIRY_RETURN), store: w.store, workers: w.runtime.workers, companyId: "cron-co", period: "2027-01" });
    await run.waitForStatus("complete");
    expect(await run.getOutput()).toMatchObject({ status: "expired_unreviewed", drafts: 2 });
  });
});
