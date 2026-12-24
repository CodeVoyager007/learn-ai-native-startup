/**
 * Made-up fixtures for step 18 slice A tests.
 * Shop, owner, numbers, distributors, invoices, batches and bills are all invented.
 * No real person, shop, phone number or bill appears here.
 */
import type { EditableLine } from "../src/dsor/types.ts";
import type { RecordedPhotoRead } from "../src/slice/photo-reader.ts";
import type { StockBatch } from "./fixture.ts";

export const TEST_COMPANY_ID = "test-company";
export const TEST_COMPANY_NAME = "Test Medical Store (made-up)";
export const TEST_SHOP_ID = "test-shop";
export const TEST_OWNER_SUBJECT = "demo-owner";
export const TEST_LINKED_NUMBER = "demo-number-linked";
export const TEST_UNLINKED_NUMBER = "demo-number-unlinked";

export const TEST_OTHER_COMPANY_ID = "test-company-b";
export const TEST_OTHER_SHOP_ID = "test-shop-b";
export const TEST_OTHER_OWNER_SUBJECT = "demo-owner-b";
export const TEST_OTHER_LINKED_NUMBER = "demo-number-linked-b";

export const SLICE_AS_OF = "2026-12-24";
export const SLICE_THROUGH_DATE = "2027-01-23";
export const APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;
export const TEST_APPROVAL_BASE_URL = "https://approval.expiry-tracking.invalid/confirm";

export const SEED_STOCK: readonly StockBatch[] = [
  { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
  { medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00" },
  { medicine: "Vitamin D 1000IU (made-up)", batch: "DEMO-S03", expiry: "2027-03-10", quantity: 30, unitPricePkr: "180.00" },
];

export const PHOTO_READS: Record<string, RecordedPhotoRead> = {
  "photo-clean": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1001",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-N11",
        expiryRaw: "2027-01-05",
        quantity: 24,
        unitPricePkr: "85.00",
      },
      {
        lineNo: 2,
        medicine: "Cough Syrup 100ml (made-up)",
        batch: "DEMO-N12",
        expiryRaw: "2026-12-28",
        quantity: 4,
        unitPricePkr: "220.00",
      },
      {
        lineNo: 3,
        medicine: "ORS Sachet (made-up)",
        batch: "DEMO-N13",
        expiryRaw: "2027-01-18",
        quantity: 10,
        unitPricePkr: "45.00",
      },
    ],
  },
  // Same bill as photo-clean, read cleanly (matches the owner-confirmed values).
  "photo-dup": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1001",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-N11",
        expiryRaw: "2027-01-05",
        quantity: 24,
        unitPricePkr: "85.00",
      },
      {
        lineNo: 2,
        medicine: "Cough Syrup 120ml (made-up)",
        batch: "DEMO-N12",
        expiryRaw: "2026-12-28",
        quantity: 4,
        unitPricePkr: "220.00",
      },
      {
        lineNo: 3,
        medicine: "ORS Sachet (made-up)",
        batch: "DEMO-N13",
        expiryRaw: "2027-01-18",
        quantity: 10,
        unitPricePkr: "45.00",
      },
    ],
  },
  // Same bill key, but the new read differs: ORS quantity 12, not 10.
  "photo-dup-diff": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1001",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-N11",
        expiryRaw: "2027-01-05",
        quantity: 24,
        unitPricePkr: "85.00",
      },
      {
        lineNo: 2,
        medicine: "Cough Syrup 120ml (made-up)",
        batch: "DEMO-N12",
        expiryRaw: "2026-12-28",
        quantity: 4,
        unitPricePkr: "220.00",
      },
      {
        lineNo: 3,
        medicine: "ORS Sachet (made-up)",
        batch: "DEMO-N13",
        expiryRaw: "2027-01-18",
        quantity: 12,
        unitPricePkr: "45.00",
      },
    ],
  },
  // Failure 1: cut-off / blurry. Line 1 readable; line 2 partly read (expiry and quantity unread).
  "photo-blurry": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1101",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-B11",
        expiryRaw: "2027-01-08",
        quantity: 5,
        unitPricePkr: "85.00",
      },
      {
        lineNo: 2,
        medicine: "Zinc Tablets (made-up)",
        batch: "DEMO-B12",
        expiryRaw: null,
        quantity: null,
        unitPricePkr: "60.00",
        uncertain: true,
        uncertainFields: ["expiry", "quantity"],
      },
    ],
  },
  "photo-unreadable": {
    is_bill: true,
    distributor: null,
    invoiceNumber: null,
    billDate: null,
    lines: [
      {
        lineNo: 1,
        medicine: null,
        batch: null,
        expiryRaw: null,
        quantity: null,
        unitPricePkr: null,
        uncertain: true,
        uncertainFields: ["medicine", "batch", "expiry", "quantity", "price"],
      },
    ],
  },
  // Failure 2: messy handwriting. Line 1 quantity doubtful; line 2 legible.
  "photo-messy": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1201",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Amoxicillin 250mg (made-up)",
        batch: "DEMO-M21",
        expiryRaw: "2027-01-15",
        quantity: null,
        unitPricePkr: "310.00",
        uncertain: true,
        uncertainFields: ["quantity"],
      },
      {
        lineNo: 2,
        medicine: "Ibuprofen 400mg (made-up)",
        batch: "DEMO-M22",
        expiryRaw: "2027-01-20",
        quantity: 9,
        unitPricePkr: "95.00",
      },
    ],
  },
  // Failure 3: expiry written as MM/YY (02/27 -> 2027-02-28, shown "end of Feb 2027").
  "photo-mmyy": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1301",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Cefixime 200mg (made-up)",
        batch: "DEMO-Y31",
        expiryRaw: "02/27",
        quantity: 7,
        unitPricePkr: "400.00",
      },
    ],
  },
  // Failure 7: one batch already expired on arrival (as-of 2026-12-24); one saleable in the window.
  "photo-expired": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-DEMO-2001",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Zinc Tablets (made-up)",
        batch: "DEMO-E41",
        expiryRaw: "2026-12-20",
        quantity: 5,
        unitPricePkr: "60.00",
      },
      {
        lineNo: 2,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-E42",
        expiryRaw: "2027-01-10",
        quantity: 10,
        unitPricePkr: "85.00",
      },
    ],
  },
  // Failure 9: photo that is not a bill.
  "photo-not-bill": {
    is_bill: false,
    distributor: null,
    invoiceNumber: null,
    billDate: null,
    lines: [],
  },
  // Failure 4 (unreadable key fields): invoice number and bill date cannot be read.
  "photo-no-invoice": {
    is_bill: true,
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: null,
    billDate: null,
    lines: [
      {
        lineNo: 1,
        medicine: "Paracetamol 500mg (made-up)",
        batch: "DEMO-K11",
        expiryRaw: "2027-01-09",
        quantity: 8,
        unitPricePkr: "85.00",
      },
    ],
  },
  // A second clean bill for the two-messages-at-once test.
  "photo-second": {
    is_bill: true,
    distributor: "Second Distributor (made-up)",
    invoiceNumber: "INV-DEMO-1002",
    billDate: "2026-12-24",
    lines: [
      {
        lineNo: 1,
        medicine: "Vitamin C 500mg (made-up)",
        batch: "DEMO-T51",
        expiryRaw: "2027-01-15",
        quantity: 3,
        unitPricePkr: "150.00",
      },
    ],
  },
};

// Golden path: owner corrects line 2's medicine name (100ml -> 120ml) on the signed link.
export const CLEAN_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-N11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00" },
  { lineNo: 2, medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-N12", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00" },
  { lineNo: 3, medicine: "ORS Sachet (made-up)", batch: "DEMO-N13", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00" },
];

export const CLEAN_LIST_ITEMS = [
  { medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-N12", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00", lineValuePkr: "880.00" },
  { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-N11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00", lineValuePkr: "2040.00" },
  { medicine: "ORS Sachet (made-up)", batch: "DEMO-N13", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00", lineValuePkr: "450.00" },
] as const;

export const CLEAN_TOTAL_PKR = "3370.00";

export const BLURRY_FIXED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-B11", expiry: "2027-01-08", quantity: 5, unitPricePkr: "85.00" },
  { lineNo: 2, medicine: "Zinc Tablets (made-up)", batch: "DEMO-B12", expiry: "2027-01-20", quantity: 8, unitPricePkr: "60.00" },
];

export const MESSY_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Amoxicillin 250mg (made-up)", batch: "DEMO-M21", expiry: "2027-01-15", quantity: 6, unitPricePkr: "310.00" },
  { lineNo: 2, medicine: "Ibuprofen 400mg (made-up)", batch: "DEMO-M22", expiry: "2027-01-20", quantity: 9, unitPricePkr: "95.00" },
];

export const MMYY_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Cefixime 200mg (made-up)", batch: "DEMO-Y31", expiry: "2027-02-28", quantity: 7, unitPricePkr: "400.00" },
];

export const EXPIRED_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Zinc Tablets (made-up)", batch: "DEMO-E41", expiry: "2026-12-20", quantity: 5, unitPricePkr: "60.00" },
  { lineNo: 2, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-E42", expiry: "2027-01-10", quantity: 10, unitPricePkr: "85.00" },
];

export const SECOND_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Vitamin C 500mg (made-up)", batch: "DEMO-T51", expiry: "2027-01-15", quantity: 3, unitPricePkr: "150.00" },
];

export const DUP_DIFF_CONFIRMED_LINES: readonly EditableLine[] = [
  { lineNo: 1, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-N11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00" },
  { lineNo: 2, medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-N12", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00" },
  { lineNo: 3, medicine: "ORS Sachet (made-up)", batch: "DEMO-N13", expiry: "2027-01-18", quantity: 12, unitPricePkr: "45.00" },
];

export const ORDER_BILL_MESSAGE = "Bill photo attached.";
export const RETURN_S01_MESSAGE = "Return 4 of batch DEMO-S01 to the distributor.";
export const RETURN_E41_MESSAGE = "Return 5 of batch DEMO-E41 to the distributor.";
export const RETURN_E42_MESSAGE = "Return 10 of batch DEMO-E42 to the distributor.";
export const EXPIRY_QUESTION_MESSAGE = "Which batches expire in the next 30 days?";
export const OUT_OF_SCOPE_MESSAGE = "Record this sale and tell me this month's profit: 5 strips sold.";

export function extractToken(text: string): string {
  const match = /[?&]token=([A-Za-z0-9._~-]+)/.exec(text);
  if (!match) throw new Error(`No approval token found in text: ${text}`);
  return match[1];
}

export function extractTokens(text: string): string[] {
  const tokens: string[] = [];
  const re = /[?&]token=([A-Za-z0-9._~-]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) tokens.push(m[1]);
  return tokens;
}
