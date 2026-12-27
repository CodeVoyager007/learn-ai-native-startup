import { bindings, defineConfig, exports, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "expiry-tracking",
    compatibilityDate: "2026-12-24",
    // Next to the Neon database in Singapore. If the database moves, move this too.
    placement: { region: "aws:ap-southeast-1" },
    // Our own log lines are kept (7 days, free up to 500 MB a day). Cloudflare's line for each request is not:
    // it holds the address, which can carry an approval link, and the person's network address.
    observability: {
      enabled: true,
      redactQueryString: true,
      logs: { enabled: true, invocationLogs: false },
      traces: { enabled: false },
    },
    entrypoint,
    env: {
      PI_WORKER: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "PiWorker",
      }),
      SDK_WORKER: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "SdkWorker",
      }),
      SLICE_WORKER: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "SliceWorker",
      }),
      WHATSAPP_INBOX: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "WhatsAppInbox",
      }),
      BILL_REVIEW: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "BillReviewDraft",
      }),
      EXPIRY_COORDINATOR: bindings.durableObject({
        worker: "expiry-tracking",
        exportName: "ExpiryCoordinator",
      }),
      EXPIRY_RETURN: bindings.workflow({
        name: "expiry-return",
        worker: "expiry-tracking",
        exportName: "ExpiryReturnWorkflow",
      }),
      EXPIRY_ADMIN: bindings.workflow({
        name: "expiry-admin",
        worker: "expiry-tracking",
        exportName: "ExpiryAdminWorkflow",
      }),
      EXPIRY_OUTBOX: bindings.queue({ name: "expiry-tracking-outbox" }),
      // The secrets are listed in src/expiry-run/runtime.ts and src/customer/runtime.ts, and must not be declared here:
      // a declared secret is loaded from .dev.vars into every test, and the Neon contract
      // tests empty the database they are given.
    },
    triggers: [
      triggers.scheduled({ schedule: "0 0 1 * *" }),
      triggers.queue({
        name: "expiry-tracking-outbox",
        deadLetterQueue: "expiry-tracking-outbox-dead",
        maxBatchTimeout: 1,
        maxRetries: 5,
      }),
    ],
    exports: {
      PiWorker: exports.durableObject({ storage: "sqlite" }),
      SdkWorker: exports.durableObject({ storage: "sqlite" }),
      SliceWorker: exports.durableObject({ storage: "sqlite" }),
      WhatsAppInbox: exports.durableObject({ storage: "sqlite" }),
      BillReviewDraft: exports.durableObject({ storage: "sqlite" }),
      ExpiryCoordinator: exports.durableObject({ storage: "sqlite" }),
      ExpiryReturnWorkflow: exports.workflow({ name: "expiry-return" }),
      ExpiryAdminWorkflow: exports.workflow({ name: "expiry-admin" }),
    },
  },
});
