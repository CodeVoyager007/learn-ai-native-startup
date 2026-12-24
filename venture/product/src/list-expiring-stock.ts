import { z } from "zod";
import type { ExpiringItem, ListExpiringStockResult, StockBatch } from "../test/fixture.ts";

export const ListExpiringStockInputSchema = z.object({
  withinDays: z.number().int().min(1).max(90).optional(),
});

export type ListExpiringStockInput = z.infer<typeof ListExpiringStockInputSchema>;

export type ListExpiringStockArgs = {
  stock: readonly StockBatch[];
  asOf: string; // YYYY-MM-DD, from runtime context (never from model input)
  withinDays?: number;
};

const CURRENCY = "PKR" as const;

function assertIsoDate(value: string, label: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`${label} must be YYYY-MM-DD, got: ${value}`);
  }
  // Validate it is a real calendar date (and round-trips).
  const [y, m, d] = value.split("-").map((n) => Number(n));
  const dt = new Date(Date.UTC(y, m - 1, d));
  const roundTrip = dt.toISOString().slice(0, 10);
  if (roundTrip !== value) {
    throw new Error(`${label} is not a valid calendar date: ${value}`);
  }
}

function addDays(date: string, days: number): string {
  assertIsoDate(date, "date");
  const [y, m, d] = date.split("-").map((n) => Number(n));
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function compareIsoDate(a: string, b: string): number {
  // YYYY-MM-DD lexicographic order matches chronological order.
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

// Exact decimal money in PKR (no floating point). Values are stored as decimal strings
// like "85.00". We compute in minor units (paisa, 2 decimal places).
const MONEY_SCALE = 2;
const MONEY_FACTOR = 100n; // 10^2

function parseMoneyToMinor(value: string, label: string): bigint {
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value);
  if (!m) {
    throw new Error(`${label} must be a decimal with up to 2 places, got: ${value}`);
  }
  const whole = BigInt(m[1]);
  const fracStr = (m[2] ?? "").padEnd(MONEY_SCALE, "0");
  const frac = BigInt(fracStr);
  return whole * MONEY_FACTOR + frac;
}

function minorToMoney(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const abs = value < 0n ? -value : value;
  const whole = abs / MONEY_FACTOR;
  const frac = abs % MONEY_FACTOR;
  return `${sign}${whole.toString()}.${frac.toString().padStart(MONEY_SCALE, "0")}`;
}

function multiplyMoney(unitPricePkr: string, quantity: number): string {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error(`quantity must be a non-negative integer, got: ${quantity}`);
  }
  const minor = parseMoneyToMinor(unitPricePkr, "unitPricePkr") * BigInt(quantity);
  return minorToMoney(minor);
}

function normalizeWithinDays(withinDays: number | undefined): number {
  const value = withinDays ?? 30;
  if (!Number.isInteger(value) || value < 1 || value > 90) {
    throw new Error(`withinDays must be an integer between 1 and 90, got: ${String(value)}`);
  }
  return value;
}

/**
 * Read-only. Lists batches in `stock` that expire within `withinDays` (default 30)
 * of `asOf` (inclusive window). Shop and as-of come from runtime context, never model input.
 * Never mutates `stock`. No network calls, no side effects.
 */
export function listExpiringStock(args: ListExpiringStockArgs): ListExpiringStockResult {
  const withinDays = normalizeWithinDays(args.withinDays);
  assertIsoDate(args.asOf, "asOf");
  const throughDate = addDays(args.asOf, withinDays);

  const items: ExpiringItem[] = [];
  let totalMinor = 0n;

  for (const row of args.stock) {
    assertIsoDate(row.expiry, "expiry");
    // Window: expiry dates from asOf through throughDate, both inclusive.
    if (compareIsoDate(row.expiry, args.asOf) < 0) continue; // already expired
    if (compareIsoDate(row.expiry, throughDate) > 0) continue; // later than window

    const lineValuePkr = multiplyMoney(row.unitPricePkr, row.quantity);
    totalMinor += parseMoneyToMinor(lineValuePkr, "lineValuePkr");
    items.push({
      medicine: row.medicine,
      batch: row.batch,
      expiry: row.expiry,
      quantity: row.quantity,
      unitPricePkr: row.unitPricePkr,
      lineValuePkr,
    });
  }

  // Sort by expiry date ascending, then medicine, then batch.
  items.sort((a, b) => {
    const byExpiry = compareIsoDate(a.expiry, b.expiry);
    if (byExpiry !== 0) return byExpiry;
    const byMedicine = a.medicine.localeCompare(b.medicine);
    if (byMedicine !== 0) return byMedicine;
    return a.batch.localeCompare(b.batch);
  });

  return {
    items,
    totalValuePkr: minorToMoney(totalMinor),
    currency: CURRENCY,
    asOf: args.asOf,
    throughDate,
    withinDays,
  };
}
