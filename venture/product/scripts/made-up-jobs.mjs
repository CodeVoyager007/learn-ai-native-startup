// Puts the fifty made-up jobs of step 25 in an EMPTY test database, to try the weekly report.
//   node --env-file=$HOME/.expiry-test.env scripts/made-up-jobs.mjs
// It refuses a database that holds any other shop or any person, so it can never run on the live one.
import { neon } from "@neondatabase/serverless";
import { NeonUsageStore } from "../src/usage.ts";
import { madeUpShops } from "../test/made-up-jobs.ts";

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const sql = neon(DATABASE_URL);
const [{ others, people }] = await sql.query(
  "select (select count(*)::int from companies where company_id not like 'made-up-%') as others, (select count(*)::int from auth_user) as people",
);
if (others > 0 || people > 0) throw new Error("this database holds other shops or people. Nothing was written.");

const usage = new NeonUsageStore(DATABASE_URL);
let written = 0;
for (const { companyId, startedAt, rows } of madeUpShops()) {
  await sql.query(
    'insert into auth_organization (id, name, slug, "createdAt") values ($1, $2, $1, $3) on conflict (id) do nothing',
    [companyId, `${companyId} (made-up)`, new Date(startedAt)],
  );
  await usage.add(companyId, rows);
  written += (await usage.list(companyId)).length;
}
console.log(`The made-up shops now hold ${written} usage rows.`);
