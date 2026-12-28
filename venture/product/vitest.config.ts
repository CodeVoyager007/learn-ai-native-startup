import { existsSync, readFileSync } from "node:fs";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";
import { refuseLiveDatabase } from "./scripts/live-guard.mjs";

const databaseUrl = process.env.DATABASE_URL;
const devVars = new URL(".dev.vars", import.meta.url);
if (databaseUrl !== undefined && existsSync(devVars)) refuseLiveDatabase(databaseUrl, readFileSync(devVars, "utf8"));

export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
      // No test may reach Cloudflare. Without this, a run with no login fails.
      remoteBindings: false,
      ...(databaseUrl === undefined
        ? {}
        : { miniflare: { bindings: { DATABASE_URL: databaseUrl } } }),
    }),
  ],
  test:
    databaseUrl === undefined
      ? undefined
      : {
          testTimeout: 120000,
          hookTimeout: 120000,
        },
});
