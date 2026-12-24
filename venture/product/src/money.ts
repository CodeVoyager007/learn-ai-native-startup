const MONEY_SCALE = 2;
const MONEY_FACTOR = 100n;

export function isValidMoney(value: string): boolean {
  return /^\d+(?:\.\d{1,2})?$/.test(value);
}

export function parseMoneyToMinor(value: string, label = "money"): bigint {
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value);
  if (!m) {
    throw new Error(`${label} must be a decimal with up to 2 places, got: ${value}`);
  }
  const whole = BigInt(m[1]);
  const fracStr = (m[2] ?? "").padEnd(MONEY_SCALE, "0");
  return whole * MONEY_FACTOR + BigInt(fracStr);
}

export function minorToMoney(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const abs = value < 0n ? -value : value;
  const whole = abs / MONEY_FACTOR;
  const frac = abs % MONEY_FACTOR;
  return `${sign}${whole.toString()}.${frac.toString().padStart(MONEY_SCALE, "0")}`;
}

export function normalizeMoney(value: string, label = "money"): string {
  return minorToMoney(parseMoneyToMinor(value, label));
}

export function multiplyMoney(unitPricePkr: string, quantity: number): string {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error(`quantity must be a non-negative integer, got: ${quantity}`);
  }
  const minor = parseMoneyToMinor(unitPricePkr, "unitPricePkr") * BigInt(quantity);
  return minorToMoney(minor);
}

export function sumMoney(values: readonly string[]): string {
  let total = 0n;
  for (const value of values) total += parseMoneyToMinor(value, "money");
  return minorToMoney(total);
}

export function formatPkr(amount: string): string {
  const parsed = parseMoneyToMinor(amount, "amount");
  const sign = parsed < 0n ? "-" : "";
  const abs = parsed < 0n ? -parsed : parsed;
  const whole = (abs / MONEY_FACTOR).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const frac = (abs % MONEY_FACTOR).toString().padStart(MONEY_SCALE, "0");
  return `Rs ${sign}${whole}.${frac}`;
}
