/** The Cron start: one run per active company, each with its own fixed id. */
import type { WorkerStates } from "../platform/workers.ts";
import type { RunStore } from "./run-store.ts";
import { startExpiryRun, type WorkflowStartPort } from "./starter.ts";

/** 00:00 UTC on the 1st, which is 5am in Karachi. */
export const EXPIRY_CRON = "0 0 1 * *";
/** 20:30 UTC each day, which is 1:30am in Karachi. */
export const CLEAN_UP_CRON = "30 20 * * *";

const KARACHI = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit",
});

export function karachiDate(ms: number): string {
  return KARACHI.format(ms);
}

/** Every company is tried, then any failures are thrown so the Cron run shows as failed. */
export async function startMonthlyRuns(input: {
  store: RunStore;
  workflow: WorkflowStartPort;
  scheduledTime: number;
  workers: WorkerStates;
}): Promise<void> {
  const period = karachiDate(input.scheduledTime).slice(0, 7);
  const failures: string[] = [];
  for (const companyId of await input.store.listActiveCompanies()) {
    try {
      await startExpiryRun({ workflow: input.workflow, store: input.store, workers: input.workers, companyId, period });
    } catch (error) {
      failures.push(`${companyId}: ${error instanceof Error ? error.message : "unknown error"}`);
    }
  }
  if (failures.length > 0) throw new Error(`some expiry runs did not start: ${failures.join("; ")}`);
}
