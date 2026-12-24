// Step 49: the twelve-month financial model for the expiry tracker
// (small independent medical stores in Azam Town, Karachi).
//
// Pure arithmetic: no imports, no network, no secrets, no real names.
// Every input is an Assumption with a label: "measured" (counted or seen in our
// own work) or "assumed" (a guess, a quoted rate times guessed usage, or a
// founder decision that real numbers have not tested yet). `source` says where
// the number comes from. All money is PKR per month unless the name says otherwise.

export type Label = "measured" | "assumed";

export interface Assumption<T> {
  value: T;
  label: Label;
  source: string;
}

export interface CostLine {
  name: string;
  amount: Assumption<number>;
}

export type Route = "services" | "recurring" | "training";

export interface Inputs {
  pricePerShop: Assumption<number>;
  variableCosts: CostLine[]; // per active shop per month
  fixedCosts: CostLine[]; // per month, whole company
  startingCash: Assumption<number>;
  firstMonthFree: Assumption<boolean>; // each new shop's first month is a free pilot month
  servicesFeePerNewShop: Assumption<number>; // one-time setup work, earning route 1
  trainingPerMonth: Assumption<number>; // training and enablement, earning route 3
}

export interface Scenario {
  name: "slow" | "expected" | "fast";
  newShopsPerMonth: Assumption<number[]>; // 12 values, month 1 = January 2027
  monthlyChurn: Assumption<number>; // share of last month's shops that leave
}

export interface MonthRow {
  month: number;
  label: string;
  newShops: number;
  shopsLeft: number;
  activeShops: number; // pilot plus paying
  payingShops: number;
  revenue: Record<Route, number>;
  totalRevenue: number;
  variableCost: number;
  contribution: number;
  fixedCost: number;
  profit: number;
  founderTopUp: number; // money the founder puts in so cash never goes below zero
  cashEnd: number;
  runwayMonths: number; // Infinity when the month is not losing money
  profitMargin: number | null; // null when there is no revenue
}

export const MONTH_LABELS = [
  "Jan 2027", "Feb 2027", "Mar 2027", "Apr 2027", "May 2027", "Jun 2027",
  "Jul 2027", "Aug 2027", "Sep 2027", "Oct 2027", "Nov 2027", "Dec 2027",
];

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function sumLines(lines: CostLine[]): number {
  return round2(lines.reduce((s, l) => s + l.amount.value, 0));
}

/** Contribution per paying shop: price minus the cost that grows with each shop. */
export function contributionPerShop(price: number, variableCost: number): number {
  return round2(price - variableCost);
}

/** Contribution margin as a share of price (0.5 = 50%). */
export function contributionMargin(price: number, variableCost: number): number {
  if (price <= 0) throw new Error("price must be above zero");
  return (price - variableCost) / price;
}

/** Book lesson 37.6: price floor = variable cost / (1 - target margin). */
export function priceFloor(variableCost: number, targetMargin: number): number {
  if (targetMargin < 0 || targetMargin >= 1) throw new Error("target margin must be from 0 up to (not including) 1");
  return round2(variableCost / (1 - targetMargin));
}

/** Paying shops needed for contribution to cover fixed costs. Infinity if each shop loses money. */
export function breakEvenShops(fixedCost: number, contribution: number): number {
  if (fixedCost <= 0) return 0;
  if (contribution <= 0) return Infinity;
  return Math.ceil(fixedCost / contribution - 1e-9);
}

/** Months of cash left at this month's result. Infinity when not losing money. */
export function runwayMonths(cash: number, monthlyProfit: number): number {
  if (monthlyProfit >= 0) return Infinity;
  return Math.max(0, cash) / -monthlyProfit;
}

/** Twelve months of one scenario. */
export function project(inputs: Inputs, scenario: Scenario): MonthRow[] {
  const adds = scenario.newShopsPerMonth.value;
  if (adds.length !== 12) throw new Error("newShopsPerMonth needs 12 values");
  const churn = scenario.monthlyChurn.value;
  if (churn < 0 || churn >= 1) throw new Error("monthly churn must be from 0 up to (not including) 1");
  const price = inputs.pricePerShop.value;
  const varCost = sumLines(inputs.variableCosts);
  const fixed = sumLines(inputs.fixedCosts);

  const rows: MonthRow[] = [];
  let active = 0;
  let cash = inputs.startingCash.value;
  for (let m = 0; m < 12; m++) {
    const left = Math.round(active * churn);
    const added = adds[m];
    active = active - left + added;
    const paying = inputs.firstMonthFree.value ? active - added : active;
    const revenue: Record<Route, number> = {
      services: round2(added * inputs.servicesFeePerNewShop.value),
      recurring: round2(paying * price),
      training: round2(inputs.trainingPerMonth.value),
    };
    const totalRevenue = round2(revenue.services + revenue.recurring + revenue.training);
    const variableCost = round2(active * varCost);
    const contribution = round2(totalRevenue - variableCost);
    const profit = round2(contribution - fixed);
    const before = round2(cash + profit);
    const founderTopUp = before < 0 ? round2(-before) : 0;
    cash = round2(before + founderTopUp);
    rows.push({
      month: m + 1,
      label: MONTH_LABELS[m],
      newShops: added,
      shopsLeft: left,
      activeShops: active,
      payingShops: paying,
      revenue,
      totalRevenue,
      variableCost,
      contribution,
      fixedCost: fixed,
      profit,
      founderTopUp,
      cashEnd: cash,
      runwayMonths: runwayMonths(cash, profit),
      profitMargin: totalRevenue > 0 ? profit / totalRevenue : null,
    });
  }
  return rows;
}

export interface Summary {
  scenario: string;
  payingShopsMonth12: number;
  revenueMonth12: number;
  profitMonth12: number;
  profitMarginMonth12: number | null;
  firstProfitMonth: string | null; // first month with profit >= 0 after revenue starts
  totalFounderTopUp: number;
  cashMonth12: number;
  yearRevenue: number;
  yearProfit: number;
}

export function summarize(name: string, rows: MonthRow[]): Summary {
  const last = rows[rows.length - 1];
  const first = rows.find((r) => r.totalRevenue > 0 && r.profit >= 0);
  return {
    scenario: name,
    payingShopsMonth12: last.payingShops,
    revenueMonth12: last.totalRevenue,
    profitMonth12: last.profit,
    profitMarginMonth12: last.profitMargin,
    firstProfitMonth: first ? first.label : null,
    totalFounderTopUp: round2(rows.reduce((s, r) => s + r.founderTopUp, 0)),
    cashMonth12: last.cashEnd,
    yearRevenue: round2(rows.reduce((s, r) => s + r.totalRevenue, 0)),
    yearProfit: round2(rows.reduce((s, r) => s + r.profit, 0)),
  };
}

// ---------- cap table and dilution ----------

export interface Holder {
  name: string;
  shares: number;
}

export interface RoundTerms {
  investor: string;
  preMoney: number; // PKR, before the new money
  raise: number; // PKR of new money
  poolPostPct: number; // option pool target as a share of the company after the round (0 = no new pool shares)
}

export function totalShares(holders: Holder[]): number {
  return holders.reduce((s, h) => s + h.shares, 0);
}

export function ownership(holders: Holder[]): Record<string, number> {
  const t = totalShares(holders);
  const out: Record<string, number> = {};
  for (const h of holders) out[h.name] = h.shares / t;
  return out;
}

/**
 * Prices one round. A new option pool is created (or topped up) before the round,
 * so it dilutes the existing owners, not the new investor (the usual "pool in the
 * pre-money" convention; a real term sheet can differ and needs an adviser).
 */
export function priceRound(holders: Holder[], terms: RoundTerms): Holder[] {
  if (terms.preMoney <= 0 || terms.raise <= 0) throw new Error("pre-money and raise must be above zero");
  const post = terms.preMoney + terms.raise;
  const existing = totalShares(holders);
  const poolNow = holders.find((h) => h.name === "Option pool")?.shares ?? 0;
  // Shares before the investor, including any pool top-up, so that the pool is poolPostPct after the round:
  // preShares = existing + topUp; pool after = (poolNow + topUp) / (preShares * post / preMoney).
  let topUp = 0;
  if (terms.poolPostPct > 0) {
    const k = terms.poolPostPct * post / terms.preMoney;
    if (k >= 1) throw new Error("option pool too large for this round");
    topUp = Math.max(0, (k * existing - poolNow) / (1 - k));
  }
  const preShares = existing + topUp;
  const pricePerShare = terms.preMoney / preShares;
  const investorShares = terms.raise / pricePerShare;
  const next: Holder[] = holders.map((h) => ({ ...h }));
  if (topUp > 0) {
    const pool = next.find((h) => h.name === "Option pool");
    if (pool) pool.shares += topUp;
    else next.push({ name: "Option pool", shares: topUp });
  }
  next.push({ name: terms.investor, shares: investorShares });
  return next;
}

// ---------- this venture's inputs ----------

const USD_TO_PKR = 275.95; // quoted 22 Dec 2026 (step 13, first-price.md)

export const VENTURE: Inputs = {
  pricePerShop: {
    value: 2500,
    label: "assumed",
    source: "Founder decision, 24 Dec 2026 (\"ok\" to modelling Rs 2,500). Step 13's first price was Rs 1,500. P-03 named about Rs 3,000/month himself in the letter of intent (23 Dec 2026). No shop has paid yet.",
  },
  variableCosts: [
    {
      name: "Review of each shop's month (54 min at Rs 1,000/hour)",
      amount: { value: 900, label: "assumed", source: "first-price.md step 13: minutes and rate both guessed; not timed on real bills yet. Paid to whoever reviews: the founder herself until a reviewer is hired." },
    },
    {
      name: "Runtime and storage share",
      amount: { value: 100, label: "assumed", source: "Step 13 placeholder, kept in foundation-memo.md §5 to cover Neon and other infrastructure." },
    },
    {
      name: "Model tokens (Gemini 3.5 Flash Lite)",
      amount: { value: 8.82, label: "assumed", source: "foundation-memo.md §5: quoted catalog rate x step 13 guessed tokens (31,500 in, 9,000 out). Budgeted at paid rates even though the free tier may cover it." },
    },
    {
      name: "WhatsApp Business Cloud API messages",
      amount: { value: 0, label: "assumed", source: "Owner starts each chat by sending a bill, so replies fall in the free service window. Not checked against Meta's current price list: check before the pilot." },
    },
  ],
  fixedCosts: [
    {
      name: "Founder pay",
      amount: { value: 0, label: "assumed", source: "Founder decision, 24 Dec 2026: Rs 0 until break-even; she earns from freelancing. Her words: \"myself ?i would have to see how much i am earning pr month to know that\"." },
    },
    {
      name: "Hosting (Cloudflare Workers Free)",
      amount: { value: 0, label: "assumed", source: "foundation-memo.md §5: $0 within Workers Free daily limits. Workers Paid would be $5 = Rs 1,379.75/month." },
    },
    {
      name: "Separate SIM and mobile package for the WhatsApp number",
      amount: { value: 1000, label: "assumed", source: "Placeholder: the pilot needs a separate SIM (founder's notes). Replace with the real package price once bought." },
    },
    {
      name: "Expert's review of the rules (not per shop)",
      amount: { value: 0, label: "assumed", source: "Founder acts as the expert for now (founders.md). A paid pharmacist or accountant check would be added here." },
    },
    {
      name: "Tools and subscriptions",
      amount: { value: 0, label: "assumed", source: "Free tiers (Workers Free, Gemini free tier, Neon free). The founder's own AI subscriptions are personal, not the venture's." },
    },
  ],
  startingCash: {
    value: 0,
    label: "assumed",
    source: "Founder decision, 24 Dec 2026: Rs 0 starting money, bootstrap. Any gap is a founder top-up from freelance income.",
  },
  firstMonthFree: {
    value: true,
    label: "assumed",
    source: "P-03's letter of intent is a free 4-week pilot from about 4 Jan 2027 (measured for P-03); assumed the same for every new shop.",
  },
  servicesFeePerNewShop: {
    value: 0,
    label: "assumed",
    source: "No setup fee: every shop pays one monthly price. Not tested.",
  },
  trainingPerMonth: {
    value: 0,
    label: "assumed",
    source: "No training income in year 1: there are no deployments to teach from yet.",
  },
};

export const SCENARIOS: Scenario[] = [
  {
    name: "slow",
    newShopsPerMonth: {
      value: [1, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3],
      label: "assumed",
      source: "Measured funnel so far: 10 interviews, 5 prototype sessions, 1 signed letter (P-03). About 1 in 10 conversations becomes a shop, at the 20 to 30 walk-ins a month the founder can do with a family member.",
    },
    monthlyChurn: { value: 0.05, label: "assumed", source: "No retention measured yet." },
  },
  {
    name: "expected",
    newShopsPerMonth: {
      value: [1, 1, 2, 3, 5, 6, 6, 7, 8, 9, 9, 10],
      label: "assumed",
      source: "Founder's target: about 50 paying shops by month 12 (24 Dec 2026). Needs 8 to 10 new shops a month by late 2027, so 80 to 100 conversations a month at the measured 1 in 10, or referrals from paying shops.",
    },
    monthlyChurn: { value: 0.03, label: "assumed", source: "No retention measured yet." },
  },
  {
    name: "fast",
    newShopsPerMonth: {
      value: [1, 2, 3, 5, 6, 7, 8, 9, 10, 10, 11, 12],
      label: "assumed",
      source: "Referrals work and the pilot converts well. Goes past the Azam Town beachhead (22 to 60 shops, guessed in market.md), so it needs nearby areas.",
    },
    monthlyChurn: { value: 0.02, label: "assumed", source: "No retention measured yet." },
  },
];

export const FOUNDER_START: Holder[] = [{ name: "Founder", shares: 1_000_000 }];

/** Illustration only: no investor has been spoken to. */
export const ROUNDS: { terms: RoundTerms; label: Label; source: string }[] = [
  { terms: { investor: "Round 1 investor", preMoney: 15_000_000, raise: 3_000_000, poolPostPct: 0.1 }, label: "assumed", source: "Illustration: Rs 1.5 crore pre-money, Rs 30 lakh raised (about $10,900), 10% option pool for a first reviewer and field hire." },
  { terms: { investor: "Round 2 investor", preMoney: 60_000_000, raise: 15_000_000, poolPostPct: 0 }, label: "assumed", source: "Illustration: Rs 6 crore pre-money, Rs 1.5 crore raised, no new pool." },
  { terms: { investor: "Round 3 investor", preMoney: 200_000_000, raise: 50_000_000, poolPostPct: 0 }, label: "assumed", source: "Illustration: Rs 20 crore pre-money, Rs 5 crore raised, no new pool." },
];

export function capTables(): Holder[][] {
  const tables: Holder[][] = [FOUNDER_START];
  for (const r of ROUNDS) tables.push(priceRound(tables[tables.length - 1], r.terms));
  return tables;
}

// ---------- build or rent (lesson 37.7) ----------

export const RENT_MODEL_AND_PLATFORM_PER_SHOP = {
  low: { value: 30.17, label: "assumed" as Label, source: "foundation-memo.md §5: Claude Managed Agents, Claude tokens + 5 active minutes at $0.08/session-hour" },
  high: { value: 50.41, label: "assumed" as Label, source: "foundation-memo.md §5: same, 60 active minutes" },
};
export const BUILD_MODEL_PER_SHOP = 8.82; // Pi Durable + Gemini economy, foundation-memo.md §5
export const WORKERS_PAID_PER_MONTH = round2(5 * USD_TO_PKR); // Rs 1,379.75

/** Shops at which building covers its extra fixed cost (lesson 37.7: extra fixed / extra contribution per shop). */
export function buildBreakEvenShops(extraFixed: number, rentCostPerShop: number, buildCostPerShop: number): number {
  return breakEvenShops(extraFixed, round2(rentCostPerShop - buildCostPerShop));
}

// ---------- report ----------

function rs(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}Rs ${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}
function pct(n: number | null): string {
  return n === null ? "n/a" : `${(n * 100).toFixed(1)}%`;
}
function runway(n: number, topUp: number): string {
  if (n === Infinity) return "not losing money";
  return topUp > 0 ? "0 (founder covered the gap)" : `${n.toFixed(1)} months`;
}

export function scenarioTable(rows: MonthRow[]): string {
  const head = "| Month | New | Left | Active | Paying | Recurring | Services | Training | Variable cost | Contribution | Fixed | Profit | Founder top-up | Cash at end | Runway | Margin |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: |";
  const body = rows.map((r) =>
    `| ${r.label} | ${r.newShops} | ${r.shopsLeft} | ${r.activeShops} | ${r.payingShops} | ${rs(r.revenue.recurring)} | ${rs(r.revenue.services)} | ${rs(r.revenue.training)} | ${rs(r.variableCost)} | ${rs(r.contribution)} | ${rs(r.fixedCost)} | ${rs(r.profit)} | ${rs(r.founderTopUp)} | ${rs(r.cashEnd)} | ${runway(r.runwayMonths, r.founderTopUp)} | ${pct(r.profitMargin)} |`);
  return [head, ...body].join("\n");
}

export function report(): string {
  const v = VENTURE;
  const varCost = sumLines(v.variableCosts);
  const fixed = sumLines(v.fixedCosts);
  const c = contributionPerShop(v.pricePerShop.value, varCost);
  const out: string[] = [];
  out.push("# Financial model output (generated by `reports/financial-model.ts`)", "");
  out.push(`Price ${rs(v.pricePerShop.value)} per shop per month; variable cost ${rs(varCost)} per active shop; contribution ${rs(c)} per paying shop (${pct(contributionMargin(v.pricePerShop.value, varCost))}); fixed costs ${rs(fixed)} a month; break-even at ${breakEvenShops(fixed, c)} paying shop(s).`, "");
  for (const s of SCENARIOS) {
    const rows = project(v, s);
    const sum = summarize(s.name, rows);
    out.push(`## ${s.name}`, "");
    out.push(`New shops: ${s.newShopsPerMonth.value.join(", ")} (${s.newShopsPerMonth.label}); monthly churn ${pct(s.monthlyChurn.value)} (${s.monthlyChurn.label}).`, "");
    out.push(scenarioTable(rows), "");
    out.push(`Month 12: ${sum.payingShopsMonth12} paying shops, revenue ${rs(sum.revenueMonth12)}, profit ${rs(sum.profitMonth12)} (${pct(sum.profitMarginMonth12)}). First month with profit: ${sum.firstProfitMonth ?? "none"}. Founder top-ups over the year: ${rs(sum.totalFounderTopUp)}. Year revenue ${rs(sum.yearRevenue)}, year profit ${rs(sum.yearProfit)}.`, "");
  }
  return out.join("\n");
}
