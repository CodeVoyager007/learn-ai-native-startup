import { describe, expect, it } from "vitest";
import {
  breakEvenShops,
  buildBreakEvenShops,
  capTables,
  contributionMargin,
  contributionPerShop,
  ownership,
  priceFloor,
  priceRound,
  project,
  runwayMonths,
  SCENARIOS,
  sumLines,
  summarize,
  VENTURE,
  WORKERS_PAID_PER_MONTH,
  type Assumption,
  type Inputs,
  type Scenario,
} from "../reports/financial-model.ts";

// Hand-worked numbers. Where a test uses the venture's own inputs it says so.

describe("contribution and price floor (lesson 37.6)", () => {
  it("contribution is price minus variable cost", () => {
    expect(contributionPerShop(2500, 1008.82)).toBe(1491.18);
    expect(contributionPerShop(1500, 1028.33)).toBe(471.67); // step 13's first price and cost
  });

  it("contribution margin is a share of price", () => {
    expect(contributionMargin(2500, 1000)).toBeCloseTo(0.6, 10);
    expect(() => contributionMargin(0, 10)).toThrow();
  });

  it("price floor = variable cost / (1 - target margin)", () => {
    expect(priceFloor(1008.82, 0.5)).toBe(2017.64);
    expect(priceFloor(1008.82, 0.7)).toBe(3362.73);
    expect(() => priceFloor(100, 1)).toThrow();
  });
});

describe("fixed costs and break-even", () => {
  it("break-even volume is fixed costs / contribution, rounded up", () => {
    expect(breakEvenShops(9000, 6)).toBe(1500);
    expect(breakEvenShops(1000, 1491.18)).toBe(1);
    expect(breakEvenShops(3000, 1500)).toBe(2);
    expect(breakEvenShops(3001, 1500)).toBe(3);
  });

  it("no fixed costs means break-even at zero; a losing shop never breaks even", () => {
    expect(breakEvenShops(0, 100)).toBe(0);
    expect(breakEvenShops(1000, 0)).toBe(Infinity);
    expect(breakEvenShops(1000, -5)).toBe(Infinity);
  });

  it("the venture's cost lines add up to the numbers in first-price.md and foundation-memo.md", () => {
    expect(sumLines(VENTURE.variableCosts)).toBe(1008.82);
    expect(sumLines(VENTURE.fixedCosts)).toBe(1000);
  });
});

describe("cash and runway", () => {
  it("runway is cash / monthly loss", () => {
    expect(runwayMonths(120000, -15000)).toBe(8);
    expect(runwayMonths(0, -500)).toBe(0);
  });

  it("a month that is not losing money has no runway limit", () => {
    expect(runwayMonths(0, 0)).toBe(Infinity);
    expect(runwayMonths(5000, 200)).toBe(Infinity);
  });
});

function lbl<T>(value: T): Assumption<T> {
  return { value, label: "assumed", source: "test" };
}

const SIMPLE: Inputs = {
  pricePerShop: lbl(1000),
  variableCosts: [{ name: "v", amount: lbl(400) }],
  fixedCosts: [{ name: "f", amount: lbl(500) }],
  startingCash: lbl(0),
  firstMonthFree: lbl(true),
  servicesFeePerNewShop: lbl(200),
  trainingPerMonth: lbl(50),
};
const FLAT: Scenario = { name: "expected", newShopsPerMonth: lbl([1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), monthlyChurn: lbl(0) };

describe("twelve-month projection", () => {
  const rows = project(SIMPLE, FLAT);

  it("gives a free first month and adds the three earning routes", () => {
    expect(rows).toHaveLength(12);
    expect(rows[0].payingShops).toBe(0);
    expect(rows[0].revenue).toEqual({ services: 200, recurring: 0, training: 50 });
    expect(rows[1].payingShops).toBe(1);
    expect(rows[1].totalRevenue).toBe(1250); // 200 setup + 1,000 recurring + 50 training
    expect(rows[2].totalRevenue).toBe(2050);
  });

  it("works out contribution, profit, founder top-ups and cash", () => {
    // Month 1: revenue 250, variable 400, fixed 500 => profit -650, topped up to 0.
    expect(rows[0].profit).toBe(-650);
    expect(rows[0].founderTopUp).toBe(650);
    expect(rows[0].cashEnd).toBe(0);
    // Month 2: revenue 1,250, variable 800 => contribution 450, profit -50.
    expect(rows[1].contribution).toBe(450);
    expect(rows[1].profit).toBe(-50);
    expect(rows[1].founderTopUp).toBe(50);
    // Month 3: revenue 2,050, variable 800, fixed 500 => profit 750, cash 750.
    expect(rows[2].profit).toBe(750);
    expect(rows[2].cashEnd).toBe(750);
    expect(rows[2].runwayMonths).toBe(Infinity);
    for (const r of rows) expect(r.cashEnd).toBeGreaterThanOrEqual(0);
  });

  it("applies churn to last month's shops", () => {
    const churny: Scenario = { name: "slow", newShopsPerMonth: lbl([10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), monthlyChurn: lbl(0.1) };
    const r = project(SIMPLE, churny);
    expect(r[1].shopsLeft).toBe(1);
    expect(r[1].activeShops).toBe(9);
  });

  it("rejects bad inputs", () => {
    expect(() => project(SIMPLE, { ...FLAT, newShopsPerMonth: lbl([1]) })).toThrow();
    expect(() => project(SIMPLE, { ...FLAT, monthlyChurn: lbl(1) })).toThrow();
  });

  it("the venture's expected scenario reaches about 50 paying shops by month 12 (founder's target)", () => {
    const expected = SCENARIOS.find((s) => s.name === "expected")!;
    const s = summarize("expected", project(VENTURE, expected));
    expect(s.payingShopsMonth12).toBe(50);
    expect(s.profitMarginMonth12).toBeGreaterThan(0.5);
  });
});

describe("every assumption is labelled", () => {
  it("each input has a label of measured or assumed and a source", () => {
    const all: Assumption<unknown>[] = [
      VENTURE.pricePerShop, VENTURE.startingCash, VENTURE.firstMonthFree, VENTURE.servicesFeePerNewShop, VENTURE.trainingPerMonth,
      ...VENTURE.variableCosts.map((l) => l.amount), ...VENTURE.fixedCosts.map((l) => l.amount),
      ...SCENARIOS.flatMap((s) => [s.newShopsPerMonth, s.monthlyChurn]),
    ];
    for (const a of all) {
      expect(["measured", "assumed"]).toContain(a.label);
      expect(a.source.length).toBeGreaterThan(5);
    }
  });
});

describe("dilution", () => {
  it("one round with no pool: investor gets raise / post-money", () => {
    const after = priceRound([{ name: "Founder", shares: 1000 }], { investor: "A", preMoney: 4_000_000, raise: 1_000_000, poolPostPct: 0 });
    const own = ownership(after);
    expect(own.A).toBeCloseTo(0.2, 10);
    expect(own.Founder).toBeCloseTo(0.8, 10);
  });

  it("sell 20% then 25%: the founder keeps 60% (each round dilutes what is left)", () => {
    const r1 = priceRound([{ name: "Founder", shares: 1000 }], { investor: "A", preMoney: 4, raise: 1, poolPostPct: 0 });
    const r2 = priceRound(r1, { investor: "B", preMoney: 3, raise: 1, poolPostPct: 0 });
    const own = ownership(r2);
    expect(own.Founder).toBeCloseTo(0.6, 10);
    expect(own.A).toBeCloseTo(0.15, 10);
    expect(own.B).toBeCloseTo(0.25, 10);
  });

  it("a pool made before the round dilutes the founder, not the investor", () => {
    const after = priceRound([{ name: "Founder", shares: 1_000_000 }], { investor: "A", preMoney: 15_000_000, raise: 3_000_000, poolPostPct: 0.1 });
    const own = ownership(after);
    expect(own.A).toBeCloseTo(3 / 18, 10);
    expect(own["Option pool"]).toBeCloseTo(0.1, 10);
    expect(own.Founder).toBeCloseTo(1 - 3 / 18 - 0.1, 10);
  });

  it("the venture's three illustrative rounds leave the founder about 46.9%", () => {
    const tables = capTables();
    expect(tables).toHaveLength(4);
    expect(ownership(tables[1]).Founder).toBeCloseTo(0.7333, 4);
    expect(ownership(tables[2]).Founder).toBeCloseTo(0.5867, 4);
    expect(ownership(tables[3]).Founder).toBeCloseTo(0.4693, 4);
  });

  it("rejects a round with no money", () => {
    expect(() => priceRound([{ name: "Founder", shares: 1 }], { investor: "A", preMoney: 0, raise: 1, poolPostPct: 0 })).toThrow();
  });
});

describe("build or rent (lesson 37.7)", () => {
  it("break-even volume = extra fixed cost / extra contribution per shop", () => {
    expect(WORKERS_PAID_PER_MONTH).toBe(1379.75);
    expect(buildBreakEvenShops(1379.75, 30.17, 8.82)).toBe(65);
    expect(buildBreakEvenShops(1379.75, 50.41, 8.82)).toBe(34);
    expect(buildBreakEvenShops(0, 30.17, 8.82)).toBe(0); // on Workers Free the open stack is cheaper from the first shop
  });
});
