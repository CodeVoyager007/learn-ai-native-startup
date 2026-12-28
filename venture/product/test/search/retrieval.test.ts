/**
 * Step 32: the founder's questions, with the real model's numbers recorded in evals/search. It fails the build when the
 * search finds less, or answers something the documents don't say. scripts/record-embeddings.mjs records them again.
 */
import { describe, expect, it } from "vitest";
import questionLines from "../../evals/retrieval.jsonl?raw";
import freshLines from "../../evals/retrieval-fresh.jsonl?raw";
import unseenLines from "../../evals/retrieval-unseen.jsonl?raw";
import recorded from "../../evals/search/embeddings-bge-m3.json";
import alphaPolicy from "../../evals/search/alpha/distributor-return-policy.md?raw";
import alphaRules from "../../evals/search/alpha/shop-rules.md?raw";
import bravoTerms from "../../evals/search/bravo/distributor-terms.md?raw";
import bravoRules from "../../evals/search/bravo/shop-rules.md?raw";
import trickyLines from "../../evals/retrieval-tricky.jsonl?raw";
import { sha256Hex } from "../../src/dsor/canonical.ts";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { knowledgePassages } from "../../src/search/knowledge.ts";
import { embeddable, passagesOf } from "../../src/search/passages.ts";
import { searchDocuments } from "../../src/search/search.ts";
import { DIMENSIONS, type Embedder } from "../../src/search/vectors.ts";
import { MemoryDocuments } from "../memory-documents.ts";

type Question = { id: number | string; question: string; /** The shop's AI wrote it. Missing when that AI would not search at all. */ inEnglish?: string; expect: Array<{ document: string; has: string }> };
const read = (lines: string) => lines.trim().split("\n").map((line) => JSON.parse(line) as Question);
const QUESTIONS = read(questionLines);
const asked = ({ question, inEnglish }: Question) => ({ question, inEnglish: inEnglish ?? question });
const vectors = recorded.vectors as Record<string, string>;

const embed: Embedder = (texts) => Promise.all(texts.map(async (text) => {
  const saved = vectors[(await sha256Hex(text)).slice(-16)];
  if (saved === undefined) throw new Error("this text was not recorded: run scripts/record-embeddings.mjs");
  return [...new Int8Array(Uint8Array.from(atob(saved), (c) => c.charCodeAt(0)).buffer)];
}));

async function store() {
  const documents = new MemoryDocuments();
  for (const [company, title, content] of [["alpha", "distributor-return-policy.md", alphaPolicy], ["alpha", "shop-rules.md", alphaRules], ["bravo", "distributor-terms.md", bravoTerms], ["bravo", "shop-rules.md", bravoRules]]) {
    await documents.add(company, { documentId: `${company}-${title}`, title, content, addedBy: "made-up" });
    const passages = passagesOf(content);
    const numbers = await embed(passages.map((p) => embeddable(title, p)));
    await documents.savePassages(company, `${company}-${title}`, passages.map((p, i) => ({ ...p, vector: numbers[i] })));
    await documents.finish(company, `${company}-${title}`, "ready");
  }
  const rules = knowledgePassages(await loadAdmittedRules(ADMITTED_RULES_BUNDLE));
  const numbers = await embed(rules.map((r) => r.embed));
  documents.knowledge = rules.map((r, i) => ({ ...r, vector: numbers[i] }));
  return documents;
}

describe("step 32 the question set", () => {
  it("is long enough, with questions that have no answer", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(20);
    expect(QUESTIONS.filter((q) => q.expect.length === 0).length).toBeGreaterThanOrEqual(5);
    expect(Object.values(vectors)[0]).toHaveLength(Math.ceil(DIMENSIONS / 3) * 4);
  });

  it("answers nothing that the documents don't say, and finds the right line for the rest or says it is not sure", async () => {
    const documents = await store();
    const measure = (questions: Question[]) => Promise.all(questions.map(async (q) => {
      // Counted on the lines that were really found, so the numbers mean the same as before neighbours were shown.
      const found = (await searchDocuments({ documents, embed }, "alpha", asked(q))).found.filter((f) => f.match === "found");
      const right = q.expect.some((e) => found.some((f) => f.document === e.document && f.text.includes(e.has)));
      return { id: q.id, none: q.expect.length === 0, found: found.length, right };
    }));
    const lists = (results: Awaited<ReturnType<typeof measure>>) => {
      const ids = (keep: (r: (typeof results)[number]) => boolean) => results.filter(keep).map((r) => r.id);
      return {
        answeredWithoutAnswer: ids((r) => r.none && r.found > 0), onlyWrongLines: ids((r) => !r.none && r.found > 0 && !r.right),
        notSure: ids((r) => !r.none && r.found === 0), found: ids((r) => r.right).length,
      };
    };
    // The founder's choice: refuse rather than guess. So the first two lists may never grow.
    expect(lists(await measure(QUESTIONS))).toEqual({ answeredWithoutAnswer: [], onlyWrongLines: [], notSure: [6, 9, 10, 20], found: 12 });
    // Two sets that nothing was tuned on. What is wrong here is wrong in the app too, and is written in docs/search.md.
    expect(lists(await measure(read(freshLines)))).toEqual({ answeredWithoutAnswer: [], onlyWrongLines: ["f15"], notSure: ["f12", "f16"], found: 9 });
    expect(lists(await measure(read(unseenLines)))).toEqual({ answeredWithoutAnswer: [], onlyWrongLines: [], notSure: ["u3"], found: 7 });
  });

  it("shows the condition beside a half-true answer, and names a section when it is not sure", async () => {
    const documents = await store();
    for (const q of trickyLines.trim().split("\n").map((line) => JSON.parse(line) as Question & { closest?: string; alsoShown?: string; mightHelp?: string; firstLine?: string; sale?: string })) {
      const { found, mightHelp, sale } = await searchDocuments({ documents, embed }, "alpha", asked(q));
      if (q.firstLine !== undefined) {
        expect([sale, found[0].source, found[0].text], String(q.id)).toEqual([q.sale, "shop", expect.stringContaining(q.firstLine)]);
        expect(found.findIndex((f) => /sell any drug after its expiry date/.test(f.text)), String(q.id)).toBe(1);
        continue;
      }
      if (q.mightHelp !== undefined) {
        expect([found, mightHelp?.section], String(q.id)).toEqual([[], q.mightHelp]);
        continue;
      }
      expect(found[0], String(q.id)).toMatchObject({ match: "found", text: expect.stringContaining(q.closest!) });
      expect(found, String(q.id)).toContainEqual(expect.objectContaining({ text: expect.stringContaining(q.alsoShown!), document: found[0].document, heading: found[0].heading }));
    }
  });

  it("gives the other shop its own answers to the same questions", async () => {
    const documents = await store();
    const ask = (company: string, id: number) => searchDocuments({ documents, embed }, company, asked(QUESTIONS.find((q) => q.id === id)!));
    expect((await ask("bravo", 2)).found[0].text).toContain("within 15 days");
    expect((await ask("alpha", 2)).found[0].text).toContain("up to 90 days");
    for (const company of ["alpha", "bravo"]) {
      const other = company === "alpha" ? /15 days|every Tuesday|Any member of staff|below Rs 2,000/ : /up to 90 days|sealed packs|owner decides/;
      for (const { id } of QUESTIONS) expect(JSON.stringify(await ask(company, id as number)), `${company} ${id}`).not.toMatch(other);
    }
  });
});
