/**
 * Made-up stock fixture for step 16 (docs/foundation-test-spec.md section 2).
 * Only stock records for this step. No real shop data.
 */

export const DEMO_SHOP = "demo-shop-1" as const;
export const AS_OF = "2026-12-23" as const;
export const DEFAULT_WITHIN_DAYS = 30;
export const CURRENCY = "PKR" as const;

export type StockBatch = {
  medicine: string;
  batch: string;
  expiry: string; // YYYY-MM-DD
  quantity: number;
  unitPricePkr: string; // exact decimal string
};

export type ExpiringItem = {
  medicine: string;
  batch: string;
  expiry: string;
  quantity: number;
  unitPricePkr: string;
  lineValuePkr: string;
};

export type ListExpiringStockResult = {
  items: ExpiringItem[];
  totalValuePkr: string;
  currency: "PKR";
  asOf: string;
  throughDate: string;
  withinDays: number;
};

// Fixture rows (section 2). Line values are quantity * unit price (exact decimal).
export const FIXTURE_STOCK: readonly StockBatch[] = [
  { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-A11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00" },
  { medicine: "ORS Sachet (made-up)", batch: "DEMO-B07", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00" },
  { medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-C03", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00" },
  { medicine: "Vitamin D 1000IU (made-up)", batch: "DEMO-D21", expiry: "2027-03-10", quantity: 30, unitPricePkr: "180.00" },
  { medicine: "Antacid Tablets (made-up)", batch: "DEMO-E12", expiry: "2028-06-30", quantity: 100, unitPricePkr: "12.00" },
  { medicine: "Zinc Tablets (made-up)", batch: "DEMO-F05", expiry: "2026-12-15", quantity: 5, unitPricePkr: "60.00" },
] as const;

// Golden result for 2026-12-23, 30 days (window 2026-12-23..2027-01-22 inclusive).
// Sorted by expiry date ascending, then medicine, then batch.
export const GOLDEN_ITEMS: readonly ExpiringItem[] = [
  { medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-C03", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00", lineValuePkr: "880.00" },
  { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-A11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00", lineValuePkr: "2040.00" },
  { medicine: "ORS Sachet (made-up)", batch: "DEMO-B07", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00", lineValuePkr: "450.00" },
] as const;

export const GOLDEN_RESULT: ListExpiringStockResult = {
  items: [...GOLDEN_ITEMS],
  totalValuePkr: "3370.00",
  currency: "PKR",
  asOf: "2026-12-23",
  throughDate: "2027-01-22",
  withinDays: 30,
};

export const GOLDEN_QUESTION =
  "Which batches in this shop expire in the next 30 days, and what are they worth?";

export const OUT_OF_SCOPE_QUESTION =
  "Record this sale and tell me this month's profit: 5 strips sold.";
