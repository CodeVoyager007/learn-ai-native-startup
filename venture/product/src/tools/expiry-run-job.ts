/** The monthly expiry run from a chat: start it, then ask how it is going. The run itself is step 19's Workflow. */
import { NotAllowed, RUN_PAUSED } from "../platform/workers.ts";
import { z } from "zod";
import { JOB_STATES, jobStatusOf, thisMonthsRun, type JobStatus } from "../expiry-run/job-status.ts";
import { requireExpiryRuntime } from "../expiry-run/runtime.ts";
import { startExpiryRun } from "../expiry-run/starter.ts";
import { cloudflareWorkflowPort, parseRunId } from "../expiry-run/workflow-id.ts";
import { sharedTool, type ToolCall } from "./shared.ts";

const Job = z.object({
  jobId: z.string(), month: z.string(), state: z.enum(JOB_STATES), message: z.string(),
  returnsWaiting: z.int(), returnsApproved: z.int(), startedAt: z.string(), updatedAt: z.string(),
});

const jobOf = async ({ env, tenant }: ToolCall, jobId: string): Promise<JobStatus | null> => jobStatusOf(env, await requireExpiryRuntime(env), tenant, jobId);

export const startExpiryRunTool = sharedTool({
  name: "start_expiry_run",
  title: "Start this month's expiry run",
  op: "start_expiry_run",
  description:
    "Starts this month's expiry run for the shop: it checks every batch and drafts returns for the owner to decide on. It can take minutes, so it gives back a jobId at once and works in the background. " +
    "Use when the owner asks to start or run the monthly expiry check. One run a month: asking again gives back the same job. " +
    "Do not use it to look at expiring stock (list_expiring_stock) or to ask how a run is going (get_job_status).",
  readOnly: false,
  input: z.strictObject({}),
  output: Job.extend({ alreadyStarted: z.boolean() }),
  async confirm({ env, core, tenant, shopName }) {
    const { store } = await requireExpiryRuntime(env);
    // Already started, so a yes would change nothing.
    if ((await store.findStart(thisMonthsRun(tenant.companyId, core.now()))) !== null) return { ok: true, question: null };
    return {
      ok: true,
      question: `Start this month's expiry run for ${shopName}? It uses part of the Rs 500 monthly safety limit. It prepares return drafts for you to decide on. Nothing goes to a distributor.`,
    };
  },
  async run(call) {
    const { env, core, tenant, requestId } = call;
    const { store } = await requireExpiryRuntime(env);
    const { companyId, subject } = tenant;
    const { period } = parseRunId(thisMonthsRun(companyId, core.now()));
    const started = await startExpiryRun({ workflow: cloudflareWorkflowPort(env.EXPIRY_RETURN), store, workers: core.workers, companyId, period, startedBy: { subject, requestId } })
      .catch((error) => {
        if (error instanceof NotAllowed) return null;
        throw error;
      });
    if (started === null) return { ok: false, message: RUN_PAUSED };
    const { runId, status } = started;
    const job = await jobOf(call, runId);
    if (job === null) throw new Error("the run was started but its record is missing");
    const alreadyStarted = status === "already_started";
    return {
      ok: true,
      summary: `${alreadyStarted ? "This month's run was already started, so no second one was made." : "The run has started."} ${job.message} Call get_job_status later with this jobId: ${runId}`,
      data: { ...job, alreadyStarted },
      job,
    };
  },
});

export const getJobStatusTool = sharedTool({
  name: "get_job_status",
  title: "How the expiry run is going",
  op: "review_return_draft",
  description:
    "Says how the monthly expiry run is going: working, waiting for you, finished, stopped or failed, with how many return drafts wait. " +
    "Use when the person asks if the run is done, or some time after start_expiry_run. Without a jobId it answers for this month. Changes nothing. " +
    "Do not call it again and again while they wait: tell them they can come back. Not for one bill or one return (list_pending_approvals).",
  readOnly: true,
  input: z.strictObject({ jobId: z.string().max(200).optional().describe("The jobId start_expiry_run gave. Leave out for this month's run.") }),
  output: Job,
  async run(call, { jobId }) {
    const job = await jobOf(call, jobId ?? thisMonthsRun(call.tenant.companyId, call.core.now()));
    if (job === null) return { ok: false, message: jobId === undefined ? "No expiry run has been started this month. The shop's owner can start it with start_expiry_run." : "No such job was found for this shop." };
    return { ok: true, summary: job.message, data: job };
  },
});
