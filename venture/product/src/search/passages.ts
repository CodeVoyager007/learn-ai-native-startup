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

/** What is turned into numbers: the passage with its place, so its meaning is clear on its own. */
export const embeddable = (title: string, { heading, text }: Pick<Passage, "heading" | "text">) => [title, heading, text].filter(Boolean).join("\n");
