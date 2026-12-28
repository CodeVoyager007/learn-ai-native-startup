/**
 * The weekly report, computed from usage rows only (step 25). What each word means is in
 * venture/docs/metrics.md. It writes "2 of 4", never a percentage alone, and names no shop.
 */
import type { UsageRow } from "./usage.ts";

export type ShopUsage = { startedAt: number; rows: readonly UsageRow[] };
type Share = { yes: number; of: number };
export type WeeklyReport = {
  shops: number;
  activeShops: number;
  activated: Share;
  day7: Share;
  day30: Share;
  /** One line for each week in which shops started; weeks[n] is whether they sent a bill in their week n + 1. */
  cohorts: Array<{ week: string; shops: number; weeks: Share[] }>;
  jobs: Record<string, number>;
  totalJobs: number;
  modelCalls: number;
  failedCalls: number;
  tokensIn: number;
  tokensOut: number;
  paidUsd: number;
  listUsd: number;
  /** Calls to a model we have no price for, so the list cost leaves them out. */
  unpricedCalls: number;
  billsSent: number;
  billsWithoutDraft: number;
  acceptedWithoutCorrection: Share;
  corrected: number;
  rejected: number;
  waiting: number;
  medianReviewMinutes: number | null;
  quietShops: number;
  /** Calls to a model in the last 7 days: which worker, model, kind of work and kind of data. */
  routes: Array<{ worker: string; model: string; work: string; dataClass: string; calls: number; failed: number; listUsd: number }>;
};

const DAY = 86_400_000;
const WEEKS = 5;
const share = (answers: boolean[]): Share => ({ yes: answers.filter(Boolean).length, of: answers.length });
const inRange = (times: number[], from: number, to: number) => times.some((at) => at >= from && at < to);

/** The Monday of that week in Karachi, which has no summer time. */
export function weekOf(at: number): string {
  const local = new Date(at + 5 * 3_600_000);
  local.setUTCDate(local.getUTCDate() - ((local.getUTCDay() + 6) % 7));
  return local.toISOString().slice(0, 10);
}

/** When each bill job began: the first row of its ID. A bill counts as sent even if it could not be read. */
function billsSent(rows: readonly UsageRow[]): number[] {
  const first = new Map<string, number>();
  for (const { job, work, correlationId, at } of rows) {
    if (job === "bill" && work !== "review") first.set(correlationId, Math.min(at, first.get(correlationId) ?? at));
  }
  return [...first.values()];
}

function routesOf(calls: readonly UsageRow[]): WeeklyReport["routes"] {
  const groups = Map.groupBy(calls, (r) => JSON.stringify([r.worker ?? "before step 29", r.model ?? "unknown", r.work, r.dataClass ?? "not noted"]));
  return [...groups].sort(([x], [y]) => x.localeCompare(y)).map(([key, rows]) => {
    const [worker, model, work, dataClass] = JSON.parse(key) as string[];
    return { worker, model, work, dataClass, calls: rows.length, failed: rows.filter((r) => r.failed).length, listUsd: rows.reduce((sum, r) => sum + (r.listUsd ?? 0), 0) };
  });
}

export function weeklyReport(all: readonly ShopUsage[], now: number): WeeklyReport {
  const shops = all.filter((shop) => shop.startedAt <= now).map((shop) => {
    const rows = shop.rows.filter((row) => row.at <= now);
    const approvedAt = rows.filter((r) => r.job === "bill" && r.work === "review" && r.outcome !== "rejected").map((r) => r.at);
    return { startedAt: shop.startedAt, rows, bills: billsSent(rows), approvedAt };
  });
  const rows = shops.flatMap((shop) => shop.rows);
  const calls = rows.filter((row) => row.work === "chat" || row.work === "read_photo" || row.work === "embed");
  const reviews = rows.filter((row) => row.job === "bill" && row.work === "review");

  // Two shops can never share an ID, so the shop is part of the key only to be safe.
  const jobs = new Map<string, string>();
  for (const row of rows) {
    // The request that started a monthly run belongs to that run's job.
    const key = `${row.companyId}:${row.correlationId}`;
    if (row.work !== "review" && (row.job !== "app_request" || !jobs.has(key))) jobs.set(key, row.job);
  }
  const kinds: Record<string, number> = {};
  for (const kind of jobs.values()) kinds[kind] = (kinds[kind] ?? 0) + 1;

  const billJobs = Map.groupBy(rows.filter((r) => r.job === "bill" && r.work !== "review"), (r) => `${r.companyId}:${r.correlationId}`);
  const withoutDraft = [...billJobs.values()].filter((job) => job.every((r) => r.itemId === null)).length;
  const minutes = reviews.flatMap((r) => (r.reviewMinutes === null ? [] : [r.reviewMinutes])).sort((x, y) => x - y);
  const count = (outcome: string) => reviews.filter((r) => r.outcome === outcome).length;
  const sum = (pick: (row: UsageRow) => number) => calls.reduce((total, row) => total + pick(row), 0);
  /** Did it send a bill in the 7 days before that day? Only shops that reached the day are counted. */
  const onDay = (day: number) =>
    share(shops.filter((s) => now >= s.startedAt + day * DAY).map((s) => inRange(s.bills, s.startedAt + (day - 7) * DAY, s.startedAt + day * DAY)));

  return {
    shops: shops.length,
    activeShops: shops.filter((s) => inRange(s.bills, now - 7 * DAY, now + 1)).length,
    activated: share(shops.map((s) => s.approvedAt.filter((at) => at < s.startedAt + 14 * DAY).length >= 3)),
    day7: onDay(7),
    day30: onDay(30),
    cohorts: [...Map.groupBy(shops, (s) => weekOf(s.startedAt))].sort(([x], [y]) => x.localeCompare(y)).map(([week, group]) => ({
      week, shops: group.length,
      weeks: Array.from({ length: WEEKS }, (_, n) =>
        share(group.filter((s) => now >= s.startedAt + (n + 1) * 7 * DAY)
          .map((s) => inRange(s.bills, s.startedAt + n * 7 * DAY, s.startedAt + (n + 1) * 7 * DAY)))),
    })),
    jobs: kinds,
    totalJobs: jobs.size,
    modelCalls: calls.length,
    failedCalls: calls.filter((r) => r.failed).length,
    tokensIn: sum((r) => r.tokensIn),
    tokensOut: sum((r) => r.tokensOut),
    paidUsd: sum((r) => r.paidUsd),
    listUsd: sum((r) => r.listUsd ?? 0),
    unpricedCalls: calls.filter((r) => r.listUsd === null).length,
    billsSent: billJobs.size,
    billsWithoutDraft: withoutDraft,
    acceptedWithoutCorrection: { yes: count("accepted"), of: reviews.length },
    corrected: count("corrected"),
    rejected: count("rejected"),
    waiting: billJobs.size - withoutDraft - reviews.length,
    medianReviewMinutes: minutes.length === 0 ? null : (minutes[(minutes.length - 1) >> 1] + minutes[minutes.length >> 1]) / 2,
    routes: routesOf(calls.filter((r) => r.at > now - 7 * DAY)),
    quietShops: shops.filter((s) => now >= s.startedAt + 14 * DAY && !inRange(s.bills, now - 7 * DAY, now + 1)).length,
  };
}

const JOB_NAMES: Record<string, string> = {
  bill: "bills", question: "questions on WhatsApp", app_request: "requests from an AI app", expiry_run: "monthly runs", return: "returns", document: "documents made searchable",
};
const say = ({ yes, of }: Share) => (of === 0 ? "too early" : `${yes} of ${of}`);

export function reportText(report: WeeklyReport, about: { now: number; rupeesPerDollar: number; note: string }): string {
  const day = new Date(about.now + 5 * 3_600_000).toISOString().slice(0, 10);
  const rupees = (usd: number) => `Rs ${(usd * about.rupeesPerDollar).toFixed(2)}`;
  const perJob = (usd: number) => rupees(report.totalJobs === 0 ? 0 : usd / report.totalJobs);
  const kinds = Object.entries(report.jobs).sort(([x], [y]) => x.localeCompare(y)).map(([kind, n]) => `${n} ${JOB_NAMES[kind] ?? kind}`);
  return [
    `# Weekly report, ${day}`, "", about.note, "",
    "| Measure | Result | Target |", "| --- | --- | --- |",
    `| Shops that sent a bill in the last 7 days | ${say({ yes: report.activeShops, of: report.shops })} | |`,
    `| Activated: 3 bills approved in the first 14 days | ${say(report.activated)} | Every pilot shop |`,
    `| Day 7: sent a bill in the 7 days before | ${say(report.day7)} | Every pilot shop |`,
    `| Day 30: the same | ${say(report.day30)} | Every pilot shop |`,
    `| Bills accepted without correction | ${say(report.acceptedWithoutCorrection)} | 80 percent |`,
    `| Jobs | ${report.totalJobs}${kinds.length > 0 ? ` (${kinds.join(", ")})` : ""} | |`,
    `| Cost per job, paid | ${perJob(report.paidUsd)} | |`,
    `| Cost per job, if we were on Google's paid plan | ${perJob(report.listUsd)} | |`, "",
    `- Bills: ${report.billsSent} sent, ${report.billsWithoutDraft} made no draft. ${report.acceptedWithoutCorrection.yes} accepted, ${report.corrected} corrected, ${report.rejected} rejected, ${report.waiting} waiting.`,
    `- Verified autonomy: ${say({ yes: report.acceptedWithoutCorrection.yes, of: report.billsSent })}. Of every bill sent, the ones accepted without correction. A failed or waiting bill stays in the count.`,
    `- Time to decide on a bill, middle value: ${report.medianReviewMinutes === null ? "not known" : `${report.medianReviewMinutes} minutes`}. Rough: from opening the page to deciding.`,
    `- Model calls: ${report.modelCalls}, ${report.failedCalls} failed. ${report.tokensIn} tokens in, ${report.tokensOut} out.${report.unpricedCalls > 0 ? ` ${report.unpricedCalls} have no price, so the cost is too low.` : ""}`,
    `- Stop rule: ${report.quietShops === 0 ? "no shop past its second week has gone 7 days without a bill." : `${report.quietShops} past the second week sent no bill for 7 days. Go and talk to them.`}`,
    "", "## Did they come back?", "", "Shops that sent a bill in each week after they started.", "",
    `| Started in the week of | Shops | ${Array.from({ length: WEEKS }, (_, n) => `Week ${n + 1}`).join(" | ")} |`,
    `| --- | --- |${" --- |".repeat(WEEKS)}`,
    ...report.cohorts.map(({ week, shops, weeks }) => `| ${week} | ${shops} | ${weeks.map(say).join(" | ")} |`),
    "", "## Which model saw what, last 7 days", "",
    "| Worker | Model | Work | Data | Calls | Failed | Cost on the paid plan |", "| --- | --- | --- | --- | --- | --- | --- |",
    ...report.routes.map((r) => `| ${r.worker} | ${r.model} | ${r.work} | ${r.dataClass} | ${r.calls} | ${r.failed} | ${rupees(r.listUsd)} |`),
    "", "Switches to another model: none. By our policy we wait and tell the shop.",
    "", `Rs ${about.rupeesPerDollar} for a dollar. Reminders, money received and introductions are not in these rows: the founder writes them down.`, "",
  ].join("\n");
}
