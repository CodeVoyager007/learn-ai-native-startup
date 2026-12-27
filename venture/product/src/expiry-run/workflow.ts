/**
 * The monthly expiry return run. Each step's result is saved, so a restart
 * continues where it stopped. The lock is held only while drafts are prepared,
 * not during the 7-day wait.
 */
import { WORKERS } from "../platform/workers.ts";
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";
import { problemOf } from "../log.ts";
import { expiryCoordinator, RUN_COST_PKR } from "./coordinator-object.ts";
import { relayOutbox } from "./outbox.ts";
import { closeRun, readShopStock, recordPrepareDecision, recordStopped, reviewAlreadyOver, saveDrafts, starterMayStill, type RunStatus, type ShopRun } from "./prepare.ts";
import { awaitOwnerReview } from "./review.ts";
import { requireExpiryRuntime } from "./runtime.ts";
import { karachiDate } from "./schedule.ts";
import { expiryRunId, type ExpiryRunParams } from "./starter.ts";
import { runCorrelation, usageRow } from "../usage.ts";
import { cloudflareInstanceId } from "./workflow-id.ts";

export type ExpiryRunOutput = {
  status: RunStatus | "not_run" | "stopped";
  runId: string;
  drafts: number;
  approved: number;
  reason?: string;
  shopsWithoutOwner?: string[];
};

/** While stopped or over budget, asks again every hour for 3 days before giving the month up. */
const WAIT_FOR_COORDINATOR = { retries: { limit: 72, delay: "1 hour", backoff: "constant" } } as const;

export class ExpiryReturnWorkflow extends WorkflowEntrypoint<Cloudflare.Env, ExpiryRunParams> {
  override async run(event: Readonly<WorkflowEvent<ExpiryRunParams>>, step: WorkflowStep): Promise<ExpiryRunOutput> {
    const { runId, companyId, period, startedBy } = event.payload;
    if (runId !== expiryRunId(companyId, period) || event.instanceId !== cloudflareInstanceId(runId)) {
      throw new NonRetryableError("the run id, company, period and instance id do not match");
    }
    const runtime = await requireExpiryRuntime(this.env);
    const coordinator = expiryCoordinator(this.env);
    const relay = (name: string) =>
      step.do(name, async () =>
        relayOutbox({ store: runtime.store, queue: this.env.EXPIRY_OUTBOX, companyId, now: runtime.now() }),
      );

    let ticket: string;
    try {
      ticket = await step.do("take the lock and budget", WAIT_FOR_COORDINATOR, async () => {
        const begun = await coordinator.begin({ lockKey: `${companyId}:${period}`, holder: runId, costPkr: RUN_COST_PKR, period });
        if (!begun.ok) throw new Error(`the coordinator refused: ${begun.reason}`);
        return begun.ticket;
      });
    } catch (error) {
      return { status: "not_run", runId, drafts: 0, approved: 0, reason: error instanceof Error ? error.message : "refused" };
    }

    const shopIds: string[] = [];
    const shopsWithoutOwner: string[] = [];
    let drafts = 0;
    let stopped: string | null = null;
    try {
      const asOf = await step.do("read the Karachi date", async () => karachiDate(runtime.now()));
      const shops = await step.do("list shops", async () => runtime.store.listShops(companyId));
      for (const { shopId, ownerSubject } of shops) {
        if (ownerSubject === null) {
          shopsWithoutOwner.push(shopId);
          continue;
        }
        const run: ShopRun = { runId, companyId, period, shopId, ownerSubject, asOf, ...(startedBy ? { startedBy } : {}) };
        const stock = await step.do(`check stock: ${shopId}`, async () => readShopStock(runtime, run));
        // The check is inside each step, so a step that is retried later asks again. Only a refusal is saved as
        // something new: runs that were already waiting when this was added carry on as before.
        const decided = await step.do(`record the decision: ${shopId}`, async () => {
          if (!(await starterMayStill(runtime, run))) return "refused" as const;
          await recordPrepareDecision(runtime, run, stock);
        });
        const saved = decided === "refused" ? decided : await step.do(`save drafts: ${shopId}`, async () =>
          (await starterMayStill(runtime, run)) ? saveDrafts(runtime, run, stock) : ("refused" as const));
        if (saved === "refused") {
          stopped = await step.do(`stop: ${shopId}`, async () => recordStopped(runtime, run));
          break;
        }
        drafts += saved.drafts;
        shopIds.push(shopId);
      }
    } finally {
      await step.do("release the lock", async () => {
        await coordinator.finish(ticket);
      });
    }
    // Counted once the drafts are ready: the owner may take 7 days to answer. A count that fails never fails the run.
    await step.do("count the run", async () => {
      const correlationId = await runCorrelation(runId);
      console.log(JSON.stringify({ event: "job", company: companyId, job: "expiry_run", item: runId, calls: 0, correlationId }));
      try {
        await runtime.usage.add(companyId, [usageRow({ usageId: `${correlationId}:run`, companyId, correlationId, itemId: runId, job: "expiry_run", work: "no_model", worker: "expiry-run", workerVersion: WORKERS["expiry-run"].version, at: runtime.now() })]);
      } catch (error) {
        console.error("a run was not counted", correlationId, problemOf(error));
      }
    });
    await relay("relay prepared drafts");

    const over = await step.do("check for earlier decisions", async () => reviewAlreadyOver(runtime, { runId, companyId }));
    if (drafts > 0 && !over) {
      // Closing reads the drafts again, so a lost wake-up cannot hide an owner's answer.
      await awaitOwnerReview({
        step: { waitForEvent: (name, options) => step.waitForEvent(name, options) },
        runId,
        recordCase: async () => {},
      });
    }
    const closed = await step.do("close the run", async () => closeRun(runtime, { runId, companyId, shopIds }));
    await relay("relay the ending");
    return { runId, ...closed, ...(stopped === null ? {} : { status: "stopped", reason: stopped }), ...(shopsWithoutOwner.length > 0 ? { shopsWithoutOwner } : {}) };
  }
}
