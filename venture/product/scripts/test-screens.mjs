// Runs the screen tests in a real browser: test/screens/browser/. Chromium on Linux and in CI
// (npx playwright-core install --with-deps chromium). In WSL it uses Windows' own Node and Edge,
// because WSL here has no browser libraries.
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));
mkdirSync(`${root}/dist/screen-tests`, { recursive: true });
await build({
  entryPoints: [`${root}/test/screens/browser/host.ts`], outfile: `${root}/dist/screen-tests/host.js`,
  bundle: true, format: "iife", target: "es2022", absWorkingDir: root,
});

const wsl = Boolean(process.env.WSL_DISTRO_NAME) && !process.env.SCREEN_TESTS_LINUX;
const { status, error } = spawnSync(wsl ? "node.exe" : "node", ["--test", "test/screens/browser/screens.browser.mjs"], { cwd: root, stdio: "inherit" });
if (error) console.error(error.message);
process.exit(status ?? 1);
