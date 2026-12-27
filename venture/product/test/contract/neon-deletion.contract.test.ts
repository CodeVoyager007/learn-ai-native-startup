/** Step 30: the database part of deleting a shop, on a real Neon test branch (migrations 0001 to 0008). Made-up shops. */
import { env } from "cloudflare:test";
import { neon } from "@neondatabase/serverless";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { NeonDeletionLedger } from "../../src/deletion/ledger.ts";
import { NeonAccessStore } from "../../src/tenant/access.ts";

const url = (env as unknown as { DATABASE_URL?: string }).DATABASE_URL ?? "";
const run = crypto.randomUUID().slice(0, 8);
const [a, b] = [`gone-${run}`, `stays-${run}`];
const id = (name: string) => `${name}-${run}`;

describe.skipIf(url === "")("neon shop deletion", () => {
  const sql = neon(url || ["postgresql:/", ["made-up:made-up", "localhost"].join("@"), "none"].join("/"));
  const ledger = url === "" ? (null as never) : new NeonDeletionLedger(url);
  const count = async (query: string, params: unknown[] = []) => Number((await sql.query(`select count(*) as n from ${query}`, params))[0].n);
  const SECRETS = ["Secret Medicine", "Secret Distributor", "INV-SECRET", "secret-phone"];

  beforeAll(async () => {
    for (const company of [a, b]) {
      const mine = (name: string) => `${company}-${name}`;
      await sql.query("insert into auth_organization (id, name, slug, \"createdAt\") values ($1, 'Secret Shop', $1, now())", [company]);
      for (const person of ["owner", "helper"]) {
        await sql.query('insert into auth_user (id, name, email, "emailVerified", "createdAt", "updatedAt") values ($1, $1, $2, false, now(), now())', [mine(person), `${mine(person)}@example.com`]);
        await sql.query('insert into auth_member (id, "organizationId", "userId", role, "createdAt") values ($1, $2, $1, $3, now())', [mine(person), company, person === "owner" ? "owner" : "viewer"]);
      }
      await sql.query("insert into linked_numbers (phone, company_id, shop_id, subject) values ($1, $2, 'main', $3)", [`secret-phone-${company}`, company, mine("owner")]);
      const bill = { distributor: "Secret Distributor", invoiceNumber: "INV-SECRET", lines: [{ medicine: "Secret Medicine" }] };
      await sql.query("insert into proposals (proposal_id, company_id, shop_id, record) values ($1, $2, 'main', $3::jsonb)", [mine("p"), company, JSON.stringify({ conversation: `company:${company}:conversation:whatsapp-x`, draft: bill })]);
      for (const [n, op, outcome] of [[1, "approve_bill", "ALLOW"], [2, "reject_return", "ALLOW"], [3, "approve_bill", "DENY"], [4, "list_expiring_stock", "ALLOW"]] as const) {
        await sql.query(
          `insert into decisions (decision_id, company_id, shop_id, subject, role, op, outcome, proposal_id, at, audit_seq, hash)
           values ($1, $2, 'main', $3, 'owner', $4, $5, $6, $7, $8, 'made-up')`, [mine(`d${n}`), company, mine("owner"), op, outcome, mine("p"), Date.parse("2026-12-20T10:00:00Z") + n * 1000, n]);
      }
      await sql.query("insert into case_records (record_id, case_id, company_id, shop_id, type, origin, data, status, occurred_at, recorded_at) values ($1, $1, $2, 'main', 'owner_confirmed', 'confirmed', $3::jsonb, 'active', '2026-12-20', 1)", [mine("c"), company, JSON.stringify(bill)]);
      await sql.query("insert into refusals (company_id, at, reason, subject_ref) values ($1, 1, 'made-up', $2)", [company, mine("owner")]);
    }
    // A's helper left A and now works at B.
    await sql.query('update auth_member set "organizationId" = $1 where id = $2', [b, `${a}-helper`]);
  });
  afterAll(async () => {
    await sql.query("delete from companies where company_id = any($1::text[])", [[a, b]]);
    await sql.query("delete from auth_organization where id = any($1::text[])", [[a, b]]);
    await sql.query("delete from auth_user where id like $1", [`%-${run}-%`]);
    await sql.query("delete from refusals where company_id = any($1::text[])", [[a, b]]);
    await sql.query("delete from shop_deletions where company_id = any($1::text[])", [[a, b]]);
  });

  it("deletes nothing until the shop is closed, and is out of reach of the app's own roles", async () => {
    await expect(ledger.erase(a, {})).rejects.toThrow(/not closed/);
    for (const role of ["expiry_app", "expiry_auth"]) {
      for (const query of [`select close_shop('${a}')`, `select erase_shop('${a}', '{}')`, `select shop_rows('${a}')`, "select 1 from shop_deletions"]) {
        await expect(sql.transaction((txn) => [txn.query(`set local role ${role}`), txn.query(query)])).rejects.toThrow(/permission denied/);
      }
    }
    expect(await ledger.close(id("no-such-shop"))).toBeNull();
  });

  it("closes the shop and says where its data lives", async () => {
    const plan = await ledger.close(a);
    expect(plan).toMatchObject({ phones: [`secret-phone-${a}`], conversations: [`company:${a}:conversation:whatsapp-x`], runs: [] });
    expect(plan!.people.sort()).toEqual([`${a}-helper`, `${a}-owner`]);
    expect(await count("companies where company_id = $1 and status = 'closed'", [a])).toBe(1);
    expect(await count("companies where company_id = $1 and status = 'active'", [b])).toBe(1);
  });

  it("deletes every row, keeps only what was approved and when, and leaves the other shop whole", async () => {
    const before = await ledger.left(b);
    const done = await ledger.erase(a, { chat: 12 });
    expect(done).toMatchObject({ chat: 12, accounts: 1, database: { companies: 1, proposals: 1, decisions: 4, case_records: 1, refusals: 1, auth_organization: 1 } });
    expect(await ledger.left(a)).toEqual({});
    expect(await ledger.left(b)).toEqual(before);
    // The owner's account is gone. The helper works at B now, so theirs stays.
    expect(await count("auth_user where id = $1", [`${a}-owner`])).toBe(0);
    expect(await count("auth_user where id = $1", [`${a}-helper`])).toBe(1);

    const [kept] = await sql.query("select approvals, lineage, keep_until > now() + interval '5 months 27 days' and keep_until < now() + interval '6 months 1 day' as six from shop_deletions where company_id = $1", [a]);
    expect(kept.six).toBe(true);
    expect(kept.approvals.map(({ what, answer, at }: Record<string, string>) => [what, answer, Date.parse(at)])).toEqual([
      ["bill", "approved", Date.parse("2026-12-20T10:00:01Z")],
      ["return", "rejected", Date.parse("2026-12-20T10:00:02Z")],
    ]);
    for (const secret of [...SECRETS, `${a}-owner`]) expect(JSON.stringify(kept)).not.toContain(secret);
    // Asked again, it answers the same and deletes nothing more.
    expect(await ledger.erase(a, { chat: 0 })).toEqual(done);
  });

  it("drops the bare record after its 6 months, with the daily clean-up", async () => {
    const access = new NeonAccessStore(url);
    await access.forgetExpired();
    expect(await count("shop_deletions where company_id = $1", [a])).toBe(1);
    await sql.query("update shop_deletions set keep_until = now() - interval '1 minute' where company_id = $1", [a]);
    expect((await access.forgetExpired()).deletionRecords).toBeGreaterThanOrEqual(1);
    expect(await count("shop_deletions where company_id = $1", [a])).toBe(0);
  });
});
