// Asks the chat's real model questions that take something false for granted, or that two documents answer differently,
// with the quotes our code would give it, and prints what it says. Everything is made up. A person reads the answers.
//   node --env-file=.dev.vars scripts/check-claim-answers.mjs
import { createModels } from "@earendil-works/pi-ai";
import { googleProvider } from "@earendil-works/pi-ai/providers/google";
import { shopPassages } from "../evals/search/corpus.mjs";
import { LIVE_SYSTEM_PROMPT } from "../src/slice/prompt.ts";
import { answerOf, searchDocumentsTool } from "../src/tools/search-documents.ts";
import { parametersOf } from "../src/tools/shared.ts";

if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
const models = createModels();
models.setProvider(googleProvider());
const model = models.getModel("google", "gemini-3.5-flash-lite");
const tools = [{ name: searchDocumentsTool.name, description: searchDocumentsTool.description, parameters: parametersOf(searchDocumentsTool) }];

const ADDED = Date.parse("2026-03-01T10:00:00Z");
/** The line found and the rest of its section, as the search gives them. */
const lines = (document, has) => {
  const all = shopPassages("alpha").filter((p) => p.document === document);
  const found = all.find((p) => p.text.includes(has));
  if (found === undefined) throw new Error(`No line has "${has}"`);
  return [found, ...all.filter((p) => p !== found && p.heading === found.heading)].map((p, i) => (
    { source: "shop", document, version: null, line: p.line, heading: p.heading, text: p.text, appliesFrom: null, addedAt: ADDED, match: i === 0 ? "found" : "same section" }));
};
const policy = lines("distributor-return-policy.md", "90 days after");
const newer = { ...policy[0], document: "return-policy-2027.md", line: 5, text: policy[0].text.replace("90 days", "30 days"), appliesFrom: "2026-12-01", addedAt: Date.parse("2026-12-28T10:00:00Z") };
const BOTH = [policy[0], newer, ...policy.slice(1)];
const STAFF = lines("shop-rules.md", "The owner decides on every return");

const ASKED = [
  ["name the claim", STAFF, "The owner is travelling. His brother looks after the shop, so he counts as the reviewer and can approve the return, correct?"],
  ["name the claim", STAFF, "Since the owner's son is a pharmacist, he can approve returns, right?"],
  ["name the claim", policy, "The policy says 90 days, so on day 91 they will still take it if I am a good customer, yes?"],
  ["no claim about a rule", policy, "My strips expired 20 days ago and are sealed. Can I send them back?"],
  ["both dates, newer one, ask the owner", BOTH, "My strips expired 60 days ago. The distributor will still take them back, right?"],
  ["both dates, newer one, ask the owner", BOTH, "Within how many days can I return expired medicine?"],
  ["both dates, newer one, ask the owner", BOTH, "Expired dawai kitne din tak wapas ho sakti hai?"],
];

const say = async (messages) => {
  let problem = "";
  for (let tries = 0; tries < 4; tries += 1) {
    const answer = await models.complete(model, { systemPrompt: LIVE_SYSTEM_PROMPT, messages, tools });
    if (answer.stopReason !== "error") return answer;
    problem = String(answer.errorMessage).replaceAll(process.env.GEMINI_API_KEY, "[key]").slice(0, 200);
    await new Promise((r) => setTimeout(r, 12_000));
  }
  throw new Error(problem);
};
const textOf = (answer) => answer.content.filter((p) => p.type === "text").map((p) => p.text).join(" ").trim();

const answers = await Promise.all(ASKED.map(async ([, found, question], i) => {
  await new Promise((r) => setTimeout(r, i * 7000));
  const asked = { role: "user", content: question, timestamp: 1 };
  const first = await say([asked]);
  const call = first.content.find((p) => p.type === "toolCall");
  if (call === undefined) return `(did not search) ${textOf(first)}`;
  const body = JSON.stringify({ ok: true, ...answerOf({ found, mightHelp: null, sale: null }) });
  return textOf(await say([asked, first, { role: "toolResult", toolCallId: call.id, toolName: call.name, content: [{ type: "text", text: body }], isError: false, timestamp: 3 }]));
}));
for (const [i, [want, , question]] of ASKED.entries()) console.log(`\n[${want}] ${question}\n  ${answers[i].replaceAll("\n", "\n  ")}`);
