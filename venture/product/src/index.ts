import { handleFetch, handleQueue, handleScheduled } from "./expiry-run/handlers.ts";
import type { OutboxEvent } from "./expiry-run/run-store.ts";

export { PiWorker } from "./pi-worker.ts";
export { SdkWorker } from "./sdk-worker.ts";
export { SliceWorker } from "./slice/slice-worker.ts";
export { WhatsAppInbox } from "./whatsapp/inbox-object.ts";
export { BillReviewDraft } from "./review/draft-object.ts";
export { ExpiryCoordinator } from "./expiry-run/coordinator-object.ts";
export { ExpiryAdminWorkflow } from "./expiry-run/admin-workflow.ts";
export { ExpiryReturnWorkflow } from "./expiry-run/workflow.ts";
export { DocumentIngestWorkflow } from "./search/workflow.ts";
export { ShopDeletionWorkflow } from "./deletion/workflow.ts";

export default {
  fetch: (request: Request, env: Cloudflare.Env, ctx: ExecutionContext) => handleFetch(request, env, ctx),
  scheduled: (controller: ScheduledController, env: Cloudflare.Env, _ctx: ExecutionContext) => handleScheduled(controller, env),
  queue: (batch: MessageBatch<OutboxEvent>, env: Cloudflare.Env, _ctx: ExecutionContext) => handleQueue(batch, env),
};
