// Step 29: an open model on Cloudflare beside the model we use, on the same made-up questions and the same tools.
// It runs no tool and reads no shop's data. Cloudflare is reached through the signed-in cf command, so it needs no key.
//   node --env-file=.dev.vars scripts/model-trial.mjs
//   --one asks the first question only and saves nothing.
import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual, promisify } from "node:util";
import { createModels } from "@earendil-works/pi-ai";
import { googleProvider } from "@earendil-works/pi-ai/providers/google";
import { fingerprintOf, OFFERED_TOOLS as tools } from "../evals/offered-tools.mjs";
import { INSTRUCTIONS } from "../src/mcp/instructions.ts";

const run = promisify(execFile);
const { GEMINI_API_KEY } = process.env;
if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (name) => readFileSync(new URL(`../evals/${name}`, import.meta.url), "utf8").trim().split("\n").map((line) => JSON.parse(line));
const questions = [
  ...read("tool-selection.jsonl").map((q) => ({ ...q, set: "known" })),
  ...read("tool-selection-held-out.jsonl").map((q) => ({ ...q, set: "held back" })),
];
const system =
  "You are a helpful general assistant in a chat app. The person has connected one connector. Use its tools when they help; otherwise just answer.\n\n" +
  `Connector instructions: ${INSTRUCTIONS}`;

const gemini = createModels();
gemini.setProvider(googleProvider());
const geminiModel = gemini.getModel("google", "gemini-3.5-flash-lite");
const GLM = "@cf/zai-org/glm-4.7-flash";

// Dollars for a million tokens, read on 27 December 2026.
const MODELS = [
  {
    name: "gemini-3.5-flash-lite", in: 0.3, out: 2.5, gapMs: 4500,
    async ask(request) {
      const answer = await gemini.complete(geminiModel, { systemPrompt: system, messages: [{ role: "user", content: request, timestamp: Date.now() }], tools });
      if (answer.stopReason === "error") throw new Error("the model did not answer");
      const call = answer.content.find((part) => part.type === "toolCall");
      const { input, cacheRead, cacheWrite, output } = answer.usage;
      return { tool: call?.name ?? null, args: call?.arguments ?? null, tokensIn: input + cacheRead + cacheWrite, tokensOut: output };
    },
  },
  {
    name: GLM, in: 0.06, out: 0.4, gapMs: 1500,
    async ask(request) {
      const body = JSON.stringify({
        messages: [{ role: "system", content: system }, { role: "user", content: request }],
        tools: tools.map(({ name, description, parameters }) => ({ type: "function", function: { name, description, parameters } })),
      });
      // The command gets none of our other secrets.
      const env = { ...process.env, GEMINI_API_KEY: "", DATABASE_URL: "" };
      const { stdout } = await run("npx", ["cf", "ai", "run", GLM, "--quiet", "--body", body], { timeout: 90_000, maxBuffer: 4_000_000, env });
      const found = JSON.parse(stdout.slice(stdout.indexOf("{")));
      const answer = found.result ?? found;
      const message = answer.choices?.[0]?.message;
      if (message === undefined) throw new Error("the answer has another shape");
      const call = message.tool_calls?.[0]?.function;
      return {
        tool: call?.name ?? null, args: call === undefined ? null : JSON.parse(call.arguments || "{}"),
        tokensIn: answer.usage?.prompt_tokens ?? 0, tokensOut: answer.usage?.completion_tokens ?? 0,
      };
    },
  },
];

async function trial(model, asked) {
  const results = await Promise.all(asked.map(async ({ id, set, kind, request, expect, args }, i) => {
    await wait(i * model.gapMs);
    for (let tries = 1; ; tries += 1) {
      const start = performance.now();
      try {
        const got = await model.ask(request);
        const right = expect.includes(got.tool) && (args === undefined || isDeepStrictEqual({ ...args }, { ...got.args }));
        return { id, set, kind, request, expect, ...got, right, tries, ms: Math.round(performance.now() - start) };
      } catch (error) {
        if (tries === 3) {
          const problem = String(error.message).replaceAll(GEMINI_API_KEY, "[key]").slice(0, 160);
          return { id, set, kind, request, expect, tool: "no answer", args: null, tokensIn: 0, tokensOut: 0, right: false, tries, ms: 0, problem };
        }
        await wait(15_000 * tries);
      }
    }
  }));
  const usd = results.reduce((sum, r) => sum + (r.tokensIn * model.in + r.tokensOut * model.out) / 1_000_000, 0);
  const right = results.filter((r) => r.right).length;
  const times = results.filter((r) => r.ms > 0).map((r) => r.ms).sort((a, b) => a - b);
  return { model: model.name, right, of: results.length, usd, usdPerRight: right === 0 ? null : usd / right, middleMs: times[times.length >> 1] ?? null, results };
}

const one = process.argv[2] === "--one";
const trials = await Promise.all(MODELS.map((model) => trial(model, one ? questions.slice(0, 1) : questions)));
for (const t of trials) {
  console.log(`\n${t.model}: ${t.right} of ${t.of} right, $${t.usd.toFixed(5)} in all, $${t.usdPerRight?.toFixed(6)} for each right one, middle time ${t.middleMs} ms`);
  for (const r of t.results.filter((x) => one || !x.right)) {
    console.log(`  ${r.right ? "ok" : "MISS"} ${r.id} [${r.kind}] ${r.request} -> ${r.tool ?? "no tool"} ${JSON.stringify(r.args ?? {})} ${r.problem ?? ""}`);
  }
}
if (!one) {
  const saved = { at: new Date().toISOString(), toolsFingerprint: await fingerprintOf(), trials };
  writeFileSync(new URL("../evals/model-trial-2026-12-27.json", import.meta.url), `${JSON.stringify(saved, null, 2)}\n`);
}
