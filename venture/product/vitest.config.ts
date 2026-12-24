import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

const databaseUrl = process.env.DATABASE_URL;

export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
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
