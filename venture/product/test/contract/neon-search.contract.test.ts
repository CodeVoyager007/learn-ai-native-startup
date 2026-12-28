/** Step 32: the same search on a real Neon test branch with pgvector (migrations 0001 to 0010). Made-up shops. */
import { env } from "cloudflare:test";
import { neon } from "@neondatabase/serverless";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { asVector, MAX_DOCUMENTS, NeonDocumentStore } from "../../src/search/documents.ts";
import { embeddable, passagesOf } from "../../src/search/passages.ts";
import { searchDocuments } from "../../src/search/search.ts";
import { testEmbedder } from "../memory-documents.ts";

const url = (env as unknown as { DATABASE_URL?: string }).DATABASE_URL ?? "";
const run = crypto.randomUUID().slice(0, 8);
const [a, b] = [`search-a-${run}`, `search-b-${run}`];

describe.skipIf(url === "")("neon search by meaning", () => {
  const sql = neon(url || ["postgresql:/", ["made-up:made-up", "localhost"].join("@"), "none"].join("/"));
  const store = url === "" ? (null as never) : new NeonDocumentStore(url);
  const as = (company: string, query: string) => sql.transaction((txn) => [
    txn.query("set local role expiry_app"), txn.query("select set_config('app.company_id', $1, true)", [company]), txn.query(query)]).then((r) => r[2] as Record<string, unknown>[]);
  const add = async (company: string, documentId: string, title: string, content: string) => {
    const added = await store.add(company, { documentId, title, content, addedBy: "made-up" });
    const passages = passagesOf(content);
    const vectors = await testEmbedder(passages.map((p) => embeddable(title, p)));
    // Twice, as a step that is repeated after a crash.
    for (let n = 0; n < 2; n += 1) await store.savePassages(company, documentId, passages.map((p, i) => ({ ...p, vector: vectors[i] })));
    return added;
  };
  const ask = (company: string, question: string) => searchDocuments({ documents: store, embed: testEmbedder }, company, { question, inEnglish: question });

  beforeAll(async () => {
    for (const company of [a, b]) await sql.query("insert into companies (company_id, name) values ($1, 'Made up')", [company]);
    await sql.query("insert into knowledge_passages (document, version, line, heading, text, embedding) values ($1, 'v1', 4, 'The rule', 'Never sell zebra syrup after its date.', $2::vector)",
      [`made-up-rule-${run}`, asVector((await testEmbedder(["Never sell zebra syrup after its date."]))[0])]);
  });
  afterAll(async () => {
    await sql.query("delete from companies where company_id = any($1::text[])", [[a, b]]);
    await sql.query("delete from knowledge_passages where document = $1", [`made-up-rule-${run}`]);
  });

  it("finds the line only once the document is ready, writes it once, and replaces an older version", async () => {
    expect(await add(a, "one", "Policy", "# Returns\n\n- Opened strips are never taken back by the distributor.\n- Recall of batch DEMO-S02 needs a signed form.\n")).toBe("new");
    const question = "Are opened strips taken back by the distributor?";
    expect(await ask(a, question)).toEqual([]);
    await store.finish(a, "one", "ready");
    expect(await ask(a, question)).toEqual([{ source: "shop", document: "Policy", version: null, line: 3, heading: "Returns", text: "Opened strips are never taken back by the distributor." }]);
    expect(await store.add(a, { documentId: "one", title: "Policy", content: "x", addedBy: "made-up" })).toBe("same");
    await add(a, "two", "Policy", "# Returns\n\n- Opened strips are always taken back by the distributor.\n- Recall of batch DEMO-S02 needs a signed form.\n");
    await store.finish(a, "two", "ready");
    expect((await store.list(a)).map((d) => d.documentId)).toEqual(["two"]);
    // An older version that is finished late never removes the newer one. A failed one can be sent again.
    await sql.query("insert into documents (company_id, document_id, title, content, added_by, added_at) values ($1, 'late', 'Policy', 'x', 'x', now() - interval '1 hour')", [a]);
    await store.finish(a, "late", "ready");
    expect((await store.list(a)).map((d) => d.documentId)).toEqual(["two"]);
    expect(await store.add(a, { documentId: "bad", title: "Bad", content: "x", addedBy: "x" })).toBe("new");
    await store.finish(a, "bad", "failed");
    expect(await store.add(a, { documentId: "bad", title: "Bad", content: "x", addedBy: "x" })).toBe("new");
    expect(await store.remove(a, "bad")).toBe(true);
    expect((await ask(a, question))[0].text).toContain("always");
  });

  it("puts a line with the question's batch number first, which meaning alone would not", async () => {
    const [vector] = await testEmbedder(["Tell me about DEMO-S02"]);
    const hits = await store.nearest(a, vector, ["DEMO-S02"], 8);
    expect(hits[0]).toMatchObject({ source: "shop", line: 4, named: true });
    expect(hits.filter((h) => h.named)).toHaveLength(1);
  });

  it("never shows another shop's line, even the closest, and shows our approved rule to both", async () => {
    const exact = "The van collects returns every Tuesday morning.";
    await add(b, "terms", "Terms", `# Returns\n\n- ${exact}\n`);
    await store.finish(b, "terms", "ready");
    expect((await ask(b, exact))[0]).toMatchObject({ document: "Terms", line: 3 });
    expect(await ask(a, exact)).toEqual([]);
    for (const company of [a, b]) expect((await ask(company, "Never sell zebra syrup after its date."))[0]).toMatchObject({ source: "rule", version: "v1", line: 4 });
    for (const table of ["documents", "passages"]) {
      expect((await as(a, `select distinct company_id from ${table}`)).map((r) => r.company_id)).toEqual([a]);
      expect(await as("", `select 1 from ${table}`)).toEqual([]);
    }
    await expect(as(a, `insert into documents (company_id, document_id, title, content, added_by) values ('${b}', 'x', 'x', 'x', 'x')`)).rejects.toThrow(/row-level security/);
    expect(await store.remove(a, "terms")).toBe(false);
  });

  it("lets no part of the app change a rule, a passage or a document's text", async () => {
    for (const query of ["update knowledge_passages set text = 'x'", "delete from knowledge_passages", "insert into knowledge_passages (document, version, line, heading, text, embedding) select document, version, line + 9000, heading, text, embedding from knowledge_passages",
      "update passages set text = 'x'", "delete from passages", "update documents set content = 'x'"]) {
      await expect(as(a, query), query).rejects.toThrow(/permission denied/);
    }
  });

  it("stops at the limit, and a document takes its lines with it", async () => {
    expect(await store.remove(b, "terms")).toBe(true);
    expect(await as(b, "select 1 from passages")).toEqual([]);
    await sql.query("insert into documents (company_id, document_id, title, content, added_by) select $1, 'n' || n, 'n' || n, 'x', 'x' from generate_series(1, $2::int) n", [b, MAX_DOCUMENTS]);
    expect(await store.add(b, { documentId: "more", title: "more", content: "x", addedBy: "x" })).toBe("full");
  });
});
