/**
 * Answers from documents, or says that it is not sure they do. Below the cut-off nothing is shown, because a wrong rule about
 * returns costs a shop money (the founder's decision, 28 December 2026). It quotes and never writes an answer itself.
 */
import { planMessage } from "../platform/context.ts";
import type { DocumentStore, Hit, Line } from "./documents.ts";
import { asksAboutSale, inSaleOrder, LAW, type SaleRule } from "./sale.ts";
import type { Embedder } from "./vectors.ts";

/** The founder's decision, 28 December 2026: at 0.56 one question that no document answers still got a line, 0.575 close (docs/search.md). */
export const CUT_OFF = 0.58;
/** Close, but not sure. The section is named and never quoted (the founder's decision, 28 December 2026). */
const CLOSE = 0.5;
/** A passage that names the same code as the question may be a little less close. */
const CUT_OFF_NAMED = 0.4;
const SHOWN = 3;
/** For each line found, this many of its neighbours at most, the nearest first. */
const NEIGHBOURS = 5;
export const MAX_QUESTION = 500;

/** "same section" was not close to the question. It is shown because a condition often stands beside a rule. */
export type Found = Line & { match: "found" | "same section" | "the law" };

/** Batch numbers and the like, which mean nothing to a search by meaning: letters and digits in one word. */
export const codesIn = (question: string): string[] =>
  (question.match(/(?<![\w-])(?=[\w-]*[A-Za-z])(?=[\w-]*\d)[\w-]{3,40}(?![\w-])/g) ?? []).slice(0, 5);

export const sureOf = (hits: readonly Hit[]): Found[] =>
  hits.filter(({ score, named }) => score >= (named ? CUT_OFF_NAMED : CUT_OFF))
    .sort((x, y) => Number(y.named) - Number(x.named) || y.score - x.score)
    .slice(0, SHOWN)
    .map(({ score: _score, named: _named, ...line }) => ({ ...line, match: "found" as const }));

const sameSection = (x: Line, y: Line) => x.source === y.source && x.document === y.document && x.heading === y.heading;

/**
 * Puts the nearby lines of the same section beside each line found, in the document's own order. "Credited at 100
 * percent" alone is a half-true yes when the next line says 80 percent (the founder's decision, 28 December 2026).
 */
export function withNeighbours(found: readonly Found[], section: readonly Line[]): Found[] {
  const beside = found.flatMap((hit) =>
    section.filter((line) => sameSection(line, hit) && line.line !== hit.line)
      .sort((x, y) => Math.abs(x.line - hit.line) - Math.abs(y.line - hit.line))
      .slice(0, NEIGHBOURS));
  const more = beside.filter((line, i) =>
    !found.some((hit) => sameSection(hit, line) && hit.line === line.line) && beside.findIndex((other) => sameSection(other, line) && other.line === line.line) === i);
  return [...found, ...more.sort((x, y) => x.document.localeCompare(y.document) || x.line - y.line).map((line) => ({ ...line, match: "same section" as const }))];
}

export type Section = Pick<Hit, "source" | "document"> & { section: string };
/** The found lines, or else the one section that came close. */
export type Answer = { found: Found[]; mightHelp: Section | null; /** Set when the question is about selling and expiry. */ sale: SaleRule | null };

export function closeSection(hits: readonly Hit[]): Section | null {
  const [best] = hits.filter(({ score }) => score >= CLOSE).sort((x, y) => y.score - x.score);
  if (best === undefined) return null;
  // Every rule's section is called "The rule", which helps nobody, so a rule goes by its own name.
  const section = best.source === "rule" ? best.document.replace(/^.*\/\d*-?|\.md$/g, "").replaceAll("-", " ") : best.heading.split(" > ").at(-1) ?? "";
  return { source: best.source, document: best.document, section };
}

/** inEnglish is the asking AI's own translation. The search is far better in English than in Roman Urdu. */
export type Question = { question: string; inEnglish: string };

export async function searchDocuments(deps: { documents: DocumentStore; embed: Embedder }, companyId: string, { question, inEnglish }: Question): Promise<Answer> {
  const [vector] = await deps.embed([planMessage(inEnglish, MAX_QUESTION)]);
  const hits = await deps.documents.nearest(companyId, vector, codesIn(planMessage(question, MAX_QUESTION)), 8);
  const sure = sureOf(hits);
  const found = sure.length === 0 ? sure : withNeighbours(sure, await deps.documents.sections(companyId, sure));
  if (asksAboutSale(inEnglish)) {
    const law = await deps.documents.sections(companyId, [LAW]);
    return { ...inSaleOrder(found, law.map((line) => ({ ...line, match: "the law" as const }))), mightHelp: null };
  }
  return { found, mightHelp: found.length === 0 ? closeSection(hits) : null, sale: null };
}
