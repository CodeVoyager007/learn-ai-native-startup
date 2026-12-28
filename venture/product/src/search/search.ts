/**
 * Answers from documents, or says that they don't say. Below the cut-off nothing is shown, because a wrong rule about
 * returns costs a shop money (the founder's decision, 28 December 2026). It quotes and never writes an answer itself.
 */
import { planMessage } from "../platform/context.ts";
import type { DocumentStore, Hit } from "./documents.ts";
import type { Embedder } from "./vectors.ts";

/** Raised from 0.54 on 28 December 2026, because fresh questions without an answer came as close as 0.553 (docs/search.md). */
export const CUT_OFF = 0.56;
/** A passage that names the same code as the question may be a little less close. */
const CUT_OFF_NAMED = 0.4;
const SHOWN = 3;
export const MAX_QUESTION = 500;

export type Found = Pick<Hit, "source" | "document" | "version" | "line" | "heading" | "text">;

/** Batch numbers and the like, which mean nothing to a search by meaning: letters and digits in one word. */
export const codesIn = (question: string): string[] =>
  (question.match(/(?<![\w-])(?=[\w-]*[A-Za-z])(?=[\w-]*\d)[\w-]{3,40}(?![\w-])/g) ?? []).slice(0, 5);

export const sureOf = (hits: readonly Hit[]): Found[] =>
  hits.filter(({ score, named }) => score >= (named ? CUT_OFF_NAMED : CUT_OFF))
    .sort((x, y) => Number(y.named) - Number(x.named) || y.score - x.score)
    .slice(0, SHOWN)
    .map(({ source, document, version, line, heading, text }) => ({ source, document, version, line, heading, text }));

/** inEnglish is the asking AI's own translation. The search is far better in English than in Roman Urdu. */
export type Question = { question: string; inEnglish: string };

export async function searchDocuments(deps: { documents: DocumentStore; embed: Embedder }, companyId: string, { question, inEnglish }: Question): Promise<Found[]> {
  const [vector] = await deps.embed([planMessage(inEnglish, MAX_QUESTION)]);
  return sureOf(await deps.documents.nearest(companyId, vector, codesIn(planMessage(question, MAX_QUESTION)), 8));
}
