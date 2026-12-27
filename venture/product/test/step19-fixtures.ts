/** Made-up shop, stock and bill for the expiry return run tests. */
import { memoryWorkers } from "./memory-platform.ts";
import { env } from "cloudflare:test";
import { createApprovalSigner } from "../src/approvals/link.ts";
import { Door } from "../src/dsor/door.ts";
import { FakeAdapter } from "../src/dsor/fake-adapter.ts";
import type { TenantContext } from "../src/dsor/types.ts";
import type { ExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { ADMITTED_RULES_BUNDLE } from "../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../src/ksor/rules.ts";
import { MemoryUsageStore } from "./memory-usage.ts";
import { MemoryRunStore } from "./step19-memory-store.ts";

export const SHOP = "test-shop";
export const OWNER = "demo-owner";
export const DISTRIBUTOR = "Demo Distributor (made-up)";
export const JAN_1 = Date.parse("2027-01-01T00:00:00.000Z"); // 5am in Karachi

export type World = {
  companyId: string;
  adapter: FakeAdapter;
  store: MemoryRunStore;
  runtime: ExpiryRuntime;
  webhookSecret: Uint8Array;
  clock: { now: number };
  tenant: TenantContext;
};

/** The first batch comes from a recorded bill, so its distributor is known. The others are not. */
export async function makeWorld(companyId: string, options: { emptyShelf?: boolean } = {}): Promise<World> {
  const adapter = new FakeAdapter();
  const row = (batch: string, expiry: string, quantity: number) => ({
    medicine: `Medicine ${batch} (made-up)`, batch, expiry, quantity, unitPricePkr: "45.00", shopId: SHOP,
  });
  adapter.seedCompany({
    companyId,
    shops: [{ shopId: SHOP }],
    memberships: [
      { subject: OWNER, role: "owner", shopIds: [SHOP] },
      { subject: "demo-viewer", role: "viewer", shopIds: [SHOP] },
    ],
    linkedNumbers: [],
    stock: options.emptyShelf ? [] : [row("DEMO-OLD", "2026-12-20", 3), row("DEMO-EDGE", "2027-01-31", 2), row("DEMO-LATE", "2027-02-01", 9)],
  });
  const tenant: TenantContext = {
    companyId, shopId: SHOP, subject: OWNER, role: "owner", auth: { method: "linked_number", detail: "test" },
  };
  if (!options.emptyShelf) {
    await adapter.executePostConfirmedBill(tenant, {
      intentId: `intent-${companyId}`, decisionId: "decision-seed", billKey: "bill-demo-1", asOf: "2026-12-24", evidenceId: null,
      bill: {
        distributor: DISTRIBUTOR, invoiceNumber: "INV-DEMO-1", billDate: "2026-12-24",
        lines: [{ lineNo: 1, medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00" }],
      },
    });
  }
  const store = new MemoryRunStore();
  store.seedCompany(companyId, [{ shopId: SHOP, ownerSubject: OWNER }]);
  const clock = { now: JAN_1 };
  const signer = await createApprovalSigner(crypto.getRandomValues(new Uint8Array(32)), {
    baseUrl: "https://approval.expiry-tracking.invalid/expiry-return/review",
  });
  const door = new Door({
    port: adapter, rules: await loadAdmittedRules(ADMITTED_RULES_BUNDLE), signer, now: () => clock.now, approvalTtlMs: 86_400_000,
  });
  const webhookSecret = crypto.getRandomValues(new Uint8Array(32));
  const runtime: ExpiryRuntime = {
    store, workers: memoryWorkers(), usage: new MemoryUsageStore(), door, signer, now: () => clock.now,
    signedIn: async (request) => (request.headers.get("cookie") === "made-up-owner" ? { companyId, subject: OWNER } : null),
    webhookSecretFor: async (id) => (id === companyId ? webhookSecret : null),
  };
  return { companyId, adapter, store, runtime, webhookSecret, clock, tenant };
}

export const sellOne = (world: World, intentId: string) =>
  world.adapter.executeApplyReturn(world.tenant, {
    intentId, decisionId: "decision-sell", returnId: intentId, asOf: "2027-01-01", evidenceId: null,
    lines: [{ batch: "DEMO-S02", quantity: 1 }],
  });

export const testEnv = env as unknown as Cloudflare.Env;
