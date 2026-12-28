/**
 * Which of a shop's documents are searched today (the founder's decision, 28 December 2026). A document enters the search
 * on the day it starts, and only then does the one that it replaces leave. Nothing is deleted: the old one is kept.
 */
import { karachiDate } from "../expiry-run/schedule.ts";
import type { DocumentInfo } from "./documents.ts";

export type DocumentPlace = "in search" | "being read" | "could not be read" | "starts later" | "replaced";

/** The start date the owner gave. Without one, the day it was added stands in for it. */
export const startOf = ({ appliesFrom, addedAt }: Pick<DocumentInfo, "appliesFrom" | "addedAt">) => appliesFrom ?? karachiDate(addedAt);

/** One without a start date applies from the moment it can be read. */
const hasStarted = ({ appliesFrom }: DocumentInfo, today: string) => appliesFrom === null || appliesFrom <= today;

const addedLater = (x: DocumentInfo, y: DocumentInfo) => x.addedAt - y.addedAt || x.documentId.localeCompare(y.documentId);

/** Everything a document replaces, also through one in between. */
function replacedBy(document: DocumentInfo, all: ReadonlyMap<string, DocumentInfo>): Set<string> {
  const gone = new Set<string>();
  for (let next = document.replaces; next !== null && !gone.has(next); next = all.get(next)?.replaces ?? null) gone.add(next);
  return gone;
}

export function placesOf(documents: readonly DocumentInfo[], today: string): Map<string, DocumentPlace> {
  const all = new Map(documents.map((d) => [d.documentId, d]));
  const started = documents.filter((d) => d.status === "ready" && hasStarted(d, today));
  const out = new Set<string>();
  for (const newer of started) {
    const gone = replacedBy(newer, all);
    for (const old of documents) {
      if (old.documentId === newer.documentId) continue;
      // The same name again is a new version, even when the owner forgot to say so.
      const sameName = old.title === newer.title && (startOf(newer).localeCompare(startOf(old)) || addedLater(newer, old)) > 0;
      if (sameName || (gone.has(old.documentId) && addedLater(newer, old) > 0)) out.add(old.documentId);
    }
  }
  return new Map(documents.map((d) => [d.documentId,
    d.status === "waiting" ? "being read" : d.status === "failed" ? "could not be read"
      : out.has(d.documentId) ? "replaced" : !hasStarted(d, today) ? "starts later" : "in search"]));
}

export const inSearch = (documents: readonly DocumentInfo[], now: number): string[] =>
  [...placesOf(documents, karachiDate(now))].filter(([, place]) => place === "in search").map(([id]) => id);
