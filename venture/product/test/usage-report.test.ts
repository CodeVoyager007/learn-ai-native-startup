/** Step 25: the weekly report. The expected numbers were counted by hand from made-up-jobs.ts. */
import { describe, expect, it } from "vitest";
import { usageRow } from "../src/usage.ts";
import { reportText, weekOf, weeklyReport } from "../src/usage-report.ts";
import { madeUpShops, NOW } from "./made-up-jobs.ts";

const DAY = 86_400_000;
const report = weeklyReport(madeUpShops(), NOW);

describe("step 25: the weekly report on fifty made-up jobs", () => {
  it("counts jobs, not rows", () => {
    expect(report.totalJobs).toBe(50);
    expect(report.jobs).toEqual({ bill: 25, question: 15, app_request: 8, expiry_run: 2 });
    expect(report.modelCalls).toBe(25 * 4 + 15);
  });

  it("counts who activated and who came back", () => {
    expect(report.activated).toEqual({ yes: 3, of: 5 });
    expect(report.day7).toEqual({ yes: 4, of: 5 });
    expect(report.day30).toEqual({ yes: 1, of: 2 });
    expect(report.activeShops).toBe(3);
    // Started 26 November and quiet since 11 December. The shop that never began is only 10 days old.
    expect(report.quietShops).toBe(1);
    const no = { yes: 0, of: 0 };
    expect(report.cohorts).toEqual([
      { week: "2026-11-23", shops: 2, weeks: [{ yes: 2, of: 2 }, { yes: 2, of: 2 }, { yes: 2, of: 2 }, { yes: 1, of: 2 }, no] },
      { week: "2026-12-07", shops: 2, weeks: [{ yes: 2, of: 2 }, { yes: 2, of: 2 }, no, no, no] },
      { week: "2026-12-14", shops: 1, weeks: [{ yes: 0, of: 1 }, no, no, no, no] },
    ]);
  });

  it("counts how often a person had to correct it", () => {
    expect(report).toMatchObject({ acceptedWithoutCorrection: { yes: 18, of: 24 }, corrected: 5, rejected: 1, waiting: 1, billsWithoutDraft: 0, medianReviewMinutes: 2 });
  });

  it("adds up the cost", () => {
    expect(report.tokensIn).toBe(25 * 9000 + 15 * 2000);
    expect(report.tokensOut).toBe(25 * 580 + 15 * 100);
    expect(report.listUsd).toBeCloseTo((255_000 * 0.3 + 16_000 * 2.5) / 1_000_000);
    expect(report.paidUsd).toBe(0);
  });

  it("counts the request that started a monthly run as part of the run", () => {
    const base = { companyId: "c", correlationId: "run", at: 1 };
    const request = usageRow({ ...base, usageId: "1", job: "app_request", work: "no_model" });
    const run = usageRow({ ...base, usageId: "2", job: "expiry_run", work: "no_model" });
    for (const rows of [[request, run], [run, request]]) expect(weeklyReport([{ startedAt: 0, rows }], 2).jobs).toEqual({ expiry_run: 1 });
  });

  it("counts a bill that could not be read as sent, and says it made no draft", () => {
    const rows = [usageRow({ companyId: "c", correlationId: "x", usageId: "1", job: "bill", work: "read_photo", at: DAY, failed: true })];
    expect(weeklyReport([{ startedAt: 0, rows }], 7 * DAY)).toMatchObject({ billsSent: 1, billsWithoutDraft: 1, waiting: 0, day7: { yes: 1, of: 1 }, failedCalls: 1 });
  });

  it("writes counts, never a percentage of our shops, and names no shop", () => {
    const text = reportText(report, { now: NOW, rupeesPerDollar: 275.95, note: "Made up." });
    expect(text).toContain("| Bills accepted without correction | 18 of 24 | 80 percent |");
    // The book's rate (36.8) keeps the bill nobody has decided yet.
    expect(text).toContain("- Verified autonomy: 18 of 25.");
    expect(text).toContain("too early");
    expect(text).not.toContain("made-up-");
    expect(text.replace("80 percent", "")).not.toMatch(/percent|%/);
  });

  it("says too early when nothing has happened", () => {
    expect(reportText(weeklyReport([], NOW), { now: NOW, rupeesPerDollar: 1, note: "" })).toContain("| Bills accepted without correction | too early |");
  });

  it("starts a week on Monday in Karachi", () => {
    expect(weekOf(Date.parse("2026-12-27T23:59:00+05:00"))).toBe("2026-12-21");
    expect(weekOf(Date.parse("2026-12-28T00:01:00+05:00"))).toBe("2026-12-28");
  });
});
