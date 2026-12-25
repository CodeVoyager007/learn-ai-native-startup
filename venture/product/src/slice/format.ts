/**
 * Reply text for the slice A assistant. Every money figure is exact PKR from
 * the door's list view; batch lines always read
 * "<medicine> — batch <batch> — expires <YYYY-MM-DD> — qty <n> — Rs <amount>".
 */
import { formatPkr } from "../money.ts";
import type {
  BillDraft,
  ConfirmBillOutcome,
  ConfirmReturnOutcome,
  ListExpiringStockView,
  PhotoLineDraft,
} from "../dsor/types.ts";

type ListItem = ListExpiringStockView["items"][number];

function formatMoney(amount: string): string {
  try {
    return formatPkr(amount);
  } catch {
    return `Rs ${amount}`;
  }
}

function formatItem(item: ListItem): string {
  return `- ${item.medicine} — batch ${item.batch} — expires ${item.expiry} — qty ${item.quantity} — ${formatPkr(item.lineValuePkr)}`;
}

export function formatList(view: ListExpiringStockView): string {
  const parts: string[] = [];

  if (view.notForSale.length > 0) {
    parts.push(
      [
        "Expired, not for sale (KSoR Rule 1):",
        ...view.notForSale.map(formatItem),
        `Total expired, not for sale: ${formatPkr(view.totalNotForSalePkr)} ${view.currency}.`,
      ].join("\n"),
    );
  }

  if (view.items.length === 0) {
    parts.push(
      `No batches expire in the next ${view.withinDays} days (as of ${view.asOf}, through ${view.throughDate}).\n` +
        `Total worth: ${formatPkr(view.totalValuePkr)} ${view.currency}.`,
    );
  } else {
    parts.push(
      [
        `Batches expiring in the next ${view.withinDays} days (as of ${view.asOf}, through ${view.throughDate}):`,
        ...view.items.map(formatItem),
        `Total worth: ${formatPkr(view.totalValuePkr)} ${view.currency}.`,
      ].join("\n"),
    );
  }

  return parts.join("\n\n");
}

export function formatBillRecorded(outcome: ConfirmBillOutcome): string {
  const verb = outcome.mode === "bill_correction" ? "Corrected" : "Recorded";
  const header = [
    `${verb} bill ${outcome.bill.invoiceNumber} (revision ${outcome.bill.revision}), recorded on ${outcome.bill.recordedOn}.`,
  ];
  const correctionCount = outcome.corrections.length;
  if (correctionCount > 0) {
    header.push(
      `Owner corrections applied: ${correctionCount} correction${correctionCount === 1 ? "" : "s"}.`,
    );
  }
  return `${header.join(" ")}\n\n${formatList(outcome.list)}`;
}

export function formatReturnConfirmed(outcome: ConfirmReturnOutcome): string {
  const removed = outcome.removed[0];
  const header =
    removed === undefined
      ? "Return confirmed for this shop."
      : `Return confirmed: ${removed.quantity} of batch ${removed.batch} (${removed.medicine}) left saleable stock.`;
  return `${header}\n\n${formatList(outcome.list)}`;
}

function formatDraftLine(line: PhotoLineDraft): string {
  const medicine = line.medicine ?? "not read";
  const batch = line.batch ?? "not read";
  const expiry = line.expiryDisplay ?? line.expiry ?? line.expiryRaw ?? "not read";
  const quantity = line.quantity === null ? "not read" : String(line.quantity);
  const price = line.unitPricePkr === null ? "price not read" : formatMoney(line.unitPricePkr);
  let check = "";
  if (line.uncertainFields.length > 0) check = ` (check: ${line.uncertainFields.join(", ")})`;
  else if (line.uncertain) check = " (check)";
  return `- ${line.lineNo}. ${medicine} — batch ${batch} — expires ${expiry} — qty ${quantity} — ${price}${check}`;
}

export const OWNER_ASKED = "The shop's owner has been asked to approve it.";

export function formatReturnProposed(line: { quantity: number; batch: string; medicine: string }, linkUrl: string | null): string {
  return (
    `Return of ${line.quantity} of batch ${line.batch} (${line.medicine}) is waiting for ${linkUrl === null ? "approval" : "your confirmation"}. ` +
    (linkUrl === null ? OWNER_ASKED : `Confirm here: ${linkUrl}`)
  );
}

export function formatDraftRead(draft: BillDraft | null, linkUrl: string | null): string {
  const next = linkUrl === null ? OWNER_ASKED : `Confirm or correct here: ${linkUrl}`;
  if (draft === null) {
    return (
      "I read the bill photo but could not keep a draft. Nothing was recorded.\n" +
      next
    );
  }
  return [
    "Bill photo read (not yet recorded)",
    `Distributor: ${draft.distributor ?? "not read"}`,
    `Invoice: ${draft.invoiceNumber ?? "not read"}`,
    `Bill date: ${draft.billDate ?? "not read"}`,
    ...draft.lines.map(formatDraftLine),
    "",
    "Please check every line against the paper bill before confirming.",
    next,
  ].join("\n");
}
