/**
 * Empties the test database. It lives with the tests, so the live Worker holds no code that can do this,
 * and vitest.config.ts refuses the live database before any test starts.
 */
import { neon } from "@neondatabase/serverless";

const TABLES = [
  "refusals",
  "approval_links",
  "proposals",
  "case_records",
  "evidence",
  "audit_log",
  "decisions",
  "intents",
  "postings",
  "bills",
  "stock",
  "linked_numbers",
  "memberships",
  "company_shops",
  "idempotency",
  "events",
  "companies",
];

export async function emptyDatabase(connectionString: string): Promise<void> {
  await neon(connectionString).query(`truncate table ${TABLES.join(", ")} restart identity cascade`);
}
