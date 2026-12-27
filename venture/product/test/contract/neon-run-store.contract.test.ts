/** Runs only when DATABASE_URL names the Neon dev branch with migration 0002 applied. It empties that branch. */
import { env } from "cloudflare:test";
import { neon } from "@neondatabase/serverless";
import { describe, expect, it } from "vitest";
import { NativeNeonAdapter } from "../../src/dsor/native-neon-adapter.ts";
import { Door } from "../../src/dsor/door.ts";
import { matterIdOf, resumeMatter } from "../../src/expiry-run/case-file.ts";
import { NeonRunStore } from "../../src/expiry-run/neon-run-store.ts";
import { decideReturnDraft, surfaceReturnDrafts } from "../../src/expiry-run/owner-review.ts";
import { closeRun, prepareShopDrafts } from "../../src/expiry-run/prepare.ts";
import { expiryRunId } from "../../src/expiry-run/starter.ts";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { makeWorld, OWNER, SHOP } from "../step19-fixtures.ts";
import { emptyDatabase } from "./empty-database.ts";
import { defineRunStoreContract } from "./run-store-contract.ts";

const url = (env as unknown as { DATABASE_URL?: string }).DATABASE_URL ?? "";

const seed = (adapter: NativeNeonAdapter, companyId: string, shopId: string, subject: string) =>
  adapter.seedCompany({
    companyId,
    shops: [{ shopId }],
    memberships: [{ subject, role: "owner", shopIds: [shopId] }],
    linkedNumbers: [],
    stock: [],
  });

describe.skipIf(url === "")("neon", () => {
  defineRunStoreContract("neon", async () => {
    const adapter = new NativeNeonAdapter({ connectionString: url });
    return {
      store: new NeonRunStore(url),
      seedCompany: (companyId, shopId, subject) => seed(adapter, companyId, shopId, subject),
      cleanup: () => emptyDatabase(url),
    };
  });

  it("prepares, rebuilds and approves a draft through the real door and store", async () => {
    const adapter = new NativeNeonAdapter({ connectionString: url });
    await emptyDatabase(url);
    const world = await makeWorld("test-company");
    const row = { medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", unitPricePkr: "45.00", shopId: SHOP };
    await adapter.seedCompany({
      companyId: "test-company", shops: [{ shopId: SHOP }], linkedNumbers: [], stock: [{ ...row, quantity: 6 }],
      memberships: [{ subject: OWNER, role: "owner", shopIds: [SHOP] }],
    });
    const door = new Door({
      port: adapter, rules: await loadAdmittedRules(ADMITTED_RULES_BUNDLE), signer: world.runtime.signer,
      now: () => world.clock.now, approvalTtlMs: 86_400_000,
    });
    const runtime = { ...world.runtime, door, store: new NeonRunStore(url) };
    const runId = expiryRunId("test-company", "2027-01");
    const run = { runId, companyId: "test-company", period: "2027-01", shopId: SHOP, ownerSubject: OWNER, asOf: "2027-01-01" };
    expect(await prepareShopDrafts(runtime, run)).toEqual({ drafts: 1 });
    const [first] = await surfaceReturnDrafts(runtime, world.tenant);
    await adapter.executeApplyReturn(world.tenant, {
      intentId: "sale-1", decisionId: "decision-sell", returnId: "sale-1", asOf: "2027-01-01", evidenceId: null,
      lines: [{ batch: "DEMO-S02", quantity: 1 }],
    });
    expect(await decideReturnDraft(runtime, first.token, "approve", world.tenant)).toEqual({ status: "stale_rebuilt" });
    const [second] = await surfaceReturnDrafts(runtime, world.tenant);
    expect(await decideReturnDraft(runtime, second.token, "approve", world.tenant)).toEqual({ status: "approved" });
    expect(await closeRun(runtime, { runId, companyId: "test-company", shopIds: [SHOP] })).toEqual({ status: "reviewed", drafts: 1, approved: 1 });
    const matter = resumeMatter(await runtime.store.listRecords("test-company", matterIdOf(runId, SHOP)));
    expect(matter).toMatchObject({ status: "ended", outcome: "reviewed", drafts: [{ status: "approved" }] });
    await emptyDatabase(url);
  });

  it("the database itself refuses to edit or delete a case record", async () => {
    const adapter = new NativeNeonAdapter({ connectionString: url });
    await emptyDatabase(url);
    await seed(adapter, "test-company", "test-shop", "demo-owner");
    const runId = expiryRunId("test-company", "2027-01");
    const matterId = matterIdOf(runId, "test-shop");
    const base = { companyId: "test-company", shopId: "test-shop", matterId };
    await new NeonRunStore(url).commit("test-company", {
      matters: [{ ...base, runId, period: "2027-01", openedAt: 1 }],
      records: [{ ...base, recordId: `${matterId}:start`, type: "run_started", data: { runId }, occurredAt: "2027-01-01T00:00:00.000Z", recordedAt: 1 }],
    });
    const sql = neon(url);
    const attempt = (statement: string) =>
      sql.transaction((txn) => [txn.query("select set_config('app.company_id', 'test-company', true)"), txn.query(statement)]);
    await expect(attempt("update case_records set origin = 'confirmed'")).rejects.toThrow(/append-only/);
    await expect(attempt("delete from case_records")).rejects.toThrow(/append-only/);
    await attempt("delete from companies where company_id = 'test-company'");
    await emptyDatabase(url);
  });
});
