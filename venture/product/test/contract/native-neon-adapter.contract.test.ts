import { env } from "cloudflare:test";
import { describe, expect, it } from "vitest";
import { baseDraft, CO, companySetup, defineDoorContract, readOf, resolveCaller, saveDraft } from "./dsor-contract.ts";
import { defineCrossTenantSuite } from "./cross-tenant.ts";
import { createNativeNeonContractHarness } from "./native-neon-harness.ts";
import type { ContractFactory } from "./harness-types.ts";

function resolveDatabaseUrl(): string | undefined {
  const fromBindings = (env as unknown as { DATABASE_URL?: unknown }).DATABASE_URL;
  if (typeof fromBindings === "string" && fromBindings.length > 0) return fromBindings;
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const fromProcess = proc?.env?.DATABASE_URL;
  return typeof fromProcess === "string" && fromProcess.length > 0 ? fromProcess : undefined;
}

const connectionString = resolveDatabaseUrl();
const hasDatabase = connectionString !== undefined;

const nativeNeonFactory: ContractFactory = {
  name: "native neon adapter",
  create: () => createNativeNeonContractHarness(connectionString as string),
};

describe.skipIf(!hasDatabase)("native neon contract suites", () => {
  defineDoorContract(nativeNeonFactory);
  defineCrossTenantSuite(nativeNeonFactory);

  it("DSOR-REC: Postgres takes the whole decision back when its last record is refused, and the link still works", async () => {
    const h = await nativeNeonFactory.create();
    try {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = await saveDraft(h, tenant, { read: readOf(baseDraft()) });
      if (draft.status !== "draft_saved") throw new Error("expected a draft");
      const before = await h.port.snapshot(CO.companyId);
      const [proposal] = before.proposals;
      const { linkId } = before.links[0];
      const base = { companyId: CO.companyId, shopId: CO.shopId };
      const decide = (recordId: string) =>
        h.port.saveApprovalDecision(CO.companyId, linkId, {
          now: h.clock.now(), usedFor: "rejected", evidence: null, proposal: { ...proposal, status: "rejected" },
          decision: {
            ...base, subject: CO.subject, role: "owner", op: "reject_bill", outcome: "ALLOW", reasonCode: null, reason: null,
            ruleCitations: [], proposalId: proposal.proposalId, idempotencyKey: null, inputHash: null,
          },
          cases: [{
            ...base, recordId, caseId: proposal.proposalId, type: "owner_rejected", origin: "confirmed", data: {}, status: "active",
            supersedesId: null, occurredAt: "2026-12-24", ksorVersions: [], dsorIntentId: null, dsorDecisionId: null, evidenceId: null,
          }],
        });
      // A record ID that is already taken is refused by the table itself, after the link and the decision were written.
      await expect(decide(before.cases[0].recordId)).rejects.toThrow();
      expect(await h.port.snapshot(CO.companyId)).toEqual(before);
      expect((await decide("rec-made-up-1")).kind).toBe("consumed");
      expect((await decide("rec-made-up-2")).kind).toBe("already_used");
    } finally {
      await h.cleanup();
    }
  });
});
