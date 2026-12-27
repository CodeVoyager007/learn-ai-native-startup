/**
 * The recorded photo reader for slice A tests and local runs.
 * In tests and local work the reader's answers come from configured, recorded
 * model answers instead of a live vision model. Nothing here calls a model or
 * a network. The output shape is the same recorded read the door receives.
 */
import type { RecordedBillRead } from "../dsor/types.ts";
import type { CallUsage } from "../usage.ts";

export type RecordedPhotoLine = {
  lineNo?: number;
  medicine?: string | null;
  batch?: string | null;
  expiry?: string | null;
  expiryRaw?: string | null;
  expiryDisplay?: string | null;
  quantity?: number | null;
  unitPricePkr?: string | null;
  uncertain?: boolean;
  uncertainFields?: string[];
  notes?: string[];
};

export type RecordedPhotoRead = {
  is_bill: boolean;
  distributor?: string | null;
  invoiceNumber?: string | null;
  billDate?: string | null;
  billedTo?: string | null;
  lines: RecordedPhotoLine[];
  /** What reading it used. Never part of the bill. */
  usage?: CallUsage;
};

export function toRecordedBillRead(read: RecordedPhotoRead): RecordedBillRead {
  return {
    is_bill: read.is_bill === true,
    distributor: read.distributor ?? null,
    invoiceNumber: read.invoiceNumber ?? null,
    billDate: read.billDate ?? null,
    billedTo: read.billedTo ?? null,
    lines: (read.lines ?? []).map((line, index) => ({
      lineNo: line.lineNo ?? index + 1,
      medicine: line.medicine ?? null,
      batch: line.batch ?? null,
      expiry: line.expiry ?? null,
      expiryRaw: line.expiryRaw ?? null,
      expiryDisplay: line.expiryDisplay ?? null,
      quantity: line.quantity ?? null,
      unitPricePkr: line.unitPricePkr ?? null,
      uncertain: line.uncertain === true,
      uncertainFields: [...(line.uncertainFields ?? [])],
      notes: [...(line.notes ?? [])],
    })) as RecordedBillRead["lines"],
  };
}
