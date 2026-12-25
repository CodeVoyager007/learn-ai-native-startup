// Helps run the expiry return process for one made-up company on the Neon dev branch.
//   node --env-file=.dev.vars scripts/demo-run.mjs seed    adds the made-up shop, stock and bill
//   node --env-file=.dev.vars scripts/demo-run.mjs join you@example.com   makes that signed-up account an owner of it
//   node --env-file=.dev.vars scripts/demo-run.mjs links   prints fresh 24-hour review links for that owner
//   node --env-file=.dev.vars scripts/demo-run.mjs case    prints the case file
import { neon } from "@neondatabase/serverless";
import { addDays } from "../src/dates.ts";
import { NativeNeonAdapter } from "../src/dsor/native-neon-adapter.ts";
import { matterIdOf } from "../src/expiry-run/case-file.ts";
import { NeonRunStore } from "../src/expiry-run/neon-run-store.ts";
import { surfaceReturnDrafts } from "../src/expiry-run/owner-review.ts";
import { requireExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { karachiDate } from "../src/expiry-run/schedule.ts";
import { expiryRunId } from "../src/expiry-run/starter.ts";
import { cloudflareInstanceId } from "../src/expiry-run/workflow-id.ts";

const COMPANY = "demo-company";
const SHOP = "demo-shop";
const OWNER = "demo-owner";
const tenant = {
  companyId: COMPANY, shopId: SHOP, subject: OWNER, role: "owner", auth: { method: "linked_number", detail: "demo script" },
};

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const today = karachiDate(Date.now());

async function seed() {
  const adapter = new NativeNeonAdapter({ connectionString: DATABASE_URL });
  if ((await adapter.getCompany(COMPANY)) !== undefined) {
    console.log("The made-up company is already there. Nothing was changed.");
  } else {
    const row = (batch, days, quantity) => ({
      medicine: `Medicine ${batch} (made-up)`, batch, expiry: addDays(today, days), quantity, unitPricePkr: "45.00", shopId: SHOP,
    });
    await adapter.seedCompany({
      companyId: COMPANY,
      shops: [{ shopId: SHOP }],
      memberships: [{ subject: OWNER, role: "owner", shopIds: [SHOP] }],
      linkedNumbers: [],
      stock: [row("DEMO-OLD", -5, 3), row("DEMO-LATE", 60, 9)],
    });
    await adapter.executePostConfirmedBill(tenant, {
      intentId: "demo-intent-1", decisionId: "demo-decision-1", billKey: "demo-bill-1", asOf: today, evidenceId: null,
      bill: {
        distributor: "Demo Distributor (made-up)", invoiceNumber: "INV-DEMO-1", billDate: today,
        lines: [{ lineNo: 1, medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: addDays(today, 20), quantity: 6, unitPricePkr: "45.00" }],
      },
    });
    // The Neon tests empty the ledger but not the sign-in tables. This copies any members back.
    const sql = neon(DATABASE_URL);
    await sql.query("update auth_member set role = role where \"organizationId\" = $1", [COMPANY]);
    console.log("Added the made-up company. Expect two drafts: one expired batch, one expiring in 20 days.");
  }
  const period = today.slice(0, 7);
  const runId = expiryRunId(COMPANY, period);
  const id = cloudflareInstanceId(runId);
  // --body, not --params: cf sends --params as text, and the Workflow needs an object.
  console.log(`\nStart the run:\nnpx cf workflows instances create expiry-return --body '${JSON.stringify({ instance_id: id, params: { runId, companyId: COMPANY, period } })}'`);
  console.log(`\nSee its steps:\nnpx cf workflows instances get ${id} --workflow-name expiry-return`);
}

/** The review page needs a signed-in person, so a real account has to belong to the made-up shop. */
async function join() {
  const email = process.argv[3]?.trim().toLowerCase();
  if (!email) throw new Error("add the email you signed up with");
  const sql = neon(DATABASE_URL);
  const [user] = await sql.query("select id from auth_user where email = $1", [email]);
  if (!user) throw new Error("no account has that email. Sign up in the app first");
  const [other] = await sql.query('select 1 from auth_member where "userId" = $1 and "organizationId" <> $2', [user.id, COMPANY]);
  if (other) throw new Error("that account already belongs to another shop, and a person can have only one");
  if ((await new NativeNeonAdapter({ connectionString: DATABASE_URL }).getCompany(COMPANY)) === undefined) throw new Error("run seed first");
  await sql.transaction((txn) => [
    txn.query(`insert into auth_organization (id, name, slug, "createdAt") values ($1, 'Demo shop (made-up)', $1, now())
               on conflict (id) do nothing`, [COMPANY]),
    txn.query(`insert into auth_member (id, "organizationId", "userId", role, "createdAt") values ($1, $2, $3, 'owner', now())
               on conflict ("userId") do update set role = 'owner'`, [crypto.randomUUID(), COMPANY, user.id]),
  ]);
  console.log("That account is now an owner of the made-up shop.");
}

async function links() {
  const [member] = await neon(DATABASE_URL).query(
    `select "userId" from auth_member where "organizationId" = $1 and role = 'owner' order by "createdAt" limit 1`, [COMPANY],
  );
  if (!member) console.log("No signed-up account owns the made-up shop, so nobody can open these links. Use join first.");
  const runtime = await requireExpiryRuntime(process.env);
  const drafts = await surfaceReturnDrafts(runtime, member ? { ...tenant, subject: member.userId } : tenant);
  if (drafts.length === 0) console.log("No drafts are waiting.");
  for (const { distributor, lines, url } of drafts) {
    console.log(`\nDRAFT return for ${distributor ?? "distributor not known"}: ${lines.map((line) => line.batch).join(", ")}\n${url}`);
  }
}

async function caseFile() {
  const store = new NeonRunStore(DATABASE_URL);
  const matters = new Set((await store.listDrafts(COMPANY, { shopId: SHOP })).map((draft) => draft.runId));
  for (const runId of matters) console.log(JSON.stringify(await store.listRecords(COMPANY, matterIdOf(runId, SHOP)), null, 2));
}

const commands = { seed, join, links, case: caseFile };
const command = commands[process.argv[2]];
if (!command) throw new Error("use: seed, join, links or case");
await command();
