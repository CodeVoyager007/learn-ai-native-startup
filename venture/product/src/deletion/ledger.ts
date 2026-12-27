/**
 * The database part of deleting a shop. It works as the account that owns the database, because the app's own
 * roles must never be able to delete a shop. Only the founder's deletion job uses it (workflow.ts).
 */
import { neon } from "@neondatabase/serverless";

/** What must be found outside the database. Phones are used at once and never saved by the job. */
export type ShopPlan = { people: string[]; phones: string[]; conversations: string[]; runs: string[] };
export type Counts = Record<string, unknown>;

export interface DeletionLedger {
  /** Closes the shop, so nobody can use it. Null when there is no such shop. */
  close(companyId: string): Promise<ShopPlan | null>;
  /** Deletes everything at once, keeps the bare record, and answers with counts. Safe to ask twice. */
  erase(companyId: string, outside: Counts): Promise<Counts>;
  /** Rows that still name the shop, by table. */
  left(companyId: string): Promise<Counts>;
}

export class NeonDeletionLedger implements DeletionLedger {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #ask<T>(query: string, params: unknown[]): Promise<T> {
    const [row] = (await this.#sql.query(query, params)) as Array<{ answer: T }>;
    return row.answer;
  }

  close = (companyId: string) => this.#ask<ShopPlan | null>("select close_shop($1) as answer", [companyId]);
  erase = (companyId: string, outside: Counts) =>
    this.#ask<Counts>("select erase_shop($1, $2::jsonb) as answer", [companyId, JSON.stringify(outside)]);
  left = (companyId: string) => this.#ask<Counts>("select shop_rows($1) as answer", [companyId]);
}
