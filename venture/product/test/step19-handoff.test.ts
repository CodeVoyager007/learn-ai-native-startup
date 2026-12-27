/**
 * Step 19 handoff tests, written first, before any step 19 code exists.
 * Every module below is imported dynamically, so each test fails on its own
 * until that piece is built. All data is made up. No keys live in the repo:
 * webhook secrets are generated at run time.
 *
 * Founder decisions (venture/docs/decision-log.md, 24 Dec 2026):
 * - Monthly expiry return run is a Cloudflare Workflow, id
 *   company:<companyId>:expiry-return:<yyyy-mm>, internal only.
 * - No owner review within 7 days ends the run as expired_unreviewed.
 * - Distributor confirmation is a SIMULATED signed webhook, deduped by event id.
 * - A coordinator per worker holds budget, locks and a stop switch.
 */
import { memoryWorkers } from "./memory-platform.ts";
import { describe, expect, it } from "vitest";

const COMPANY = "test-company";
const PERIOD = "2027-01";
const RUN_ID = `company:${COMPANY}:expiry-return:${PERIOD}`;

// Planned module paths. Building step 19 means making these exist.
const STARTER = "../src/expiry-run/starter.ts";
const WEBHOOK = "../src/expiry-run/webhook.ts";
const COORDINATOR = "../src/expiry-run/coordinator.ts";
const REVIEW = "../src/expiry-run/review.ts";

type Instance = { id: string };

/** Fake Workflow binding that behaves like Cloudflare's: create throws on a used id. */
function fakeWorkflowBinding() {
  const instances = new Map<string, { params: unknown }>();
  let creates = 0;
  return {
    get creates() {
      return creates;
    },
    instances,
    async create(opts: { id: string; params: unknown }): Promise<Instance> {
      if (instances.has(opts.id)) throw new Error(`instance.already_exists: ${opts.id}`);
      creates += 1;
      instances.set(opts.id, { params: opts.params });
      return { id: opts.id };
    },
    async get(id: string): Promise<Instance> {
      if (!instances.has(id)) throw new Error(`instance.not_found: ${id}`);
      return { id };
    },
  };
}

/** Fake start record (the Neon row that says "run started"). */
function fakeStartStore(opts: { crashOnFirstRecord: boolean }) {
  const rows = new Map<string, string>();
  let crashed = false;
  return {
    rows,
    async recordStart(runId: string, instanceId: string) {
      if (opts.crashOnFirstRecord && !crashed) {
        crashed = true;
        throw new Error("simulated restart between workflow started and start recorded");
      }
      rows.set(runId, instanceId);
    },
    async findStart(runId: string) {
      return rows.get(runId) ?? null;
    },
  };
}

async function hmacHex(secret: Uint8Array, text: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    secret as unknown as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function signedWebhook(secret: Uint8Array, body: object, tsSeconds: number) {
  const raw = JSON.stringify(body);
  const signature = await hmacHex(secret, `${tsSeconds}.${raw}`);
  return new Request("https://webhook.expiry-tracking.invalid/distributor-confirmation", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-sim-timestamp": String(tsSeconds),
      "x-sim-signature": signature,
    },
    body: raw,
  });
}

const CONFIRMATION = {
  eventId: "evt-demo-0001",
  companyId: COMPANY,
  runId: RUN_ID,
  distributor: "Demo Distributor (made-up)",
  returnDraftId: "draft-demo-1",
  creditPkr: "540.00",
  simulated: true,
};

describe("step 19 handoff: expiry return run", () => {
  it("1. a restart between 'workflow started' and 'start recorded' never starts the run twice", async () => {
    const { expiryRunId, startExpiryRun } = await import(/* @vite-ignore */ STARTER);
    expect(expiryRunId(COMPANY, PERIOD)).toBe(RUN_ID);

    const workflow = fakeWorkflowBinding();
    const store = fakeStartStore({ crashOnFirstRecord: true });

    // First attempt: Workflow is created, then the worker dies before recording it.
    await expect(startExpiryRun({ workflow, store, workers: memoryWorkers(), companyId: COMPANY, period: PERIOD })).rejects.toThrow();

    // Retry after the restart: must find the existing run, not create a second one.
    const second = await startExpiryRun({ workflow, store, workers: memoryWorkers(), companyId: COMPANY, period: PERIOD });
    expect(second.instanceId).toBe(RUN_ID);
    expect(second.status).toBe("already_started");

    // A third start (two people asked) is also harmless.
    const third = await startExpiryRun({ workflow, store, workers: memoryWorkers(), companyId: COMPANY, period: PERIOD });
    expect(third.instanceId).toBe(RUN_ID);

    expect(workflow.creates).toBe(1);
    expect(workflow.instances.size).toBe(1);
    expect(await store.findStart(RUN_ID)).toBe(RUN_ID);
  });

  it("2. the same webhook event delivered twice is accepted once", async () => {
    const { createWebhookReceiver } = await import(/* @vite-ignore */ WEBHOOK);
    const secret = crypto.getRandomValues(new Uint8Array(32));
    const accepted: unknown[] = [];
    const nowSeconds = 1_798_200_000;
    const receiver = createWebhookReceiver({
      secretFor: async (companyId: string) => (companyId === COMPANY ? secret : null),
      nowSeconds: () => nowSeconds,
      onAccepted: async (event: unknown) => {
        accepted.push(event);
      },
    });

    const first = await receiver.handle(await signedWebhook(secret, CONFIRMATION, nowSeconds));
    const second = await receiver.handle(await signedWebhook(secret, CONFIRMATION, nowSeconds));

    expect(first.status).toBe(200);
    expect(await first.json()).toMatchObject({ status: "accepted", eventId: CONFIRMATION.eventId });
    expect(second.status).toBe(200);
    expect(await second.json()).toMatchObject({ status: "duplicate", eventId: CONFIRMATION.eventId });
    expect(accepted).toHaveLength(1);
  });

  it("3. a webhook with a bad signature is refused and nothing is accepted", async () => {
    const { createWebhookReceiver } = await import(/* @vite-ignore */ WEBHOOK);
    const secret = crypto.getRandomValues(new Uint8Array(32));
    const wrongSecret = crypto.getRandomValues(new Uint8Array(32));
    const accepted: unknown[] = [];
    const nowSeconds = 1_798_200_000;
    const receiver = createWebhookReceiver({
      secretFor: async (companyId: string) => (companyId === COMPANY ? secret : null),
      nowSeconds: () => nowSeconds,
      onAccepted: async (event: unknown) => {
        accepted.push(event);
      },
    });

    const forged = await receiver.handle(await signedWebhook(wrongSecret, CONFIRMATION, nowSeconds));
    expect(forged.status).toBe(401);

    // A real signature on an old timestamp is a replay, refused too.
    const replay = await receiver.handle(await signedWebhook(secret, CONFIRMATION, nowSeconds - 3600));
    expect(replay.status).toBe(401);

    expect(accepted).toHaveLength(0);
  });

  it("4. the stop switch stops new work but lets a running step finish", async () => {
    const { Coordinator } = await import(/* @vite-ignore */ COORDINATOR);
    const coordinator = new Coordinator({ budgetPkr: "500.00" });

    const running = await coordinator.begin({ lockKey: `${COMPANY}:${PERIOD}`, costPkr: "10.00" });
    expect(running.ok).toBe(true);

    await coordinator.stop({ by: "human:founder", reason: "test stop" });

    // New work is refused once stopped.
    const refused = await coordinator.begin({ lockKey: `${COMPANY}:2027-02`, costPkr: "10.00" });
    expect(refused).toMatchObject({ ok: false, reason: "stopped" });

    // The step that was already running can still finish and release its lock.
    const finished = await coordinator.finish(running.ticket);
    expect(finished).toMatchObject({ ok: true });
    expect(coordinator.activeLocks()).toEqual([]);
  });

  it("5. a review that never comes ends the run as expired_unreviewed", async () => {
    const { awaitOwnerReview, REVIEW_TIMEOUT } = await import(/* @vite-ignore */ REVIEW);
    expect(REVIEW_TIMEOUT).toBe("7 days");

    const caseRecords: Array<{ kind: string; status?: string }> = [];
    const fakeStep = {
      async waitForEvent(_name: string, opts: { type: string; timeout: string }) {
        expect(opts.timeout).toBe("7 days");
        throw new Error("WorkflowTimeoutError: waitForEvent timed out");
      },
    };

    const outcome = await awaitOwnerReview({
      step: fakeStep,
      runId: RUN_ID,
      recordCase: async (rec: { kind: string; status?: string }) => {
        caseRecords.push(rec);
      },
    });

    expect(outcome).toMatchObject({ status: "expired_unreviewed", runId: RUN_ID });
    expect(caseRecords.some((r) => r.status === "expired_unreviewed")).toBe(true);
  });
});
