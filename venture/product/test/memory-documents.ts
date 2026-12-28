/** In-memory documents and a test embedder. The database's own search is checked on Neon with the same questions. */
import { inSearch } from "../src/search/in-force.ts";
import type { DocumentInfo, DocumentStore, Hit, Line, NewPassage } from "../src/search/documents.ts";
import type { KnowledgePassage } from "../src/search/knowledge.ts";
import { DIMENSIONS, similarity, type Embedder } from "../src/search/vectors.ts";

/** Texts that share words get nearly the same numbers. It needs no model, and it is the same on every computer. */
export const testEmbedder: Embedder = async (texts) => texts.map((text) => {
  const vector = new Array<number>(DIMENSIONS).fill(0);
  for (const word of text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
    let at = 7;
    for (const letter of word) at = (at * 31 + letter.codePointAt(0)!) % DIMENSIONS;
    vector[at] += 1;
  }
  vector[0] += 0.001;
  return vector;
});

type Saved = DocumentInfo & { companyId: string; content: string; passages: NewPassage[] };

export class MemoryDocuments implements DocumentStore {
  rows: Saved[] = [];
  #added = 0;
  knowledge: Array<KnowledgePassage & { vector: number[] }> = [];
  async add(companyId: string, { documentId, title, content, appliesFrom = null, replaces = null }: Parameters<DocumentStore["add"]>[1]) {
    const there = this.rows.find((r) => r.companyId === companyId && r.documentId === documentId);
    if (there?.status === "ready") return "same" as const;
    if (there !== undefined) {
      Object.assign(there, { status: "waiting", appliesFrom, replaces });
      return "new" as const;
    }
    this.rows.push({ companyId, documentId, title, content, status: "waiting", passages: [], addedAt: Date.now() + (this.#added += 1), appliesFrom, replaces });
    return "new" as const;
  }
  #current(companyId: string) {
    const mine = this.rows.filter((r) => r.companyId === companyId);
    const ids = inSearch(mine, Date.now());
    return mine.filter((r) => ids.includes(r.documentId));
  }
  async load(companyId: string, documentId: string) {
    return this.rows.find((r) => r.companyId === companyId && r.documentId === documentId) ?? null;
  }
  async savePassages(companyId: string, documentId: string, passages: readonly NewPassage[]) {
    const row = await this.load(companyId, documentId);
    if (row === null) return;
    row.passages = [...row.passages.filter((p) => !passages.some((q) => q.line === p.line)), ...passages];
  }
  async finish(companyId: string, documentId: string, status: "ready" | "failed") {
    const row = await this.load(companyId, documentId);
    if (row === null) return;
    row.status = status;
  }
  async list(companyId: string) {
    return this.rows.filter((r) => r.companyId === companyId).map(({ documentId, title, status, addedAt, appliesFrom, replaces }) => ({ documentId, title, status, addedAt, appliesFrom, replaces }));
  }
  async remove(companyId: string, documentId: string) {
    const before = this.rows.length;
    const gone = await this.load(companyId, documentId);
    for (const r of this.rows) if (r.companyId === companyId && r.replaces === documentId) r.replaces = gone?.replaces === r.documentId ? null : gone?.replaces ?? null;
    this.rows = this.rows.filter((r) => r.companyId !== companyId || r.documentId !== documentId);
    return this.rows.length < before;
  }
  async sections(companyId: string, places: Parameters<DocumentStore["sections"]>[1]): Promise<Line[]> {
    const mine = this.#current(companyId).flatMap((r) => r.passages.map((p) => (
      { source: "shop" as const, document: r.title, version: null, line: p.line, heading: p.heading, text: p.text, appliesFrom: r.appliesFrom, addedAt: r.addedAt })));
    const ours = this.knowledge.map((p) => ({ source: "rule" as const, document: p.document, version: p.version, line: p.line, heading: p.heading, text: p.text }));
    return [...mine, ...ours].filter((line) => places.some((p) => p.source === line.source && p.document === line.document && p.heading === line.heading));
  }
  async nearest(companyId: string, vector: readonly number[], codes: readonly string[], limit: number): Promise<Hit[]> {
    const named = (text: string) => codes.some((code) => text.toLowerCase().includes(code.toLowerCase()));
    const mine = this.#current(companyId).flatMap((r) => r.passages.map((p) => (
      { source: "shop" as const, document: r.title, version: null, line: p.line, heading: p.heading, text: p.text, score: similarity(vector, p.vector), named: named(p.text), appliesFrom: r.appliesFrom, addedAt: r.addedAt })));
    const ours = this.knowledge.map((p) => (
      { source: "rule" as const, document: p.document, version: p.version, line: p.line, heading: p.heading, text: p.text, score: similarity(vector, p.vector), named: named(p.text) }));
    const best = (hits: Hit[]) => hits.sort((x, y) => Number(y.named) - Number(x.named) || y.score - x.score).slice(0, limit);
    return [...best(mine), ...best(ours)];
  }
}
