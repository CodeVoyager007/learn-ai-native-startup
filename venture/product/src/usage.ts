/**
 * Usage rows: what each job used, and whether a person had to correct it (step 25).
 * One job has one correlation ID. Each model call writes one row, a job that calls no model
 * writes one, and a person's decision writes one. Every row has a fixed ID, so writing it again
 * changes nothing. A row never holds a medicine, a batch, a name, a number or a message ID.
 */
import { neon } from "@neondatabase/serverless";
import { sha256Hex } from "./dsor/canonical.ts";
import { AS_LEDGER } from "./neon-roles.ts";

export type Job = "bill" | "question" | "return" | "expiry_run" | "app_request" | "document";
export type Work = "read_photo" | "chat" | "embed" | "no_model" | "review";
export type Outcome = "accepted" | "corrected" | "rejected";
export type UsageRow = {
  usageId: string;
  companyId: string;
  correlationId: string;
  job: Job;
  /** The bill, return or run the job made, when it made one. */
  itemId: string | null;
  work: Work;
  model: string | null;
  tokensIn: number;
  tokensOut: number;
  /** What the call costs on Google's paid plan. Null when we have no price for the model. */
  listUsd: number | null;
  paidUsd: number;
  failed: boolean;
  outcome: Outcome | null;
  /** From opening the page to deciding, at most an hour. A rough measure. */
  reviewMinutes: number | null;
  /** Which of our workers did it, and what kind of data went to a model. Null for a person's own AI app or software. */
  worker: string | null;
  workerVersion: number | null;
  dataClass: string | null;
  at: number;
};
/** What one call to a model used. */
export type CallUsage = { model: string; tokensIn: number; tokensOut: number; listUsd: number | null };

export interface UsageStore {
  /** Safe to repeat. */
  add(companyId: string, rows: readonly UsageRow[]): Promise<void>;
  list(companyId: string): Promise<UsageRow[]>;
}

/** US dollars for a million tokens on the paid plan, checked 27 December 2026. */
const PRICES: Record<string, { input: number; cached: number; output: number }> = {
  "gemini-3.5-flash-lite": { input: 0.3, cached: 0.03, output: 2.5 },
};
/** We are on Google's free plan. Change this when the founder changes the plan. */
export const PAID_PLAN = false;

/** input counts every token sent, cached ones too. */
export function listCostUsd(model: string, tokens: { input: number; output: number; cached: number }): number | null {
  const price = PRICES[model];
  if (price === undefined) return null;
  return ((tokens.input - tokens.cached) * price.input + tokens.cached * price.cached + tokens.output * price.output) / 1_000_000;
}

/** An ID that is the same each time for the same job, and does not show what it was made from. */
export async function correlationOf(...parts: string[]): Promise<string> {
  return (await sha256Hex(JSON.stringify(parts))).replace(/^sha256:/, "").slice(0, 32);
}
export const runCorrelation = (runId: string) => correlationOf("expiry_run", runId);

type Given = Pick<UsageRow, "usageId" | "companyId" | "correlationId" | "job" | "work" | "at"> & Partial<UsageRow>;
export function usageRow(given: Given): UsageRow {
  const row = {
    itemId: null, model: null, tokensIn: 0, tokensOut: 0, listUsd: given.model ? null : 0, failed: false, outcome: null, reviewMinutes: null, worker: null, workerVersion: null, dataClass: null, ...given,
  };
  return { ...row, paidUsd: PAID_PLAN ? (row.listUsd ?? 0) : 0 };
}

/** A change to any of these can hurt a patient, so it counts as a correction. A price does not (venture/docs/metrics.md). */
const COUNTED = new Set(["medicine", "expiry", "batch", "quantity"]);
export const outcomeOf = (corrections: ReadonlyArray<{ field: string }>): Outcome =>
  corrections.some(({ field }) => COUNTED.has(field)) ? "corrected" : "accepted";

/** Stops a row that names another company before it reaches any store. */
export function assertOwnRows(companyId: string, rows: readonly UsageRow[]): void {
  if (rows.some((row) => row.companyId !== companyId)) throw new Error("a usage row names another company");
}

const COLUMNS = `usage_id text, company_id text, correlation_id text, job text, item_id text, work text, model text,
  tokens_in integer, tokens_out integer, list_usd double precision, paid_usd double precision, failed boolean,
  outcome text, review_minutes double precision, worker text, worker_version integer, data_class text, at double precision`;
const NAMES = COLUMNS.split(",").map((column) => column.trim().split(/\s+/)[0]);
const snake = (key: string) => key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
const camel = (key: string) => key.replace(/_([a-z])/g, (_, letter: string) => letter.toUpperCase());

export class NeonUsageStore implements UsageStore {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(companyId: string, text: string, params: unknown[]): Promise<Record<string, unknown>[]> {
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER),
      txn.query("select set_config('app.company_id', $1::text, true)", [companyId]),
      txn.query(text, params),
    ]);
    return results[2] as Record<string, unknown>[];
  }

  async add(companyId: string, rows: readonly UsageRow[]): Promise<void> {
    assertOwnRows(companyId, rows);
    if (rows.length === 0) return;
    const json = JSON.stringify(rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [snake(key), value]))));
    await this.#run(companyId,
      `insert into usage (${NAMES.join(", ")}) select ${NAMES.join(", ")} from jsonb_to_recordset($1::jsonb) as r(${COLUMNS})
       on conflict (company_id, usage_id) do nothing`, [json]);
  }

  async list(companyId: string): Promise<UsageRow[]> {
    const rows = await this.#run(companyId, `select ${NAMES.join(", ")} from usage where company_id = $1 order by at, usage_id`, [companyId]);
    return rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [camel(key), value])) as unknown as UsageRow);
  }
}
