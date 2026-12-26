/** Accept or flag one line of a waiting bill: by name in the chat, or by a click on the screen. Neither approves anything. */
import { z } from "zod";
import { Refused } from "../customer/conversations.ts";
import { MARKS, saveMark } from "../review/bill-review.ts";
import type { ReviewLine } from "../review/lines.ts";
import { clip, Counts, MarkName, oneLine } from "./review-waiting-bill.ts";
import { asRecords, sharedTool, type ToolAnswer } from "./shared.ts";

const ItemId = z.string().regex(/^[\w-]{1,200}$/).describe("The bill's item ID, as the person or an earlier answer gave it.");
const LineNo = z.int().min(0).max(10_000);
const MarkInput = z.enum(Object.keys(MARKS) as [keyof typeof MARKS]).describe("accept: matches the paper bill. flag: needs a correction on the signed page. clear: undo.");
const output = z.object({ itemId: z.string(), lineNo: z.int(), medicine: z.string().nullable(), mark: MarkName.nullable(), marks: z.record(z.string(), MarkName), counts: Counts });

const saved = (data: Awaited<ReturnType<typeof saveMark>>): ToolAnswer => ({
  ok: true,
  summary:
    `Line ${data.lineNo} is now ${data.mark ?? "not checked"}. ${data.counts.unchecked} lines are not checked yet and ${data.counts.flagged} are flagged. ` +
    "Tell the person which medicine it was. Nothing is approved. Corrections and approval happen on the signed page from get_approval_link.",
  data: { ...data, medicine: clip(data.medicine) },
});

const same = (a: string | null, b: string) => a?.replace(/\s+/g, " ").trim().toLowerCase() === b.replace(/\s+/g, " ").toLowerCase();

/** "DEMO Antacid (made-up)" becomes demo, antacid, made, up. Whole words, so 250mg never matches 500mg. */
const wordsOf = (text: string | null) => text?.toLowerCase().match(/[\p{L}\p{M}\p{N}.]+/gu)?.map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w !== "") ?? [];
const partOf = (name: string | null, said: string[]) => said.length > 0 && said.every((w) => wordsOf(name).includes(w));
/** The same word, or a likely misspelling: the first four letters agree. */
const near = (a: string, b: string) => a === b || (a.length >= 5 && b.length >= 5 && a.slice(0, 4) === b.slice(0, 4));

const MAX_NAMED = 10;
/** Bill text, so it goes out marked as data. */
const named = (lines: ReviewLine[]) =>
  asRecords(lines.slice(0, MAX_NAMED).map((l) => `Line ${l.lineNo}: ${oneLine(clip(l.medicine))} | batch ${oneLine(clip(l.batch))}`).join("\n"));

/** The lines whose names share the most words with what the person said, or none. */
function closest(lines: ReviewLine[], said: string[]): ReviewLine[] {
  const scored = lines.map((line) => ({ line, score: said.filter((w) => wordsOf(line.medicine).some((have) => near(w, have))).length }));
  const best = Math.max(0, ...scored.map((s) => s.score));
  return best === 0 ? [] : scored.filter((s) => s.score === best).map((s) => s.line);
}

/** Exactly one line, or a question back. It never picks for the person: the full name wins, then one clear part of a name. */
function byName(lines: ReviewLine[], { medicine, batch, lineNo }: { medicine?: string; batch?: string; lineNo?: number }): number {
  if (medicine === undefined && batch === undefined && lineNo === undefined) throw new Refused(400, "Say which line: its medicine name, its batch or its line number.");
  const inOrder = [...lines].sort((a, b) => a.lineNo - b.lineNo);
  const rest = inOrder.filter((l) => (batch === undefined || same(l.batch, batch)) && (lineNo === undefined || l.lineNo === lineNo));
  const said = wordsOf(medicine ?? null);
  const exact = rest.filter((l) => medicine === undefined || same(l.medicine, medicine));
  const found = exact.length > 0 ? exact : rest.filter((l) => partOf(l.medicine, said));
  if (found.length === 0) {
    const close = closest(inOrder, said);
    throw new Refused(404, "No line on this bill clearly matches that, so nothing was marked. " + (close.length === 0
      ? "Use list_bill_lines to see the names."
      : `The closest are below. Ask the person which one they mean.\n${named(close)}`));
  }
  if (found.length > 1) {
    throw new Refused(409, `That fits lines ${found.slice(0, 20).map((l) => l.lineNo).join(" and ")}, so nothing was marked. Ask the person which one, then give its batch or line number too.\n${named(found)}`);
  }
  return found[0].lineNo;
}

export const markBillLineTool = sharedTool({
  name: "mark_bill_line",
  title: "Accept or flag a bill line",
  op: "mark_bill_line",
  description:
    "Saves the person's own check of one line of a waiting bill: accept, flag or clear. Use when the person names a line and says it is right or wrong, and the bill is known; the server finds the line by name. " +
    "Do not mark a line the person has not decided on. Not an approval: it changes no value and no stock. Corrections and approval happen on the signed page.",
  readOnly: false,
  input: z.strictObject({
    itemId: ItemId,
    medicine: z.string().trim().min(1).max(300).optional().describe("The medicine name, or a clear part of it, as the person said it."),
    batch: z.string().trim().min(1).max(100).optional().describe("The batch, when two lines share a name."),
    lineNo: LineNo.optional().describe("The line's number on the paper bill, when its name could not be read."),
    mark: MarkInput,
  }),
  output,
  run: async (call, { itemId, mark, ...which }) => saved(await saveMark(call, itemId, (lines) => byName(lines, which), mark)),
});

/** For the screen's buttons only. AI apps hide it from the model, but anyone signed in can still call it, so it is checked the same way. */
export const saveBillLineMarkTool = sharedTool({
  name: "save_bill_line_mark",
  title: "Save a click on the bill screen",
  op: "mark_bill_line",
  description: "Used by the bill screen's Accept and Flag buttons. Not for the assistant: use mark_bill_line instead.",
  readOnly: false,
  ui: { visibility: ["app"] },
  input: z.strictObject({ itemId: ItemId, lineNo: LineNo, mark: MarkInput }),
  output,
  run: async (call, { itemId, lineNo, mark }) => saved(await saveMark(call, itemId, () => lineNo, mark)),
});
