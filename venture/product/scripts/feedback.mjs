// Writes down what a pilot shop told the founder, or lists a week of it.
//   node --env-file=.dev.vars scripts/feedback.mjs add --shop SHOP-ID --kind confusion --asked no --note "Did not find the approve button"
//     --kind is bug, request, praise or confusion. --asked yes means the founder brought it up first.
//     --job is the job's ID, when it is about one job. Never write a name, a shop's name or a number.
//   node --env-file=.dev.vars scripts/feedback.mjs week --test-shops demo-company --as-of 2027-01-11
//     lists the 7 days up to the end of that day in Karachi. It only reads.
import { neon } from "@neondatabase/serverless";
import { feedbackText, NeonFeedbackStore, parseFeedback } from "../src/feedback.ts";

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const option = (name) => {
  const at = process.argv.indexOf(name);
  return at === -1 ? undefined : process.argv[at + 1];
};
const store = new NeonFeedbackStore(DATABASE_URL);
const shops = (await neon(DATABASE_URL).query('select id from auth_organization order by "createdAt", id')).map(({ id }) => id);

if (process.argv[2] === "add") {
  const asked = option("--asked");
  if (asked !== "yes" && asked !== "no") throw new Error("say who brought it up: --asked yes or --asked no");
  const shop = option("--shop");
  if (!shops.includes(shop)) throw new Error("no such shop");
  const item = parseFeedback({
    kind: option("--kind"), prompted: asked === "yes", correlationId: option("--job") ?? null, note: option("--note"), at: Date.now(),
  });
  console.log(await store.add(shop, item) ? "Written down." : "Already written down. Nothing changed.");
} else if (process.argv[2] === "week") {
  const given = option("--test-shops");
  if (!given) throw new Error("say which shops are tests: --test-shops id,id or --test-shops none");
  const tests = given === "none" ? [] : given.split(",");
  if (tests.some((id) => !shops.includes(id))) throw new Error("no such test shop");
  const asOf = option("--as-of");
  const to = asOf === undefined ? Date.now() : Date.parse(`${asOf}T23:59:59+05:00`);
  if (Number.isNaN(to)) throw new Error("--as-of must be a date such as 2027-01-11");
  const counted = [];
  for (const id of shops) if (!tests.includes(id)) counted.push(await store.list(id));
  console.log(feedbackText(counted, to - 7 * 86_400_000 + 1000, to));
} else throw new Error("say add or week");
