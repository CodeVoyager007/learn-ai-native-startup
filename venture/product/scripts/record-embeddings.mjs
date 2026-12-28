// Asks bge-m3 for the numbers of every made-up passage, approved rule and question, and saves them for the tests.
// It uses the signed-in cf command. Everything sent is made up or public.
//   node scripts/record-embeddings.mjs
import { execFile } from "node:child_process";
import { writeFileSync } from "node:fs";
import { promisify } from "node:util";
import { QUESTIONS, RULES, shopPassages } from "../evals/search/corpus.mjs";
import { sha256Hex } from "../src/dsor/canonical.ts";
import { BATCH, checked, EMBEDDING_MODEL } from "../src/search/vectors.ts";

const run = promisify(execFile);
const texts = [...new Set([...shopPassages("alpha"), ...shopPassages("bravo"), ...RULES].map(({ embed }) => embed).concat(QUESTIONS.map(({ question, inEnglish }) => inEnglish ?? question)))];
const saved = {};
let neurons = 0;
for (let i = 0; i < texts.length; i += BATCH) {
  const part = texts.slice(i, i + BATCH);
  const { stdout } = await run("npx", ["cf", "ai", "run", EMBEDDING_MODEL, "--quiet", "--body", JSON.stringify({ text: part })], { maxBuffer: 64_000_000 });
  const answer = JSON.parse(stdout.slice(stdout.indexOf("{")));
  neurons += answer.meta?.neurons ?? 0;
  for (const [n, vector] of checked(answer.data ?? answer.result?.data, part.length).entries()) {
    // One byte a number: the order of results stays the same, and the file stays small.
    const largest = Math.max(...vector.map(Math.abs));
    saved[(await sha256Hex(part[n])).slice(-16)] = Buffer.from(Int8Array.from(vector, (x) => Math.round((x / largest) * 127)).buffer).toString("base64");
  }
}
writeFileSync(new URL("../evals/search/embeddings-bge-m3.json", import.meta.url), `${JSON.stringify({ model: EMBEDDING_MODEL, at: new Date().toISOString().slice(0, 10), vectors: saved }, null, 1)}\n`);
console.log(`${texts.length} texts, ${neurons.toFixed(2)} of the 10,000 free neurons a day`);
