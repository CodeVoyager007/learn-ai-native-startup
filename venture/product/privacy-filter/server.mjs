// OpenAI's Privacy Filter as a small local service: text in, the places of personal details out. A trial, not part of the app.
//   POST / with {"text": "..."} answers {"spans": [{"label", "start", "end", "score"}], "unplaced": 0, "ms": 12}
// The model is kept outside the project, in ~/.cache/privacy-filter-model.
import { createServer } from "node:http";
import { homedir } from "node:os";
import { env, pipeline } from "@huggingface/transformers";

env.cacheDir = process.env.MODEL_DIR ?? `${homedir()}/.cache/privacy-filter-model`;
const PORT = Number(process.env.PORT ?? 8791);
const MAX = 20_000;

const started = performance.now();
const classify = await pipeline("token-classification", "openai/privacy-filter", { dtype: "q4", device: "cpu" });
console.log(JSON.stringify({ readyMs: Math.round(performance.now() - started), memoryMb: Math.round(process.memoryUsage().rss / 1e6) }));

/** The library gives the words it marked but not where they are, so each is looked for after the one before it. */
export function place(text, groups) {
  const spans = [];
  let from = 0;
  let unplaced = 0;
  for (const { entity_group: label, word, score } of groups) {
    const wanted = word.trim();
    const start = wanted === "" ? -1 : text.indexOf(wanted, from);
    if (start === -1) {
      unplaced += 1;
      continue;
    }
    from = start + wanted.length;
    spans.push({ label, start, end: from, score });
  }
  return { spans, unplaced };
}

createServer((request, response) => {
  const answer = (status, body) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  let body = "";
  request.setEncoding("utf8").on("data", (part) => {
    if (body.length <= MAX * 4) body += part;
  }).on("end", async () => {
    try {
      const { text } = JSON.parse(body);
      if (typeof text !== "string" || text.length > MAX) return answer(400, { error: "send text" });
      const from = performance.now();
      const found = place(text, await classify(text, { aggregation_strategy: "simple" }));
      answer(200, { ...found, ms: Math.round(performance.now() - from), memoryMb: Math.round(process.memoryUsage().rss / 1e6) });
    } catch {
      // Never the text itself.
      answer(500, { error: "the filter could not answer" });
    }
  });
}).listen(PORT, process.env.HOST ?? "127.0.0.1");
