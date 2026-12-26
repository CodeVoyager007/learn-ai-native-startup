/** One waiting bill, line by line. review_waiting_bill opens the screen; list_bill_lines gives the same lines as text and opens nothing. */
import { z } from "zod";
import { jobLine } from "../expiry-run/job-status.ts";
import { BILL_REVIEW_URI, linesWithMarks, RESULT_BUDGET_BYTES, waitingBill } from "../review/bill-review.ts";
import { countsOf, FIELD_NAMES, FIELDS, type ReviewLine } from "../review/lines.ts";
import { amountOf } from "./list-pending-approvals.ts";
import { resultOf, sharedTool, type ToolAnswer, type ToolCall } from "./shared.ts";

/** The photo reader can return any text, so one value may not fill the whole answer. The signed page shows it in full. */
export const clip = (text: string | null) => (text !== null && text.length > 120 ? `${text.slice(0, 119)}…` : text);
export const oneLine = (text: string | null) => text?.replace(/\s+/g, " ").trim() || "not read";

const asText = (l: ReviewLine) =>
  `${l.doubtful.length > 0 ? "DOUBTFUL, line" : "Line"} ${l.lineNo}: ${oneLine(l.medicine)} | batch ${oneLine(l.batch)} | expires ${oneLine(l.expiry)} | ` +
  `quantity ${l.quantity ?? "not read"} | price of one Rs ${oneLine(l.unitPricePkr)}` +
  `${l.doubtful.length > 0 ? ` | check the ${l.doubtful.map((f) => FIELD_NAMES[f]).join(", ")}` : ""} | ${l.mark ?? "not checked yet"}`;

export const Counts = z.object({ doubtful: z.int(), accepted: z.int(), flagged: z.int(), unchecked: z.int() });
export const MarkName = z.enum(["accepted", "flagged"]);

const input = z.strictObject({
  itemId: z.string().regex(/^[\w-]{1,200}$/).describe("The bill's item ID from list_pending_approvals."),
  offset: z.int().min(0).max(10_000).default(0).describe("For a long bill: the offset the last answer gave for the next lines."),
});

type Answer = Extract<ToolAnswer, { ok: true }>;
type Part = { text: string; lines: ReviewLine[]; head: { distributor: string | null; invoiceNumber: string | null; billDate: string | null }; totalPkr: string | null; canMark: boolean; totalLines: number; nextOffset: number | null; counts: ReturnType<typeof countsOf>; jobStatus: string | null };

/** As many lines as fit the payload budget, from `offset` on, in the shape the tool asks for. */
async function partOfBill(call: ToolCall, { itemId, offset }: z.output<typeof input>, shape: (part: Part) => Omit<Answer, "ok">): Promise<Answer> {
  const [{ bill, canMark }, jobStatus] = await Promise.all([waitingBill(call, itemId), jobLine(call.env, call.tenant, call.core.now())]);
  const all = await linesWithMarks(call, itemId, bill);
  const counts = countsOf(all);
  const totalPkr = amountOf(bill);
  const rest = all.slice(offset).map((l) => ({ ...l, medicine: clip(l.medicine), batch: clip(l.batch), expiry: clip(l.expiry), unitPricePkr: clip(l.unitPricePkr) }));
  const head = { distributor: clip(bill.distributor), invoiceNumber: clip(bill.invoiceNumber), billDate: clip(bill.billDate) };

  const answerWith = (count: number): Answer => {
    const lines = rest.slice(0, count);
    const next = offset + lines.length;
    const text =
      `Distributor: ${oneLine(head.distributor)}\nBill number: ${oneLine(head.invoiceNumber)}\nBill date: ${oneLine(head.billDate)}\n` +
      `Total of the lines, worked out from what the AI read: ${totalPkr === null ? "not known, because a price or quantity could not be read" : `Rs ${totalPkr}`}\n\n` +
      lines.map(asText).join("\n");
    return { ok: true, ...shape({ text, lines, head, totalPkr, canMark, totalLines: all.length, nextOffset: next < all.length ? next : null, counts, jobStatus }) };
  };

  const size = (answer: Answer) => new TextEncoder().encode(JSON.stringify(resultOf(answer))).length;
  let count = rest.length;
  let answer = answerWith(count);
  for (let bytes = size(answer); bytes > RESULT_BUDGET_BYTES && count > 1; bytes = size(answer)) {
    count = Math.max(1, Math.min(count - 1, Math.floor((count * RESULT_BUDGET_BYTES) / bytes)));
    answer = answerWith(count);
  }
  return answer;
}

const summaryOf = (itemId: string, { canMark, totalLines, nextOffset, counts, jobStatus }: Part, whatNext: string) =>
  `Bill ${itemId}: ${totalLines} lines, ${counts.doubtful} doubtful, ${counts.accepted} accepted, ${counts.flagged} flagged, ${counts.unchecked} not checked yet. ` +
  "Nothing is approved here. " +
  (canMark ? whatNext : "You sent this bill, so you can read it but not mark it. The shop's owner checks and approves it. ") +
  (nextOffset === null ? "" : `This is a part: call again with offset ${nextOffset} for the next lines. `) +
  (jobStatus === null ? "" : `Separately, tell the person: ${jobStatus}`);

export const reviewWaitingBillTool = sharedTool({
  name: "review_waiting_bill",
  title: "Check a waiting bill",
  op: "review_bill",
  description:
    "Opens a screen with one waiting distributor bill line by line, doubtful lines first, so the person can compare it with the paper bill and accept or flag each line. " +
    "Use when the person wants to check, review or see the lines of a waiting bill: this is the usual choice. If they gave no item ID, find its item ID with list_pending_approvals. " +
    "Only if they say they want text or no screen, use list_bill_lines instead. The screen has its own button for the signed page, so do not call get_approval_link with it. " +
    "Do not say a bill is approved: accepting or flagging lines approves nothing, that happens only on the signed page from get_approval_link. Not for returns or bills already approved.",
  readOnly: true,
  ui: { resourceUri: BILL_REVIEW_URI },
  input,
  output: z.object({
    itemId: z.string(), distributor: z.string().nullable(), invoiceNumber: z.string().nullable(), billDate: z.string().nullable(), totalPkr: z.string().nullable(),
    canMark: z.boolean(), totalLines: z.int(), nextOffset: z.int().nullable(), counts: Counts,
    /** The monthly expiry run, for apps that cannot receive events. */
    jobStatus: z.string().nullable(),
    lines: z.array(z.object({
      lineNo: z.int(), medicine: z.string().nullable(), batch: z.string().nullable(), expiry: z.string().nullable(), quantity: z.number().nullable(), unitPricePkr: z.string().nullable(),
      doubtful: z.array(z.enum(FIELDS)), mark: MarkName.nullable(),
    })),
  }),
  run: (call, args) => partOfBill(call, args, (part) => {
    const { text, lines, head, totalPkr, canMark, totalLines, nextOffset, counts, jobStatus } = part;
    return {
      summary: summaryOf(args.itemId, part,
        "If the person sees no screen, list every line for them, doubtful ones first, and ask which to accept or flag by medicine name; save each with mark_bill_line. Use get_approval_link only when they ask to correct a value or approve. "),
      records: text,
      data: { itemId: args.itemId, ...head, totalPkr, canMark, totalLines, nextOffset, counts, jobStatus, lines },
    };
  }),
});

/** The text is in both parts of the answer, because some AI apps give the model only one of them. */
export const listBillLinesTool = sharedTool({
  name: "list_bill_lines",
  title: "List a bill's lines as text",
  op: "review_bill",
  description:
    "The text-only version of review_waiting_bill: every line of one waiting distributor bill as plain text, doubtful lines first, with no screen. " +
    "Use when the person says they want text, says not to open the screen, or cannot see it, and only then. To show or check a bill otherwise, use review_waiting_bill. " +
    "Show every line. Save what the person decides with mark_bill_line. Approves nothing. Not for returns or bills already approved.",
  readOnly: true,
  input,
  output: z.object({ itemId: z.string(), canMark: z.boolean(), totalLines: z.int(), nextOffset: z.int().nullable(), counts: Counts, jobStatus: z.string().nullable(), text: z.string() }),
  run: (call, args) => partOfBill(call, args, (part) => {
    const { text, canMark, totalLines, nextOffset, counts, jobStatus } = part;
    return {
      summary: summaryOf(args.itemId, part, "Show the person every line, doubtful ones first, and ask which to accept or flag by medicine name; save each with mark_bill_line. "),
      records: text,
      data: { itemId: args.itemId, canMark, totalLines, nextOffset, counts, jobStatus, text },
    };
  }),
});
