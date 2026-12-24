import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

/** Used by `cf build` and `cf deploy`. The Worker itself is described in cloudflare.config.ts. */
export default defineConfig({ plugins: [cloudflare()] });
