/**
 * The monthly expiry return run. Each step's result is saved, so a restart
 * continues where it stopped. The lock is held only while drafts are prepared,
 * not during the 7-day wait.
 */
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";
import { expiryCoordinator, RUN_COST_PKR } from "./coordinator-object.ts";
import { relayOutbox } from "./outbox.ts";
import { closeRun, readShopStock, recordPrepareDecision, saveDrafts, type RunStatus, type ShopRun } from "./prepare.ts";
import { awaitOwnerReview } from "./review.ts";
import { requireExpiryRuntime } from "./runtime.ts";
import { karachiDate } from "./schedule.ts";
import { expiryRunId, type ExpiryRunParams } from "./starter.ts";
import { cloudflareInstanceId } from "./workflow-id.ts";

export type ExpiryRunOutput = {
  status: RunStatus | "not_run";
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
    const { runId, companyId, period } = event.payload;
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
    try {
      const asOf = await step.do("read the Karachi date", async () => karachiDate(runtime.now()));
      const shops = await step.do("list shops", async () => runtime.store.listShops(companyId));
      for (const { shopId, ownerSubject } of shops) {
        if (ownerSubject === null) {
          shopsWithoutOwner.push(shopId);
          continue;
        }
        const run: ShopRun = { runId, companyId, period, shopId, ownerSubject, asOf };
        const stock = await step.do(`check stock: ${shopId}`, async () => readShopStock(runtime, run));
        await step.do(`record the decision: ${shopId}`, async () => recordPrepareDecision(runtime, run, stock));
        drafts += (await step.do(`save drafts: ${shopId}`, async () => saveDrafts(runtime, run, stock))).drafts;
        shopIds.push(shopId);
      }
    } finally {
      await step.do("release the lock", async () => {
        await coordinator.finish(ticket);
      });
    }
    await relay("relay prepared drafts");

    let closed = { drafts: 0, approved: 0 };
    const close = async (status: RunStatus) => {
      closed = await step.do("close the run", async () => closeRun(runtime, { runId, companyId, shopIds, status }));
    };
    let status: RunStatus = "nothing_to_return";
    if (drafts === 0) {
      await close(status);
    } else {
      const outcome = await awaitOwnerReview({
        step: { waitForEvent: (name, options) => step.waitForEvent(name, options) },
        runId,
        recordCase: (record) => close(record.status),
      });
      status = outcome.status;
    }
    await relay("relay the ending");
    return { status, runId, ...closed, ...(shopsWithoutOwner.length > 0 ? { shopsWithoutOwner } : {}) };
  }
}
