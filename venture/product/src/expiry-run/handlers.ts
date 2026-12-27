/** Connects the run to the Worker's fetch, scheduled and queue events. */
import { handleCustomer } from "../customer/http.ts";
import { handleExpiryRequest } from "./http.ts";
import { guarded } from "../guard.ts";
import { problemOf } from "../log.ts";
import { consumeEvent, relayOutbox } from "./outbox.ts";
import { REVIEW_EVENT_TYPE } from "./review.ts";
import type { OutboxEvent } from "./run-store.ts";
import { requireExpiryRuntime } from "./runtime.ts";
import { requireCustomerCore } from "../customer/runtime.ts";
import { CLEAN_UP_CRON, startMonthlyRuns } from "./schedule.ts";
import { cloudflareInstanceId, cloudflareWorkflowPort } from "./workflow-id.ts";

const RETRY_SECONDS = 30;
const ENDED = new Set(["complete", "errored", "terminated"]);

/** Safe to repeat: the run reads one review event and ignores the rest. */
async function notifyReviewed(env: Cloudflare.Env, runId: string): Promise<void> {
  const instance = await env.EXPIRY_RETURN.get(cloudflareInstanceId(runId));
  try {
    await instance.sendEvent({ type: REVIEW_EVENT_TYPE, payload: { runId } });
  } catch (error) {
    // A run that already ended has nothing left to wake.
    if (!ENDED.has((await instance.status()).status)) throw error;
  }
}

export const handleFetch = (request: Request, env: Cloudflare.Env, ctx: ExecutionContext): Promise<Response> =>
  guarded(request, (checked) => route(checked, env, ctx));

async function route(request: Request, env: Cloudflare.Env, ctx: ExecutionContext): Promise<Response> {
  const answered = await handleCustomer(request, env, ctx);
  if (answered !== null) return answered;
  return handleExpiryRequest(request, () => requireExpiryRuntime(env), (runtime, companyId) => {
    // If this fails, the row stays unpublished and the company's next relay sends it.
    ctx.waitUntil(relayOutbox({ store: runtime.store, queue: env.EXPIRY_OUTBOX, companyId, now: runtime.now() }));
  });
}

export async function handleScheduled(controller: ScheduledController, env: Cloudflare.Env): Promise<void> {
  if (controller.cron === CLEAN_UP_CRON) {
    const { access } = await requireCustomerCore(env);
    console.log(JSON.stringify({ event: "clean_up", deleted: await access.forgetExpired() }));
    return;
  }
  const { store, workers } = await requireExpiryRuntime(env);
  const workflow = cloudflareWorkflowPort(env.EXPIRY_RETURN);
  await startMonthlyRuns({ store, workers, workflow, scheduledTime: controller.scheduledTime });
}

export async function handleQueue(batch: MessageBatch<OutboxEvent>, env: Cloudflare.Env): Promise<void> {
  const { store, now } = await requireExpiryRuntime(env);
  for (const message of batch.messages) {
    try {
      const outcome = await consumeEvent(message.body, { store, now, notifyReviewed: (runId) => notifyReviewed(env, runId) });
      // The run's ID joins this line to the mcp_call that started it.
      console.log(JSON.stringify({ event: "outbox", type: message.body.type, item: message.body.payload.runId, outcome }));
      message.ack();
    } catch (error) {
      console.error("outbox event will be retried", message.id, problemOf(error));
      message.retry({ delaySeconds: RETRY_SECONDS });
    }
  }
}
