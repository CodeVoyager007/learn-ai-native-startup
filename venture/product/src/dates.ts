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

const MONTH_WORD = /^(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)$/;

/** The month, and the day if there is one, as printed on a bill. Days come before months. Null when it can't be read. */
export function readPrintedDate(printed: string): { month: string; day: string | null } | null {
  const parts = printed.toLowerCase().replace(/^\s*exp(iry)?(\s*date)?\b[\s.:]*/, "").trim().split(/[\s/.,-]+/).filter((p) => p !== "");
  if (parts.length < 2 || parts.length > 3) return null;
  const [y, m, d] = /^\d{4}$/.test(parts[0]) ? parts : [...parts].reverse();
  const month = MONTH_WORD.test(m) ? MONTHS.findIndex((name) => m.startsWith(name.toLowerCase())) + 1 : /^\d{1,2}$/.test(m) ? Number(m) : 0;
  if (!/^(\d{2}|\d{4})$/.test(y) || month < 1 || month > 12) return null;
  const yearMonth = `${y.length === 2 ? `20${y}` : y}-${String(month).padStart(2, "0")}`;
  if (d === undefined) return { month: yearMonth, day: null };
  const day = `${yearMonth}-${d.padStart(2, "0")}`;
  return isValidIsoDate(day) ? { month: yearMonth, day } : null;
}

const MAX_YEARS_AHEAD = 5;

/** Why a person should check an expiry the photo reader gave, or null. The reader's date is never trusted alone. */
export function expiryDoubt(expiry: string, printed: string | null, billDate: string | null, today: string): string | null {
  const print = printed === null ? null : readPrintedDate(printed);
  if (print === null) return `The expiry was read as ${expiry}, but the printed date ${printed === null ? "was not copied" : `"${printed}" can't be read`}. Check it.`;
  if (print.day === null ? !expiry.startsWith(print.month) : print.day !== expiry) return `The expiry was read as ${expiry}, but the bill says "${printed}". Check it.`;
  if (billDate !== null && expiry < billDate) return `The expiry ${expiry} is before the bill's own date ${billDate}. Check it.`;
  if (expiry < today) return `The expiry ${expiry} has already passed. Check it.`;
  const [year, ...rest] = today.split("-");
  if (expiry > [Number(year) + MAX_YEARS_AHEAD, ...rest].join("-")) return `The expiry ${expiry} is more than ${MAX_YEARS_AHEAD} years ahead. Check it.`;
  return null;
}
