/**
 * What goes to a model with one message: our instructions, this person's own chat, and the message itself,
 * cut to a budget and without personal details. A shop's stock is only reached through a tool.
 */

/**
 * Pakistani mobile numbers, CNIC numbers with their dashes, and email addresses. 13 digits without dashes are left alone:
 * they can be a barcode or a time. Code can't recognise a name or a photo's contents.
 */
const PERSONAL: ReadonlyArray<[RegExp, string]> = [
  [/(?<![\w-])[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "[email removed]"],
  [/(?<![\w-])\d{5}-\d{7}-\d(?![\w-])/g, "[CNIC removed]"],
  [/(?<![\w-])(?:\+?92|0092|0)[\s-]?3\d{2}[\s-]?\d{3}[\s-]?\d{4}(?![\w-])/g, "[phone removed]"],
];

export function withoutPersonal(text: string): string {
  return PERSONAL.reduce((left, [pattern, mark]) => left.replace(pattern, mark), text);
}

const CUT = " [the rest was too long and was left out]";

export function planMessage(text: string, maxChars: number): string {
  const clean = withoutPersonal(text);
  return clean.length <= maxChars ? clean : clean.slice(0, maxChars) + CUT;
}
