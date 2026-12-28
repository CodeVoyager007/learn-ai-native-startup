// Applies SQL migration files to the Neon dev branch named by DATABASE_URL.
// Run from venture/product after loading .dev.vars in the shell.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";

const here = dirname(fileURLToPath(import.meta.url));
const productDir = resolve(here, "..");
const migrationsDir = join(productDir, "migrations");
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const requested = process.argv.slice(2);
const files = requested.length > 0
  ? requested
  : readdirSync(migrationsDir).filter((name) => name.endsWith(".sql")).sort();

function splitStatements(sqlText) {
  const statements = [];
  let current = [];
  for (const line of sqlText.split(/\r?\n/)) {
    if (line.trimStart().startsWith("--")) continue;
    current.push(line);
    if (line.trimEnd().endsWith(";")) {
      const joined = current.join("\n").trim();
      const withoutSemicolon = joined.replace(/;\s*$/, "").trim();
      if (withoutSemicolon.length > 0) statements.push(withoutSemicolon);
      current = [];
    }
  }
  const tail = current.join("\n").trim();
  if (tail.length > 0) statements.push(tail);
  return statements;
}

const tables = [
  "companies",
  "company_shops",
  "memberships",
  "linked_numbers",
  "stock",
  "bills",
  "postings",
  "idempotency",
  "decisions",
  "intents",
  "audit_log",
  "evidence",
  "case_records",
  "proposals",
  "approval_links",
  "refusals",
  "events",
  "expiry_runs",
  "matters",
  "return_drafts",
  "outbox",
  "handled_events",
  "usage",
  "feedback",
  "access_log",
  "access_reviews",
  "shop_deletions",
  "worker_states",
  "api_keys",
  "documents",
  "passages",
  "knowledge_passages",
  "whatsapp_link_codes",
  "auth_user",
  "auth_session",
  "auth_account",
  "auth_verification",
  "auth_organization",
  "auth_member",
  "auth_invitation",
  "auth_rate_limit",
  "auth_jwks",
  "auth_oauth_client",
  "auth_oauth_resource",
  "auth_oauth_client_resource",
  "auth_oauth_refresh_token",
  "auth_oauth_access_token",
  "auth_oauth_consent",
  "auth_oauth_client_assertion",
];

const sql = neon(connectionString);

for (const file of files) {
  const path = join(migrationsDir, file);
  const statements = splitStatements(readFileSync(path, "utf8"));
  console.log(`Applying ${file}: ${statements.length} statements`);
  await sql.transaction((txn) => statements.map((statement) => txn.query(statement)));
  console.log(`Applied ${file}`);
}

const rows = await sql.query(
  `select c.relname as table_name,
          c.relrowsecurity as rls_enabled,
          c.relforcerowsecurity as rls_forced,
          (select count(*)::int from pg_policies p
             where p.schemaname = 'public' and p.tablename = c.relname) as policies
     from pg_class c
     join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r' and c.relname = any($1::text[])
    order by c.relname`,
  [tables],
);

console.log(`Tables (${rows.length}):`);
for (const row of rows) {
  console.log(
    `  ${row.table_name}  rls=${row.rls_enabled}  forced=${row.rls_forced}  policies=${row.policies}`,
  );
}
const allForced = rows.length === tables.length && rows.every((row) => row.rls_forced && row.rls_enabled);
console.log(`All ${tables.length} tables present with RLS enabled and forced: ${allForced}`);
