// Puts our approved rules into the search, for every shop. Only rules the ksor build admitted, each with its version.
//   node --env-file=.dev.vars scripts/publish-knowledge.mjs
// It replaces what is there in one go. The founder runs it after an admitted ksor build. The rules are public.
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { neon } from "@neondatabase/serverless";
import { ADMITTED_RULES_BUNDLE } from "../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../src/ksor/rules.ts";
import { asVector } from "../src/search/documents.ts";
import { knowledgePassages } from "../src/search/knowledge.ts";
import { BATCH, checked, EMBEDDING_MODEL } from "../src/search/vectors.ts";

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const run = promisify(execFile);
const passages = knowledgePassages(await loadAdmittedRules(ADMITTED_RULES_BUNDLE));
const rows = [];
for (let i = 0; i < passages.length; i += BATCH) {
  const part = passages.slice(i, i + BATCH);
  const { stdout } = await run("npx", ["cf", "ai", "run", EMBEDDING_MODEL, "--quiet", "--body", JSON.stringify({ text: part.map((p) => p.embed) })], { maxBuffer: 64_000_000, env: { ...process.env, DATABASE_URL: "" } });
  const answer = JSON.parse(stdout.slice(stdout.indexOf("{")));
  for (const [n, vector] of checked(answer.data ?? answer.result?.data, part.length).entries()) {
    const { document, version, line, heading, text } = part[n];
    rows.push({ document, version, line, heading, text, vector: asVector(vector) });
  }
}
const sql = neon(DATABASE_URL);
await sql.transaction((txn) => [
  txn.query("delete from knowledge_passages"),
  txn.query(`insert into knowledge_passages (document, version, line, heading, text, embedding)
             select r.document, r.version, r.line, r.heading, r.text, r.vector::vector
               from jsonb_to_recordset($1::jsonb) as r(document text, version text, line integer, heading text, text text, vector text)`, [JSON.stringify(rows)]),
]);
console.log(`${rows.length} passages from ${new Set(rows.map((r) => r.document)).size} approved rules are searchable.`);
