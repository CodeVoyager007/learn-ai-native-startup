import { defineConfig, exports } from "cf/config";

export default defineConfig({
  worker: {
    name: "expiry-tracking",
    compatibilityDate: "2026-12-24",
    exports: {
      PiWorker: exports.durableObject({ storage: "sqlite" }),
      SdkWorker: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
