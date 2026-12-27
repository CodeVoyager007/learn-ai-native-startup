/**
 * Starts the monthly expiry return run at most once per company and month.
 * The Workflow instance id is fixed by company and period, so Cloudflare
 * refuses a second create even when our own start record was never written.
 */
import { requireActive, requireProcess, WORKERS, type WorkerStates } from "../platform/workers.ts";

/** The person who started a run by hand, and the request it came from. The monthly schedule has none. */
export type StartedBy = { subject: string; requestId: string };
export type ExpiryRunParams = { runId: string; companyId: string; period: string; startedBy?: StartedBy };

export type WorkflowStartPort = {
  create(options: { id: string; params: ExpiryRunParams }): Promise<{ id: string }>;
  /** Must throw when no instance has this id. */
  get(id: string): Promise<{ id: string }>;
};

export type StartStore = {
  /** Must be safe to repeat for the same run. */
  recordStart(runId: string, instanceId: string): Promise<void>;
  findStart(runId: string): Promise<string | null>;
};

export type StartResult = {
  runId: string;
  instanceId: string;
  status: "started" | "already_started";
};

export function expiryRunId(companyId: string, period: string): string {
  if (!/^[A-Za-z0-9_-]+$/.test(companyId)) {
    throw new Error("companyId may only use letters, digits, _ and -");
  }
  if (!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(period)) {
    throw new Error(`period must be YYYY-MM, got: ${period}`);
  }
  return `company:${companyId}:expiry-return:${period}`;
}

export async function startExpiryRun(input: {
  workflow: WorkflowStartPort;
  store: StartStore;
  companyId: string;
  period: string;
  startedBy?: StartedBy;
  workers: WorkerStates;
}): Promise<StartResult> {
  const { workflow, store, companyId, period, startedBy } = input;
  const runId = expiryRunId(companyId, period);

  const recorded = await store.findStart(runId);
  if (recorded !== null) return { runId, instanceId: recorded, status: "already_started" };

  // Before anything is created: a month refused now can still start once the worker is on again.
  requireProcess("expiry-run", "expiry-return", WORKERS["expiry-run"].capPkr!);
  await requireActive(input.workers, "expiry-run");

  let instanceId: string;
  let status: StartResult["status"];
  try {
    instanceId = (await workflow.create({ id: runId, params: { runId, companyId, period, ...(startedBy ? { startedBy } : {}) } })).id;
    status = "started";
  } catch (createError) {
    // The id may be taken by an earlier attempt that died before recording.
    // Only a run that really exists counts; otherwise the create error stands.
    try {
      instanceId = (await workflow.get(runId)).id;
    } catch {
      throw createError;
    }
    status = "already_started";
  }

  await store.recordStart(runId, instanceId);
  return { runId, instanceId, status };
}
