/**
 * The owner's view of who did what, and the monthly check of who has access (step 33). The database
 * writes the access log itself (migration 0007), so nothing here can add, change or delete an entry.
 */
import { neon } from "@neondatabase/serverless";
import type { Role } from "../dsor/types.ts";
import type { Approver } from "../search/approvers.ts";
import { AS_LEDGER } from "../neon-roles.ts";

export type AccessEntry = { at: number; actor: string | null; action: string; subject: string | null; detail: string | null };
/** From the ledger's own decisions, not a second copy of them. */
export type RecordEntry = { at: number; actor: string; op: string; outcome: string; bill: BillName | null };
export type BillName = { invoiceNumber: string | null; distributor: string | null };
export type Holder = { userId: string; role: Role };
export type Confirmation = { at: number; by: string };

export interface AccessStore {
  /** Newest first. */
  log(companyId: string, limit: number): Promise<{ access: AccessEntry[]; records: RecordEntry[] }>;
  confirmation(companyId: string, period: string): Promise<Confirmation | null>;
  /** False when the list no longer matches who has access now. Confirming twice keeps the first. */
  confirm(companyId: string, period: string, by: string, people: readonly Holder[]): Promise<boolean>;
  /** Who can approve in this shop now, by name. */
  approvers(companyId: string): Promise<Approver[]>;
  /** Deletes sign-in data that has run out, for every company, and says how many of each. */
  forgetExpired(): Promise<Record<string, number>>;
}

type Row = Record<string, unknown>;
const text = (value: unknown) => (value === null ? null : String(value));

export class NeonAccessStore implements AccessStore {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(companyId: string, ...queries: Array<[string, unknown[]]>): Promise<Row[][]> {
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER),
      txn.query("select set_config('app.company_id', $1::text, true)", [companyId]),
      ...queries.map(([query, params]) => txn.query(query, params)),
    ]);
    return results.slice(2) as Row[][];
  }

  async log(companyId: string, limit: number) {
    const [access, records] = await this.#run(companyId,
      ["select extract(epoch from at) * 1000 as at, actor, action, subject, detail from access_log where company_id = $1 order by ord desc limit $2", [companyId, limit]],
      [`select d.at, d.subject as actor, d.op, d.outcome, b.bill->>'invoiceNumber' as invoice, b.bill->>'distributor' as distributor
          from decisions d left join proposals p on p.proposal_id = d.proposal_id and p.company_id = d.company_id
          left join lateral (select coalesce(p.record->'confirmed'->'bill', p.record->'draft') as bill) b on true
         where d.company_id = $1 order by d.ord desc limit $2`, [companyId, limit]]);
    return {
      access: access.map((r) => ({ at: Number(r.at), actor: text(r.actor), action: String(r.action), subject: text(r.subject), detail: text(r.detail) })),
      records: records.map((r) => ({
        at: Number(r.at), actor: String(r.actor), op: String(r.op), outcome: String(r.outcome),
        bill: r.invoice === null && r.distributor === null ? null : { invoiceNumber: text(r.invoice), distributor: text(r.distributor) },
      })),
    };
  }

  async confirmation(companyId: string, period: string): Promise<Confirmation | null> {
    const [[row]] = await this.#run(companyId,
      ["select extract(epoch from confirmed_at) * 1000 as at, confirmed_by from access_reviews where company_id = $1 and period = $2", [companyId, period]]);
    return row === undefined ? null : { at: Number(row.at), by: String(row.confirmed_by) };
  }

  async confirm(companyId: string, period: string, by: string, people: readonly Holder[]): Promise<boolean> {
    const shown = JSON.stringify(Object.fromEntries(people.map(({ userId, role }) => [userId, role])));
    // The database compares the list with who has access at that moment.
    const [, same] = await this.#run(companyId,
      [`insert into access_reviews (company_id, period, confirmed_by, people)
        select $1, $2, $3, m.people from (select jsonb_object_agg(subject, role) as people from memberships where company_id = $1 and status = 'active') m
         where m.people = $4::jsonb on conflict (company_id, period) do nothing`, [companyId, period, by, shown]],
      ["select 1 from access_reviews where company_id = $1 and period = $2 and people = $3::jsonb", [companyId, period, shown]]);
    return same.length === 1;
  }

  async approvers(companyId: string): Promise<Approver[]> {
    const [rows] = await this.#run(companyId, ["select name, role from shop_approvers()", []]);
    return rows.map((r) => ({ name: String(r.name), role: r.role as Approver["role"] }));
  }

  async forgetExpired(): Promise<Record<string, number>> {
    const [[row]] = await this.#run("", ["select forget_expired() as counts", []]);
    return row.counts as Record<string, number>;
  }
}
