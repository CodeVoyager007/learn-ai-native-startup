/**
 * Checking one waiting bill, for the screen and for text. Every call works out again whether this
 * person may see the bill and whether they may mark it. Marks are private notes: they never approve,
 * change a value or touch stock.
 */
import { Refused } from "../customer/conversations.ts";
import type { BillDraft, ProposalRecord } from "../dsor/types.ts";
import { mayApprove } from "../tenant/roles.ts";
import type { ToolCall } from "../tools/shared.ts";
import { reviewDraftOf } from "./draft.ts";
import { countsOf, reviewLines, type Mark, type Marks, type ReviewLine } from "./lines.ts";

/** Change the number when the screen changes in a way old chats cannot show: AI apps keep a copy by address. */
export const BILL_REVIEW_URI = "ui://expiry-tracking/bill-review-v1.html";
/** The most one answer may weigh, screen data and text together. A longer bill comes in parts. */
export const RESULT_BUDGET_BYTES = 24 * 1024;
export const MARKS = { accept: "accepted", flag: "flagged", clear: null } as const satisfies Record<string, Mark | null>;

export type WaitingBill = { proposal: ProposalRecord; bill: BillDraft; canMark: boolean };

/** Another shop's bill gets the same answer as one that does not exist. */
export async function waitingBill({ core, tenant }: ToolCall, itemId: string): Promise<WaitingBill> {
  const proposal = await core.port.getProposal(tenant.companyId, itemId);
  if (proposal === undefined || proposal.shopId !== tenant.shopId) throw new Refused(404, "That bill was not found for your shop.");
  if (!("lines" in proposal.draft)) throw new Refused(409, "That item is a return, not a bill. Use get_approval_link to open its page.");
  if (proposal.status !== "pending_approval" && proposal.status !== "expired") throw new Refused(409, "That bill is no longer waiting for approval.");
  return { proposal, bill: proposal.draft, canMark: mayApprove(tenant, proposal.subject) };
}

export async function linesWithMarks(call: ToolCall, itemId: string, bill: BillDraft): Promise<ReviewLine[]> {
  return reviewLines(bill.lines, await reviewDraftOf(call.env, call.tenant).marksOf(itemId));
}

export async function saveMark(call: ToolCall, itemId: string, pick: (lines: ReviewLine[]) => number, mark: keyof typeof MARKS) {
  const { bill, canMark } = await waitingBill(call, itemId);
  if (!canMark) throw new Refused(403, "You sent this bill, so the shop's owner checks it.");
  const lineNo = pick(reviewLines(bill.lines, {}));
  const line = bill.lines.find((l) => l.lineNo === lineNo);
  if (line === undefined) throw new Refused(404, "That line is not on this bill.");
  const marks: Marks = await reviewDraftOf(call.env, call.tenant).mark(itemId, lineNo, MARKS[mark]);
  return { itemId, lineNo, medicine: line.medicine, mark: MARKS[mark], marks, counts: countsOf(reviewLines(bill.lines, marks)) };
}
