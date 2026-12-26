// Scores whether a model picks the right connector tool first, for the requests in
// evals/tool-selection.jsonl. It uses the real tool names, descriptions, inputs and server
// instructions, and runs no tool. The Gemini key comes from the environment.
//   node --env-file=.dev.vars scripts/score-tool-selection.mjs [model]
import { readFileSync, writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { createModels } from "@earendil-works/pi-ai";
import { googleProvider } from "@earendil-works/pi-ai/providers/google";
import { INSTRUCTIONS } from "../src/mcp/instructions.ts";
import { asOffered } from "../src/mcp/confirm.ts";
import { MCP_TOOLS } from "../src/tools/index.ts";
import { parametersOf } from "../src/tools/shared.ts";

const modelId = process.argv[2] ?? "gemini-3.5-flash-lite";
if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
const models = createModels();
models.setProvider(googleProvider());
const model = models.getModel("google", modelId);
if (!model) throw new Error(`no such model: ${modelId}`);

const file = new URL("../evals/tool-selection.jsonl", import.meta.url);
const requests = readFileSync(file, "utf8").trim().split("\n").map((line) => JSON.parse(line));
// AI apps hide the screen's own tools from the model.
const tools = MCP_TOOLS.filter((tool) => tool.ui?.visibility?.includes("model") ?? true).map((tool) => ({ ...tool, ...asOffered(tool) }))
  .map((tool) => ({ name: tool.name, description: tool.description, parameters: parametersOf(tool) }));
const systemPrompt =
  "You are a helpful general assistant in a chat app. The person has connected one connector. Use its tools when they help; otherwise just answer.\n\n" +
  `Connector instructions: ${INSTRUCTIONS}`;

async function firstChoice(request) {
  let problem = "";
  for (let attempt = 0; attempt < 4; attempt += 1) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 20000 * attempt));
    const answer = await models.complete(model, { systemPrompt, messages: [{ role: "user", content: request, timestamp: Date.now() }], tools });
    if (answer.stopReason !== "error") {
      const call = answer.content.find((part) => part.type === "toolCall");
      return { tool: call?.name ?? null, args: call?.arguments ?? null };
    }
    problem = answer.errorMessage ?? "unknown error";
  }
  throw new Error(`the model did not answer: ${problem.replaceAll(process.env.GEMINI_API_KEY, "[key]").slice(0, 300)}`);
}

// The free tier allows 15 requests a minute for each model, so one starts every 4.5 seconds.
const results = await Promise.all(requests.map(async ({ id, kind, request, expect, args }, i) => {
  await new Promise((r) => setTimeout(r, i * 4500));
  const got = await firstChoice(request);
  const pass = expect.includes(got.tool) && (args === undefined || isDeepStrictEqual({ ...args }, { ...got.args }));
  return { id, kind, request, expect, ...(args ? { expectArgs: args } : {}), got: got.tool, gotArgs: got.args, pass };
}));

const passed = results.filter((r) => r.pass).length;
for (const r of results) console.log(`${r.pass ? "ok  " : "MISS"} ${r.id}. ${r.request} -> ${r.got ?? "no tool"} ${r.gotArgs ? JSON.stringify(r.gotArgs) : ""}`);
console.log(`\n${modelId}: ${passed} of ${results.length}`);
writeFileSync(new URL(`../evals/tool-selection-${modelId}.json`, import.meta.url), JSON.stringify({ model: modelId, at: new Date().toISOString(), passed, of: results.length, results }, null, 2) + "\n");
