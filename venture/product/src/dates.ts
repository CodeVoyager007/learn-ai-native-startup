const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map((n) => Number(n));
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return false;
  return dt.toISOString().slice(0, 10) === value;
}

export function assertIsoDate(value: string, label = "date"): void {
  if (!isValidIsoDate(value)) {
    throw new Error(`${label} must be a real date as YYYY-MM-DD, got: ${value}`);
  }
}

export function addDays(date: string, days: number): string {
  assertIsoDate(date);
  const [y, m, d] = date.split("-").map((n) => Number(n));
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export function compareIsoDate(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function isoDateOf(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

export function formatDisplayDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map((n) => Number(n));
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}

export type ParsedExpiry = {
  expiry: string | null;
  expiryDisplay: string | null;
  uncertainFromMonthYear: boolean;
  note: string | null;
};

/**
 * Normalizes an expiry as written on a bill into YYYY-MM-DD.
 * MM/YY (or MM/YYYY) is read as the last day of that month, marked uncertain
 * because it is a working rule, not an admitted KSoR rule.
 */
export function normalizeExpiry(raw: string | null | undefined): ParsedExpiry {
  const text = (raw ?? "").trim();
  if (text === "") {
    return { expiry: null, expiryDisplay: null, uncertainFromMonthYear: false, note: null };
  }
  if (isValidIsoDate(text)) {
    return {
      expiry: text,
      expiryDisplay: formatDisplayDate(text),
      uncertainFromMonthYear: false,
      note: null,
    };
  }
  const mmyy = /^(\d{1,2})\/(\d{2}|\d{4})$/.exec(text);
  if (mmyy) {
    const month = Number(mmyy[1]);
    const yearPart = mmyy[2];
    const year = yearPart.length === 2 ? 2000 + Number(yearPart) : Number(yearPart);
    if (month >= 1 && month <= 12) {
      const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
      const expiry = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
      return {
        expiry,
        expiryDisplay: `end of ${MONTHS[month - 1]} ${year}`,
        uncertainFromMonthYear: true,
        note:
          "Read from a month/year expiry on the bill as the end of that month; " +
          "this working rule is not admitted to KSoR yet.",
      };
    }
  }
  return { expiry: null, expiryDisplay: null, uncertainFromMonthYear: false, note: null };
}
