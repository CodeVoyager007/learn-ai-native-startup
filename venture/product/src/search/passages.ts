/**
 * Cuts a document into passages: one line or paragraph each, so a passage can be cited by its line. The headings
 * above it are kept beside it, because "accepted up to 90 days" means little without "What we take back".
 */
export type Passage = { line: number; heading: string; text: string };

/** Longer passages are cut, so one line of a badly made file can't fill a whole answer. */
export const MAX_PASSAGE = 800;
const MIN_PASSAGE = 12;

export function passagesOf(content: string): Passage[] {
  const lines = content.replaceAll("\r\n", "\n").split("\n");
  const passages: Passage[] = [];
  const headings: string[] = [];
  let from = 0;
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    if (end > 0) from = end + 1;
  }
  for (let i = from; i < lines.length; i += 1) {
    const heading = /^(#{1,4})\s+(.+)$/.exec(lines[i]);
    if (heading !== null) {
      headings.length = heading[1].length - 1;
      headings[heading[1].length - 1] = heading[2].trim();
      continue;
    }
    const text = lines[i].replace(/^\s*(?:[-*]|\d+[.)])\s+/, "").replace(/\*\*|\s*\[\^\w+\]/g, "").trim();
    if (text.length >= MIN_PASSAGE) passages.push({ line: i + 1, heading: headings.filter(Boolean).join(" > "), text: text.slice(0, MAX_PASSAGE) });
  }
  return passages;
}

/** Words that mean the same in a medical shop. A line that uses one is numbered with the others beside it. They are never shown. */
const TRADE_WORDS: ReadonlyArray<[RegExp, string]> = [
  [/\bliquids?\b/i, "syrup, suspension, drops"],
  [/\b\d+ days left/i, "near expiry, short expiry"],
  [/\bcredited at (?!100)\d+ percent/i, "discount, deduction"],
  [/\binvoice\b/i, "bill"],
  [/\bsealed\b/i, "unopened"],
  [/\bcarton\b/i, "box"],
  [/\bfridge\b/i, "cold chain, refrigerated"],
];

/** What is turned into numbers: the passage with its place, so its meaning is clear on its own. */
export function embeddable(title: string, { heading, text }: Pick<Passage, "heading" | "text">): string {
  const also = TRADE_WORDS.filter(([used]) => used.test(text)).map(([, words]) => words);
  return [title, heading, text, also.length > 0 ? `(${also.join("; ")})` : ""].filter(Boolean).join("\n");
}
