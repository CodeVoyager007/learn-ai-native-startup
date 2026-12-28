import { bindings, defineConfig, exports, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

/**
 * The live Worker, or with `--mode staging` a copy for made-up data only. The copy has its own name, storage, queue
 * and workflows, so nothing it does can reach the live ones. Any other mode, tests included, means the live names.
 */
export default defineConfig(({ mode }) => {
  const suffix = mode === "staging" ? "-staging" : "";
  const name = `expiry-tracking${suffix}`;

  return {
    worker: {
      name,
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
          worker: name,
          exportName: "PiWorker",
        }),
        SDK_WORKER: bindings.durableObject({
          worker: name,
          exportName: "SdkWorker",
        }),
        SLICE_WORKER: bindings.durableObject({
          worker: name,
          exportName: "SliceWorker",
        }),
        WHATSAPP_INBOX: bindings.durableObject({
          worker: name,
          exportName: "WhatsAppInbox",
        }),
        BILL_REVIEW: bindings.durableObject({
          worker: name,
          exportName: "BillReviewDraft",
        }),
        EXPIRY_COORDINATOR: bindings.durableObject({
          worker: name,
          exportName: "ExpiryCoordinator",
        }),
        EXPIRY_RETURN: bindings.workflow({
          name: `expiry-return${suffix}`,
          worker: name,
          exportName: "ExpiryReturnWorkflow",
        }),
        EXPIRY_ADMIN: bindings.workflow({
          name: `expiry-admin${suffix}`,
          worker: name,
          exportName: "ExpiryAdminWorkflow",
        }),
        SHOP_DELETION: bindings.workflow({
          name: `shop-deletion${suffix}`,
          worker: name,
          exportName: "ShopDeletionWorkflow",
        }),
        DOCUMENT_INGEST: bindings.workflow({
          name: `document-ingest${suffix}`,
          worker: name,
          exportName: "DocumentIngestWorkflow",
        }),
        // Only to turn text into numbers (src/search/embed.ts). Off outside the live app, so no test can reach the real model.
        AI: bindings.ai({ dev: { remote: false } }),
        EXPIRY_OUTBOX: bindings.queue({ name: `${name}-outbox` }),
        // The secrets are listed in src/expiry-run/runtime.ts and src/customer/runtime.ts, and must not be declared here:
        // a declared secret is loaded from .dev.vars into every test, and the Neon contract
        // tests empty the database they are given.
      },
      triggers: [
        triggers.scheduled({ schedule: "0 0 1 * *" }),
        triggers.scheduled({ schedule: "30 20 * * *" }),
        triggers.queue({
          name: `${name}-outbox`,
          deadLetterQueue: `${name}-outbox-dead`,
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
        ExpiryReturnWorkflow: exports.workflow({ name: `expiry-return${suffix}` }),
        ExpiryAdminWorkflow: exports.workflow({ name: `expiry-admin${suffix}` }),
        DocumentIngestWorkflow: exports.workflow({ name: `document-ingest${suffix}` }),
        ShopDeletionWorkflow: exports.workflow({ name: `shop-deletion${suffix}` }),
      },
    },
  };
});
