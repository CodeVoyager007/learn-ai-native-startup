/** What the run needs from outside: our database, the DSoR door, the signing keys and a clock. */
import { createApprovalSigner, type ApprovalSigner } from "../approvals/link.ts";
import { customerCore, openCustomerAuth } from "../customer/runtime.ts";
import { Door } from "../dsor/door.ts";
import { NativeNeonAdapter } from "../dsor/native-neon-adapter.ts";
import type { SignedIn } from "../dsor/types.ts";
import { ADMITTED_RULES_BUNDLE } from "../ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../ksor/rules.ts";
import { NeonWorkerStates, type WorkerStates } from "../platform/workers.ts";
import { signedInAs } from "../tenant/tenant.ts";
import { NeonUsageStore, type UsageStore } from "../usage.ts";
import { NeonRunStore } from "./neon-run-store.ts";
import type { RunStore } from "./run-store.ts";

export const LINK_TTL_MS = 24 * 60 * 60 * 1000;
export const REVIEW_PATH = "/expiry-return/review";
const MIN_KEY_LENGTH = 32;

export type ExpiryRuntime = {
  store: RunStore;
  usage: UsageStore;
  workers: WorkerStates;
  door: Door;
  signer: ApprovalSigner;
  now(): number;
  webhookSecretFor(companyId: string): Promise<Uint8Array | null>;
  /** Who is signed in on this request, for the review page. */
  signedIn(request: Request): Promise<SignedIn | null>;
};

/** Set by the founder with `cf workers secrets update`. PUBLIC_BASE_URL is only the Worker's address. */
type ExpirySecrets = {
  DATABASE_URL?: string;
  EXPIRY_APPROVAL_KEY?: string;
  EXPIRY_WEBHOOK_KEY?: string;
  PUBLIC_BASE_URL?: string;
};

type Factory = (env: Cloudflare.Env) => Promise<ExpiryRuntime | null>;
let override: Factory | null = null;

/** Tests only: replaces Neon and the secrets with made-up ones. */
export function overrideExpiryRuntime(factory: Factory | null): void {
  override = factory;
}

/** Null when the run is not set up here. Fails when it is only half set up. */
export async function expiryRuntime(env: Cloudflare.Env): Promise<ExpiryRuntime | null> {
  if (override !== null) return override(env);
  const { DATABASE_URL, EXPIRY_APPROVAL_KEY, EXPIRY_WEBHOOK_KEY, PUBLIC_BASE_URL } = env as unknown as ExpirySecrets;
  if (!EXPIRY_APPROVAL_KEY && !EXPIRY_WEBHOOK_KEY && !PUBLIC_BASE_URL) return null;
  if (!DATABASE_URL || !PUBLIC_BASE_URL) throw new Error("the expiry run needs DATABASE_URL and PUBLIC_BASE_URL");
  if ((EXPIRY_APPROVAL_KEY?.length ?? 0) < MIN_KEY_LENGTH || (EXPIRY_WEBHOOK_KEY?.length ?? 0) < MIN_KEY_LENGTH) {
    throw new Error(`EXPIRY_APPROVAL_KEY and EXPIRY_WEBHOOK_KEY need at least ${MIN_KEY_LENGTH} characters`);
  }
  const encoder = new TextEncoder();
  const signer = await createApprovalSigner(encoder.encode(EXPIRY_APPROVAL_KEY), {
    baseUrl: new URL(REVIEW_PATH, PUBLIC_BASE_URL).toString(),
  });
  const now = () => Date.now();
  return {
    store: new NeonRunStore(DATABASE_URL),
    workers: new NeonWorkerStates(DATABASE_URL),
    usage: new NeonUsageStore(DATABASE_URL),
    door: new Door({
      port: new NativeNeonAdapter({ connectionString: DATABASE_URL }),
      rules: await loadAdmittedRules(ADMITTED_RULES_BUNDLE),
      signer,
      now,
      approvalTtlMs: LINK_TTL_MS,
    }),
    signer,
    now,
    async signedIn(request) {
      const core = await customerCore(env);
      if (core === null) return null;
      const { auth, close } = openCustomerAuth(env);
      try {
        return await signedInAs(auth, core.port, request);
      } finally {
        await close();
      }
    },
    // One key per company, so a sender for one company can never sign for another.
    async webhookSecretFor(companyId) {
      const key = await crypto.subtle.importKey(
        "raw", encoder.encode(EXPIRY_WEBHOOK_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
      );
      return new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`distributor-webhook:${companyId}`)));
    },
  };
}

export async function requireExpiryRuntime(env: Cloudflare.Env): Promise<ExpiryRuntime> {
  const runtime = await expiryRuntime(env);
  if (runtime === null) throw new Error("the expiry run is not configured in this environment");
  return runtime;
}
