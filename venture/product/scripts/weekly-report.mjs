// Prints the weekly report from the usage rows. It only reads.
//   node --env-file=.dev.vars scripts/weekly-report.mjs --test-shops demo-company
//   --test-shops is required: the IDs that never count, with commas, or none.
//   --as-of 2027-01-11 gives the report as it would have been at the end of that day in Karachi.
import { neon } from "@neondatabase/serverless";
import { NeonUsageStore } from "../src/usage.ts";
import { reportText, weeklyReport } from "../src/usage-report.ts";

// From venture/docs/first-price.md, 22 December 2026.
const RUPEES_PER_DOLLAR = 275.95;

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const option = (name) => {
  const at = process.argv.indexOf(name);
  return at === -1 ? undefined : process.argv[at + 1];
};
const given = option("--test-shops");
if (!given) throw new Error("say which shops are tests: --test-shops id,id or --test-shops none");
const tests = given === "none" ? [] : given.split(",");
const asOf = option("--as-of");
const now = asOf === undefined ? Date.now() : Date.parse(`${asOf}T23:59:59+05:00`);
if (Number.isNaN(now)) throw new Error("--as-of must be a date such as 2027-01-11");

const shops = await neon(DATABASE_URL).query('select id, "createdAt" as started from auth_organization order by id');
const unknown = tests.filter((id) => !shops.some((shop) => shop.id === id));
if (unknown.length > 0) throw new Error(`no such shop: ${unknown.join(", ")}`);

// Each shop's rows are read as that shop, so the database's own wall still holds here.
const usage = new NeonUsageStore(DATABASE_URL);
const counted = [];
for (const { id, started } of shops) {
  if (!tests.includes(id)) counted.push({ startedAt: new Date(started).getTime(), rows: await usage.list(id) });
}
const madeUp = shops.some(({ id }) => id.startsWith("made-up-"));
console.log(reportText(weeklyReport(counted, now), {
  now, rupeesPerDollar: RUPEES_PER_DOLLAR,
  note: madeUp ? "**Made up.** These shops and jobs were invented to try the report. They say nothing about real shops." : `${tests.length} test shops left out.`,
}));
