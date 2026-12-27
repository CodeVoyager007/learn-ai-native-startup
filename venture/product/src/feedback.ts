/**
 * Pilot feedback (step 26). The founder writes each item down with scripts/feedback.mjs, in their own
 * words. An item with an email, a link or a long number is refused. Code can't spot a name, so the
 * founder leaves names out.
 */
import { neon } from "@neondatabase/serverless";
import { z } from "zod";
import { AS_LEDGER } from "./neon-roles.ts";
import { correlationOf } from "./usage.ts";

export const KINDS = ["bug", "request", "praise", "confusion"] as const;

const CONTACT = /@|https?:|www\.|\d(?:[\s().+-]*\d){6,}/i;
const Item = z.strictObject({
  kind: z.enum(KINDS),
  /** True when the founder asked first. Only an unprompted request counts in the evidence rule (venture/docs/scope.md). */
  prompted: z.boolean(),
  /** The job it is about, from its usage row or the log. */
  correlationId: z.string().regex(/^[0-9a-f]{32}$/).nullable(),
  note: z.string().trim().min(5).max(300).refine((note) => !CONTACT.test(note), "leave out emails, links and phone numbers"),
  at: z.number().int().positive(),
});
export type FeedbackItem = z.infer<typeof Item>;

export const parseFeedback = (input: unknown): FeedbackItem => Item.parse(input);

export class NeonFeedbackStore {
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

  /** The same words about the same job are kept once, so a repeated command changes nothing. False when it was already there. */
  async add(companyId: string, input: FeedbackItem): Promise<boolean> {
    const item = parseFeedback(input);
    const id = await correlationOf("feedback", companyId, item.kind, item.correlationId ?? "", item.note);
    const added = await this.#run(companyId,
      `insert into feedback (company_id, feedback_id, kind, prompted, correlation_id, note, at) values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (company_id, feedback_id) do nothing returning feedback_id`,
      [companyId, id, item.kind, item.prompted, item.correlationId, item.note, item.at]);
    return added.length === 1;
  }

  async list(companyId: string): Promise<FeedbackItem[]> {
    const rows = await this.#run(companyId,
      `select kind, prompted, correlation_id as "correlationId", note, at from feedback where company_id = $1 order by at, feedback_id`, [companyId]);
    return rows.map(parseFeedback);
  }
}

/** One week of feedback to read. Shops are numbered, never named. */
export function feedbackText(shops: ReadonlyArray<readonly FeedbackItem[]>, from: number, to: number): string {
  const day = (at: number) => new Date(at + 5 * 3_600_000).toISOString().slice(0, 10);
  const items = shops.flatMap((list, n) => list.filter(({ at }) => at >= from && at <= to).map((item) => ({ ...item, shop: n + 1 })));
  const counts = KINDS.map((kind) => `${items.filter((item) => item.kind === kind).length} ${kind}`).join(", ");
  return [
    `# Feedback, ${day(from)} to ${day(to)}`, "",
    items.length === 0 ? "No feedback was written down." : `${items.length} in all: ${counts}.`,
    ...(items.length === 0 ? [] : ["", "| Day | Shop | Kind | Asked first? | Job | What they said, in our words |", "| --- | --- | --- | --- | --- | --- |"]),
    ...items.map(({ at, shop, kind, prompted, correlationId, note }) =>
      `| ${day(at)} | ${shop} | ${kind} | ${prompted ? "yes" : "no"} | ${correlationId ?? ""} | ${note.replace(/\s+/g, " ").replaceAll("|", "/")} |`),
    "",
  ].join("\n");
}
