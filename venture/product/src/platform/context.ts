/**
 * What goes to a model with one message: our instructions, this person's own chat, and the message itself,
 * cut to a budget and without personal details. A shop's stock is only reached through a tool.
 */

/**
 * Pakistani phone and bank account numbers, CNIC numbers with their dashes, and email addresses. 13 digits without dashes are left alone:
 * they can be a barcode or a time. Code can't recognise a name or a photo's contents.
 */
const PERSONAL = [
  { label: "email", pattern: /(?<![\w-])[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g },
  { label: "bank account", pattern: /(?<![\w-])PK\d{2}[\s-]?[A-Z]{4}(?:[\s-]?\d{4}){4}(?![\w-])/gi },
  { label: "CNIC", pattern: /(?<![\w-])\d{5}-\d{7}-\d(?![\w-])/g },
  { label: "phone", pattern: /(?<![\w-])(?:\+?92|0092|0)[\s-]?3\d{2}[\s-]?\d{3}[\s-]?\d{4}(?![\w-])/g },
  // A landline with its area code, such as Karachi's 021. Codes that start with 3 are mobiles. The dash or space is needed, or a batch number would match.
  { label: "phone", pattern: /(?<![\w-])0(?:21|42|51|[24-9]\d{2})[\s-]\d{7,8}(?![\w-])/g },
] as const;

export function withoutPersonal(text: string): string {
  return PERSONAL.reduce((left, { label, pattern }) => left.replace(pattern, `[${label} removed]`), text);
}

/** The same rules as places in the text, so they can be measured beside any other filter (evals/privacy). */
export const findPersonal = (text: string) =>
  PERSONAL.flatMap(({ label, pattern }) => [...text.matchAll(pattern)].map((found) => ({ label, start: found.index, end: found.index + found[0].length })));

const CUT = " [the rest was too long and was left out]";

export function planMessage(text: string, maxChars: number): string {
  const clean = withoutPersonal(text);
  return clean.length <= maxChars ? clean : clean.slice(0, maxChars) + CUT;
}
