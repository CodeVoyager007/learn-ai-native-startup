import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "expiry-tracking",
    compatibilityDate: "2026-12-24",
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
    },
    exports: {
      PiWorker: exports.durableObject({ storage: "sqlite" }),
      SdkWorker: exports.durableObject({ storage: "sqlite" }),
      SliceWorker: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
