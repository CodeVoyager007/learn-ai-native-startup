/**
 * Where one shop's monthly run stands, for the status tool, the MCP task and the bill screen.
 * Our own records say it; Cloudflare is asked only while they say nothing yet. Counts only:
 * no medicine, price or distributor.
 */
import type { TenantContext } from "../dsor/types.ts";
import { problemOf } from "../log.ts";
import { matterIdOf, resumeMatter } from "./case-file.ts";
import { requireExpiryRuntime, type ExpiryRuntime } from "./runtime.ts";
import { karachiDate } from "./schedule.ts";
import { expiryRunId } from "./starter.ts";
import { cloudflareInstanceId, parseRunId } from "./workflow-id.ts";
import type { ExpiryRunOutput } from "./workflow.ts";

export const JOB_STATES = ["working", "waiting_for_you", "finished", "stopped", "failed"] as const;
export type JobState = (typeof JOB_STATES)[number];
export type JobStatus = {
  jobId: string;
  month: string;
  state: JobState;
  message: string;
  returnsWaiting: number;
  returnsApproved: number;
  startedAt: string;
  updatedAt: string;
};

export const thisMonthsRun = (companyId: string, now: number) => expiryRunId(companyId, karachiDate(now).slice(0, 7));

const drafts = (n: number) => `${n} return ${n === 1 ? "draft" : "drafts"}`;

/** What Cloudflare knows when our records do not show an ending: the run may have failed or never got its turn. */
async function instanceState(env: Cloudflare.Env, runId: string): Promise<"working" | "finished" | "failed"> {
  let found: InstanceStatus;
  try {
    found = await (await env.EXPIRY_RETURN.get(cloudflareInstanceId(runId))).status();
  } catch {
    return "working";
  }
  if (found.status === "errored" || found.status === "terminated") return "failed";
  if (found.status !== "complete") return "working";
  return (found.output as ExpiryRunOutput | undefined)?.status === "not_run" ? "failed" : "finished";
}

/** Null for a run of another company, a run that was never started, or text that is not a run ID: the caller cannot tell which. */
export async function jobStatusOf(env: Cloudflare.Env, runtime: ExpiryRuntime, tenant: TenantContext, runId: string): Promise<JobStatus | null> {
  let run: { companyId: string; period: string };
  try {
    run = parseRunId(runId);
  } catch {
    return null;
  }
  const { companyId, shopId } = tenant;
  if (run.companyId !== companyId) return null;
  const { store } = runtime;
  const started = await store.startedAt(companyId, runId);
  if (started === null) return null;

  const [mine, records] = await Promise.all([store.listDrafts(companyId, { runId, shopId }), store.listRecords(companyId, matterIdOf(runId, shopId))]);
  const matter = resumeMatter(records);
  const count = (status: (typeof mine)[number]["status"]) => mine.filter((d) => d.status === status).length;
  const [waiting, approved, late] = [count("pending"), count("approved"), count("expired_unreviewed")];

  let state: JobState;
  let message: string;
  if (matter.outcome === "stopped") {
    state = "stopped";
    message = `The expiry run for ${run.period} stopped before making any drafts, because the person who started it may no longer start runs for this shop.`;
  } else if (matter.status === "ended") {
    state = "finished";
    message = mine.length === 0
      ? `The expiry run for ${run.period} finished. Nothing needs returning.`
      : `The expiry run for ${run.period} finished: ${drafts(mine.length)}, ${approved} approved${late > 0 ? `, ${late} not decided in time` : ""}.`;
  } else if (waiting > 0) {
    state = "waiting_for_you";
    message = `The expiry run for ${run.period} has checked the stock. ${drafts(waiting)} ${waiting === 1 ? "is" : "are"} waiting for you: open Monthly return drafts in the app.`;
  } else {
    state = matter.status === "preparing" ? await instanceState(env, runId) : "working";
    message = {
      working: `The expiry run for ${run.period} is working. You can close this chat and ask again later.`,
      finished: `The expiry run for ${run.period} finished without checking this shop, because the shop has no active owner.`,
      failed: `The expiry run for ${run.period} did not finish. Nothing was returned. Tell the person to contact support.`,
    }[state];
  }
  return {
    jobId: runId, month: run.period, state, message, returnsWaiting: waiting, returnsApproved: approved,
    startedAt: new Date(started).toISOString(),
    updatedAt: new Date(Math.max(started, ...records.map((r) => r.recordedAt), ...mine.map((d) => d.updatedAt))).toISOString(),
  };
}

/** One line for the bill screen, or null. The bill matters more, so a status that cannot be read never stops it opening. */
export async function jobLine(env: Cloudflare.Env, tenant: TenantContext, now: number): Promise<string | null> {
  try {
    const status = await jobStatusOf(env, await requireExpiryRuntime(env), tenant, thisMonthsRun(tenant.companyId, now));
    return status?.message ?? null;
  } catch (error) {
    console.error("the job status could not be read", problemOf(error));
    return null;
  }
}
