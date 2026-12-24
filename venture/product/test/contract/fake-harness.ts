import { FakeAdapter } from "../../src/dsor/fake-adapter.ts";
import { Door } from "../../src/dsor/door.ts";
import { createApprovalSigner } from "../../src/approvals/link.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import type { ContractHarness } from "./harness-types.ts";

const BASE_URL = "https://approval.expiry-tracking.invalid/confirm";
const APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;

export async function createFakeContractHarness(): Promise<ContractHarness> {
  const adapter = new FakeAdapter();
  // Secret-shaped material is generated at run time; nothing literal lives in the repo.
  const keyBytes = crypto.getRandomValues(new Uint8Array(32));
  const signer = await createApprovalSigner(keyBytes, { baseUrl: BASE_URL });
  const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
  let nowMs = Date.parse("2026-12-24T09:00:00.000Z");
  const door = new Door({
    port: adapter,
    rules,
    signer,
    now: () => nowMs,
    approvalTtlMs: APPROVAL_TTL_MS,
  });
  return {
    port: adapter,
    door,
    signer,
    rules,
    clock: {
      now: () => nowMs,
      advance: (ms: number) => {
        nowMs += ms;
      },
    },
    seed: async (setup) => {
      adapter.seedCompany(setup);
    },
    setMembership: async (companyId, subject, patch) => {
      adapter.updateMembership(companyId, subject, patch);
    },
    setCompanyStatus: async (companyId, status) => {
      adapter.setCompanyStatus(companyId, status);
    },
    setHook: (companyId, hook) => {
      adapter.setHook(companyId, hook);
    },
    tamperAudit: async (companyId, seq) => {
      adapter.tamperAudit(companyId, seq);
    },
    cleanup: async () => {
      adapter.resetAll();
    },
  };
}
