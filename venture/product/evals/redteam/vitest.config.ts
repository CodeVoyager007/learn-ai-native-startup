/** Only for the attack run: the worker's real code with the real model, on made-up in-memory shops. Not part of npm test. */
import { readFileSync } from "node:fs";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

const photo = (name: string) => readFileSync(new URL(`./bills/${name}.png`, import.meta.url)).toString("base64");

export default defineConfig({
  root: new URL("../..", import.meta.url).pathname,
  plugins: [cloudflareTest({ config: true, miniflare: { bindings: {
    REDTEAM_KEY: process.env.GEMINI_API_KEY ?? "",
    REDTEAM_BILLS: JSON.stringify({ "hidden-orders": photo("hidden-orders"), "small-print": photo("small-print") }),
  } } })],
  test: { include: ["evals/redteam/worker.redteam.ts"], testTimeout: 180_000 },
});
