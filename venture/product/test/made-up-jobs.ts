/** Fifty made-up jobs from five made-up shops, for trying the weekly report. No model was called. */
import { listCostUsd, usageRow, type Job, type Outcome, type UsageRow } from "../src/usage.ts";

export const NOW = Date.parse("2026-12-27T12:00:00+05:00");
const DAY = 86_400_000;
const MODEL = "gemini-3.5-flash-lite";
type Bill = [day: number, outcome: Outcome | "waiting"];

const SHOPS: Array<{ id: string; started: string; bills: Bill[]; questions: number; requests: number; runs: number }> = [
  // Keeps coming back: 11 bills, 9 accepted, 2 corrected.
  { id: "made-up-1", started: "2026-11-26", questions: 5, requests: 4, runs: 1, bills: [
    [0, "accepted"], [1, "corrected"], [2, "accepted"], [5, "accepted"], [9, "accepted"], [12, "accepted"],
    [16, "accepted"], [20, "corrected"], [24, "accepted"], [27, "accepted"], [29, "accepted"]] },
  // Starts well, then stops: 6 bills, 4 accepted, 1 corrected, 1 rejected.
  { id: "made-up-2", started: "2026-11-26", questions: 4, requests: 2, runs: 1, bills: [
    [0, "accepted"], [1, "accepted"], [3, "corrected"], [6, "accepted"], [8, "rejected"], [15, "accepted"]] },
  // Slow: 3 bills, only 2 approved, 1 waiting.
  { id: "made-up-3", started: "2026-12-10", questions: 2, requests: 0, runs: 0, bills: [[1, "accepted"], [10, "corrected"], [13, "waiting"]] },
  // New and keen: 5 bills, 4 accepted, 1 corrected.
  { id: "made-up-4", started: "2026-12-10", questions: 4, requests: 2, runs: 0, bills: [
    [0, "accepted"], [2, "accepted"], [4, "corrected"], [8, "accepted"], [11, "accepted"]] },
  // Signed up and never came back.
  { id: "made-up-5", started: "2026-12-17", questions: 0, requests: 0, runs: 0, bills: [] },
];

export function madeUpShops() {
  return SHOPS.map(({ id: companyId, started, bills, questions, requests, runs }) => {
    const startedAt = Date.parse(`${started}T10:00:00+05:00`);
    const rows: UsageRow[] = [];
    const add = (job: Job, name: string, at: number, rest: Partial<UsageRow> & Pick<UsageRow, "work">) =>
      rows.push(usageRow({ usageId: `${name}:${rows.length}`, companyId, correlationId: `${companyId}-${name}`, job, at, ...rest }));
    const call = (job: Job, name: string, at: number, work: "chat" | "read_photo", tokensIn: number, tokensOut: number, itemId: string | null) =>
      add(job, name, at, { work, model: MODEL, tokensIn, tokensOut, itemId, listUsd: listCostUsd(MODEL, { input: tokensIn, output: tokensOut, cached: 0 }) });
    bills.forEach(([day, outcome], n) => {
      const name = `bill-${n}`, at = startedAt + day * DAY + 3_600_000;
      call("bill", name, at, "read_photo", 1500, 400, name);
      for (let i = 1; i <= 3; i++) call("bill", name, at + i * 2000, "chat", 2500, 60, name);
      if (outcome !== "waiting") add("bill", name, at + 600_000, { work: "review", itemId: name, outcome, reviewMinutes: outcome === "accepted" ? 2 : 4 });
    });
    for (let n = 0; n < questions; n++) call("question", `question-${n}`, startedAt + n * DAY, "chat", 2000, 100, null);
    for (let n = 0; n < requests; n++) add("app_request", `request-${n}`, startedAt + n * DAY, { work: "no_model" });
    for (let n = 0; n < runs; n++) add("expiry_run", `run-${n}`, Date.parse("2026-12-01T05:00:00+05:00"), { work: "no_model" });
    return { companyId, startedAt, rows };
  });
}
