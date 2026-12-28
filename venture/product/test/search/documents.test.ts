/** Step 32: a shop's documents, from the owner's page to an answer with its line. Made-up shops and documents. */
import { introspectWorkflowInstance } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { knowledgePassages } from "../../src/search/knowledge.ts";
import { passagesOf } from "../../src/search/passages.ts";
import { codesIn, sureOf } from "../../src/search/search.ts";
import type { Hit } from "../../src/search/documents.ts";
import { documentIdOf } from "../../src/search/workflow.ts";
import { answerOf, SILENT } from "../../src/tools/search-documents.ts";
import { callTool, signInMcp, textOf } from "../mcp/client.ts";
import { testEmbedder } from "../memory-documents.ts";
import { linkPhone, overrideCustomer, testEnv, twoCompanies, until, whatsapp, type TenantWorld } from "../tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});

const POLICY = "# Returns\n\n- Opened strips are never taken back by the distributor.\n- Expired packs are taken back for ninety days.\n";

async function add(w: TenantWorld, owner: { cookie: string }, company: string, title: string, text: string) {
  const id = await documentIdOf(company, title, text.trim());
  await using run = await introspectWorkflowInstance(testEnv.DOCUMENT_INGEST, id);
  const answer = await w.call("/api/v1/documents", { cookie: owner.cookie, body: { title, text } });
  if (answer.status === 202) await run.waitForStatus("complete");
  return { answer, id };
}
const ask = async (w: TenantWorld, token: string, question: string) => (await callTool(w, token, "search_documents", { question, inEnglish: question })).result;

describe("step 32 cutting a document", () => {
  it("keeps each line's own number and the headings above it, and leaves out what comes before the text", () => {
    expect(passagesOf("---\ntitle: x\n---\n# A\n\n## B\n- **First** rule here now [^S1]\n\n# C\nSecond rule here now\n- ok\n")).toEqual([
      { line: 7, heading: "A > B", text: "First rule here now" }, { line: 10, heading: "C", text: "Second rule here now" },
    ]);
  });

  it("only takes rules that are approved, never a draft, a source note or a worked example", async () => {
    const draft = { ...ADMITTED_RULES_BUNDLE.documents[1], status: "draft" };
    const unsigned = { ...ADMITTED_RULES_BUNDLE.documents[2], approval: null };
    const rules = knowledgePassages(await loadAdmittedRules({ ...ADMITTED_RULES_BUNDLE, documents: [ADMITTED_RULES_BUNDLE.documents[0], draft, unsigned] }));
    expect(new Set(rules.map((r) => r.document))).toEqual(new Set(["rules/01-expired-medicines-removed-from-saleable-stock.md"]));
    expect(rules.map((r) => r.text).join("\n")).not.toMatch(/draft: verify|31 August/);
    expect(rules.every((r) => /^[0-9a-f]{12}$/.test(r.version))).toBe(true);
  });
});

describe("step 32 being sure", () => {
  const hit = (score: number, over: Partial<Hit> = {}): Hit => ({ source: "shop", document: "d", version: null, line: 1, heading: "", text: "t", score, named: false, ...over });
  it("shows nothing below the cut-off, and at most three lines above it", () => {
    expect(sureOf([hit(0.5599), hit(0.2)])).toEqual([]);
    expect(sureOf([hit(0.56), hit(0.9, { line: 2 }), hit(0.8, { line: 3 }), hit(0.7, { line: 4 })]).map((h) => h.line)).toEqual([2, 3, 4]);
    expect(answerOf([])).toEqual({ summary: SILENT, data: { documentsAnswer: false, quotes: [] } });
  });
  it("finds a batch number that has no meaning, but not on the number alone", () => {
    expect(codesIn("Is batch DEMO-S02 recalled, or 500 or AB77?")).toEqual(["DEMO-S02", "AB77"]);
    expect(sureOf([hit(0.45, { named: true })])).toHaveLength(1);
    expect(sureOf([hit(0.3, { named: true })])).toEqual([]);
  });
  it("never chooses between the shop's words and our rules", () => {
    const { summary, data } = answerOf(sureOf([hit(0.7), hit(0.6, { source: "rule", version: "abc" })]));
    expect(data.quotes.map((q) => q.from)).toEqual(["shop document", "approved rule"]);
    expect(summary).toContain("Do not choose");
  });
});

describe("step 32 a shop's documents", () => {
  it("are added by the owner, read in the background, and quoted with their line, in the connector and on WhatsApp", async () => {
    const w = await twoCompanies();
    const { answer } = await add(w, w.ownerA, w.a, "Return policy", POLICY);
    expect(answer.status).toBe(202);
    expect((await w.call("/api/v1/documents", { cookie: w.ownerA.cookie })).json.documents).toMatchObject([{ title: "Return policy", status: "ready" }]);

    const { token } = await signInMcp(w, w.ownerA);
    const found = await ask(w, token, "Are opened strips taken back by the distributor?");
    expect(found.structuredContent).toEqual({ documentsAnswer: true, quotes: [
      { from: "shop document", document: "Return policy", version: null, line: 3, section: "Returns", quote: "Opened strips are never taken back by the distributor." }] });
    const silent = await ask(w, token, "What is the weather tomorrow?");
    expect(silent.content[0].text).toBe(SILENT);
    expect(silent.structuredContent.quotes).toEqual([]);

    await linkPhone(w, w.ownerA, "demo-phone-a");
    const say = async (text: string) => {
      const before = w.sent.length;
      await whatsapp(w, { from: "demo-phone-a", text });
      return (await until(() => w.sent[before])).text;
    };
    expect(await say("What is the rule, are opened strips taken back by the distributor?")).toContain("Return policy, line 3");
    expect(await say("Which policy covers umbrellas and rain tomorrow?")).toContain("The documents don't say");
    const embeds = w.usage.rows.filter((r) => r.work === "embed");
    expect(new Set(embeds.map((r) => `${r.companyId} ${r.worker} ${r.model}`))).toEqual(new Set([`${w.a} document-index @cf/baai/bge-m3`]));
  }, 20_000);

  it("never reach another shop, even when its line is the closest there is", async () => {
    const w = await twoCompanies();
    await add(w, w.ownerB, w.b, "Bravo terms", "# Returns\n\n- The van collects returns every Tuesday morning.\n");
    await add(w, w.ownerA, w.a, "Return policy", POLICY);
    const exact = "The van collects returns every Tuesday morning.";
    const { token: a } = await signInMcp(w, w.ownerA);
    const { token: b } = await signInMcp(w, w.ownerB);
    expect((await ask(w, a, exact)).structuredContent).toEqual({ documentsAnswer: false, quotes: [] });
    expect((await ask(w, b, exact)).structuredContent.quotes[0]).toMatchObject({ document: "Bravo terms", line: 3 });
    const [{ documentId }] = (await w.call("/api/v1/documents", { cookie: w.ownerB.cookie })).json.documents;
    expect((await w.call("/api/v1/documents/remove", { cookie: w.ownerA.cookie, body: { documentId } })).status).toBe(404);
    expect((await w.call("/api/v1/documents", { cookie: w.ownerA.cookie, body: { title: "x y", text: POLICY, companyId: w.b } })).status).toBe(400);
  }, 20_000);

  it("are read once however often they are sent, and a new version replaces the old one", async () => {
    const w = await twoCompanies();
    const { id } = await add(w, w.ownerA, w.a, "Return policy", POLICY);
    const again = await w.call("/api/v1/documents", { cookie: w.ownerA.cookie, body: { title: "Return policy", text: POLICY } });
    expect(again.json).toEqual({ documentId: id, status: "already there" });
    expect(w.documents.rows[0].passages).toHaveLength(2);
    await add(w, w.ownerA, w.a, "Return policy", POLICY.replace("ninety", "thirty"));
    expect(w.documents.rows.filter((r) => r.companyId === w.a)).toHaveLength(1);
    const { token } = await signInMcp(w, w.ownerA);
    expect(textOf(await callTool(w, token, "search_documents", { question: "Expired packs are taken back for how many days?", inEnglish: "Expired packs are taken back for how many days?" }))).toContain("thirty days");
  }, 20_000);

  it("can be sent again after a failure, and then they are read", async () => {
    const w = await twoCompanies();
    vi.spyOn(console, "error").mockImplementation(() => {});
    w.documents.savePassages = async () => { throw new Error("made-up outage"); };
    const id = await documentIdOf(w.a, "Return policy", POLICY.trim());
    {
      await using run = await introspectWorkflowInstance(testEnv.DOCUMENT_INGEST, id);
      await run.modify(async (m) => m.disableRetryDelays());
      await w.call("/api/v1/documents", { cookie: w.ownerA.cookie, body: { title: "Return policy", text: POLICY } });
      await run.waitForStatus("complete");
      expect(await run.getOutput()).toMatchObject({ status: "failed" });
      const list = async () => (await w.call("/api/v1/documents", { cookie: w.ownerA.cookie })).json.documents;
      expect(await list()).toMatchObject([{ status: "failed" }]);
      Reflect.deleteProperty(w.documents, "savePassages");
      expect((await w.call("/api/v1/documents", { cookie: w.ownerA.cookie, body: { title: "Return policy", text: POLICY } })).json.status).toBe("reading");
      await until(async () => (await list())[0].status === "ready");
    }
  }, 20_000);

  it("can be changed by the owner only, and asked by everyone in the shop", async () => {
    const w = await twoCompanies();
    await add(w, w.ownerA, w.a, "Return policy", POLICY);
    for (const role of ["reviewer", "viewer"] as const) {
      const person = await w.join(w.ownerA, `made-up-${role}`, role);
      expect((await w.call("/api/v1/documents", { cookie: person.cookie })).status).toBe(403);
      expect((await w.call("/api/v1/documents", { cookie: person.cookie, body: { title: "Mine", text: POLICY } })).status).toBe(403);
      const { token } = await signInMcp(w, person);
      expect((await ask(w, token, "Are opened strips taken back by the distributor?")).structuredContent.documentsAnswer).toBe(true);
    }
  }, 20_000);

  it("lose numbers and emails before the model or the search ever sees them, in a document and in a question", async () => {
    const w = await twoCompanies();
    const planted = [`0345-${"3".repeat(7)}`, "canary.person@example.com", `PK36DEMO${"4".repeat(16)}`];
    const seen: string[] = [];
    w.core.embed = async (texts) => (seen.push(...texts), testEmbedder(texts));
    await add(w, w.ownerA, w.a, "Return policy", `${POLICY}- Call the claims desk on ${planted.join(" or ")} within two days.\n`);
    const { token } = await signInMcp(w, w.ownerA);
    const answer = await ask(w, token, `Who do I call at the claims desk, ${planted[0]}?`);
    expect(seen.join("\n")).toContain("[phone removed]");
    const kept = JSON.stringify([seen, answer, w.documents.rows.map((r) => r.passages)]);
    for (const value of planted) expect(kept).not.toContain(value);
  }, 20_000);

  it("are not read while the worker is paused, and the search says so", async () => {
    const w = await twoCompanies();
    w.workers.set("document-index", "suspended");
    const { answer } = await add(w, w.ownerA, w.a, "Return policy", POLICY);
    expect(answer.status).toBe(409);
    const { token } = await signInMcp(w, w.ownerA);
    const paused = await ask(w, token, "Are opened strips taken back?");
    expect([paused.isError, paused.content[0].text]).toEqual([true, expect.stringContaining("paused")]);
  });
});
