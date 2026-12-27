import { NativeNeonAdapter } from "../../src/dsor/native-neon-adapter.ts";
import { Door } from "../../src/dsor/door.ts";
import { createApprovalSigner } from "../../src/approvals/link.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import type { DsorPort, FakeHook } from "../../src/dsor/port.ts";
import type { TenantContext } from "../../src/dsor/types.ts";
import { emptyDatabase } from "./empty-database.ts";
import type { ContractHarness } from "./harness-types.ts";

const BASE_URL = "https://approval.expiry-tracking.invalid/confirm";
const APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;

type HookedWriteOp = "executePostConfirmedBill" | "executeCorrectConfirmedBill" | "executeApplyReturn";

function isHookedWriteOp(prop: string | symbol): prop is HookedWriteOp {
  return (
    prop === "executePostConfirmedBill" ||
    prop === "executeCorrectConfirmedBill" ||
    prop === "executeApplyReturn"
  );
}

export async function createNativeNeonContractHarness(
  connectionString: string,
): Promise<ContractHarness> {
  const adapter = new NativeNeonAdapter({ connectionString });
  const hooks = new Map<string, FakeHook>();

  // Simulate transport/server failures at the port boundary: before the
  // transaction starts, or after it has committed. The Neon adapter itself
  // has no test hooks.
  const port = new Proxy(adapter as unknown as DsorPort, {
    get(target, prop) {
      if (isHookedWriteOp(prop)) {
        return async (...args: unknown[]) => {
          const ctx = args[0] as TenantContext;
          const hook = hooks.get(ctx?.companyId);
          const behaviour = hook && hook.op === prop ? hook.behaviour : null;
          if (behaviour === "throwBeforeWrite") {
            throw new Error("Native Neon adapter: simulated failure before ledger write");
          }
          const method = Reflect.get(target, prop, target) as (
            ...methodArgs: unknown[]
          ) => Promise<unknown>;
          const result = await method.apply(target, args);
          if (behaviour === "throwAfterWrite") {
            throw new Error("Native Neon adapter: simulated failure after ledger write");
          }
          if (behaviour === "blockAfterWrite") {
            await new Promise<never>(() => {});
          }
          return result;
        };
      }
      const value = Reflect.get(target, prop, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });

  // Secret-shaped material is generated at run time; nothing literal lives in the repo.
  const keyBytes = crypto.getRandomValues(new Uint8Array(32));
  const signer = await createApprovalSigner(keyBytes, { baseUrl: BASE_URL });
  const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
  let nowMs = Date.parse("2026-12-24T09:00:00.000Z");
  const door = new Door({
    port,
    rules,
    signer,
    now: () => nowMs,
    approvalTtlMs: APPROVAL_TTL_MS,
  });

  return {
    port,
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
      await adapter.seedCompany(setup);
    },
    setMembership: async (companyId, subject, patch) => {
      await adapter.updateMembership(companyId, subject, patch);
    },
    setCompanyStatus: async (companyId, status) => {
      await adapter.setCompanyStatus(companyId, status);
    },
    setHook: (companyId, hook) => {
      if (hook === null) hooks.delete(companyId);
      else hooks.set(companyId, { ...hook });
    },
    tamperAudit: async (companyId, seq) => {
      await adapter.tamperAudit(companyId, seq);
    },
    cleanup: async () => {
      hooks.clear();
      await emptyDatabase(connectionString);
    },
  };
}
