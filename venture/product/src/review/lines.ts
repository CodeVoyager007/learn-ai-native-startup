/** What a reviewer sees of one bill line. Plain functions, shared by the server and both screens. */

export type Mark = "accepted" | "flagged";
export type Marks = Record<string, Mark>;

/** What the photo reader saved, as far as a screen needs it. */
export type ReadLine = {
  lineNo: number;
  medicine: string | null; batch: string | null; expiry: string | null; quantity: number | null; unitPricePkr: string | null;
  uncertain: boolean; uncertainFields: string[];
};

export const FIELDS = ["medicine", "batch", "expiry", "quantity", "unitPricePkr"] as const;
export type Field = (typeof FIELDS)[number];
export const FIELD_NAMES: Record<Field, string> = {
  medicine: "medicine", batch: "batch", expiry: "expiry", quantity: "quantity", unitPricePkr: "price of one",
};

export type ReviewLine = Pick<ReadLine, "lineNo" | Field> & { doubtful: Field[]; mark: Mark | null };
export type Counts = { doubtful: number; accepted: number; flagged: number; unchecked: number };

/** The values to check: those the reader was unsure of or could not read. If it only said "unsure", that is all of them. */
export function doubtfulFields(line: ReadLine): Field[] {
  const named = FIELDS.filter((f) => line.uncertainFields.includes(f) || line[f] === null);
  return named.length === 0 && line.uncertain ? [...FIELDS] : named;
}

/** Doubtful lines first, then the order on the paper bill. */
export function reviewLines(lines: readonly ReadLine[], marks: Marks): ReviewLine[] {
  return lines
    .map((line) => ({
      lineNo: line.lineNo, medicine: line.medicine, batch: line.batch, expiry: line.expiry, quantity: line.quantity, unitPricePkr: line.unitPricePkr,
      doubtful: doubtfulFields(line), mark: marks[line.lineNo] ?? null,
    }))
    .sort((a, b) => Number(b.doubtful.length > 0) - Number(a.doubtful.length > 0) || a.lineNo - b.lineNo);
}

export function countsOf(lines: readonly ReviewLine[]): Counts {
  const accepted = lines.filter((l) => l.mark === "accepted").length;
  const flagged = lines.filter((l) => l.mark === "flagged").length;
  return { doubtful: lines.filter((l) => l.doubtful.length > 0).length, accepted, flagged, unchecked: lines.length - accepted - flagged };
}
