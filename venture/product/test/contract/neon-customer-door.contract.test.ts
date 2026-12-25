/** Runs only when DATABASE_URL names the Neon dev branch with migration 0003 applied. Made-up people; it removes them. */
import { env } from "cloudflare:test";
import { neon } from "@neondatabase/serverless";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { NativeNeonAdapter } from "../../src/dsor/native-neon-adapter.ts";
import { openAuth, type AuthHandle } from "../../src/tenant/auth.ts";
import { resolveCaller } from "../../src/tenant/tenant.ts";
import { hashLinkCode, NeonNumberStore } from "../../src/whatsapp/numbers.ts";

const url = (env as unknown as { DATABASE_URL?: string }).DATABASE_URL ?? "";
const BASE = "https://door.expiry-tracking.invalid";
const run = crypto.randomUUID().slice(0, 8);
const COMPANY_TABLES = [
  "companies", "company_shops", "memberships", "linked_numbers", "whatsapp_link_codes", "stock", "bills", "postings", "idempotency",
  "decisions", "intents", "audit_log", "evidence", "case_records", "proposals", "approval_links", "expiry_runs", "matters", "return_drafts", "outbox",
];
const SIGN_IN_TABLES = [
  "auth_user", "auth_session", "auth_account", "auth_verification", "auth_organization", "auth_member", "auth_invitation", "auth_rate_limit",
];

type Person = { id: string; headers: Headers };

describe.skipIf(url === "")("neon customer door", () => {
  const sql = neon(url || ["postgresql:/", ["made-up:made-up", "localhost"].join("@"), "none"].join("/"));
  const adapter = url === "" ? (null as never) : new NativeNeonAdapter({ connectionString: url });
  const numbers = url === "" ? (null as never) : new NeonNumberStore(url);
  let handle: AuthHandle;
  let ownerA: Person, ownerB: Person, viewer: Person;
  let a = "", b = "";

  const as = async (role: string, companyId: string, text: string) => {
    const results = await sql.transaction((txn) => [
      txn.query(`set local role ${role}`),
      txn.query("select set_config('app.company_id', $1, true)", [companyId]),
      txn.query(text),
    ]);
    return results[2] as Record<string, unknown>[];
  };
  const signUp = async (name: string): Promise<Person> => {
    const { headers, response } = await handle.auth.api.signUpEmail({
      body: { name, email: `${name}-${run}@example.com`, password: crypto.randomUUID() }, returnHeaders: true,
    });
    const cookie = headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
    return { id: response.user.id, headers: new Headers({ cookie }) };
  };
  const company = async (owner: Person, name: string) =>
    (await handle.auth.api.createOrganization({ headers: owner.headers, body: { name, slug: `${name}-${run}` } }))!.id;
  const caller = (person: Person) => resolveCaller(handle.auth, adapter, new Request(BASE, { headers: person.headers }));

  beforeAll(async () => {
    handle = openAuth({ databaseUrl: url, secret: crypto.randomUUID() + crypto.randomUUID(), baseUrl: BASE });
    ownerA = await signUp("neon-owner-a");
    ownerB = await signUp("neon-owner-b");
    viewer = await signUp("neon-viewer-a");
    a = await company(ownerA, "Neon Alpha (made-up)");
    b = await company(ownerB, "Neon Bravo (made-up)");
    const invited = await handle.auth.api.createInvitation({
      headers: ownerA.headers, body: { email: `neon-viewer-a-${run}@example.com`, role: "viewer", organizationId: a },
    });
    await handle.auth.api.acceptInvitation({ headers: viewer.headers, body: { invitationId: invited.id } });
  });
  afterAll(async () => {
    await sql.query("delete from auth_organization where id = any($1::text[])", [[a, b]]);
    await sql.query("delete from auth_user where email like $1", [`%-${run}@example.com`]);
    await sql.query("delete from companies where company_id = any($1::text[])", [[a, b]]);
    await handle.close();
  });

  it("copies a new company and its members to the ledger's own tables", async () => {
    expect(await adapter.getCompany(a)).toMatchObject({ name: "Neon Alpha (made-up)", status: "active", shops: [{ shopId: "main" }] });
    expect(await adapter.listMemberships(a)).toMatchObject([
      { subject: ownerA.id, role: "owner", status: "active", shopIds: ["main"] },
      { subject: viewer.id, role: "viewer", status: "active", shopIds: ["main"] },
    ]);
    expect(await caller(ownerA)).toMatchObject({ kind: "member", tenant: { companyId: a, shopId: "main", role: "owner" } });
    expect(await caller(ownerB)).toMatchObject({ kind: "member", tenant: { companyId: b } });
  });

  it("shows the ledger's role only the company that was set, in every table", async () => {
    for (const table of COMPANY_TABLES) {
      const rows = await as("expiry_app", a, `select distinct company_id from ${table}`);
      expect([table, rows.filter((r) => r.company_id !== a)]).toEqual([table, []]);
      expect([table, await as("expiry_app", "", `select 1 from ${table} limit 1`)]).toEqual([table, []]);
    }
    expect((await as("expiry_app", a, `update companies set name = 'taken' where company_id = '${b}' returning 1`))).toEqual([]);
  });

  it("keeps sign-in tables from the ledger's role, and company tables from the sign-in role", async () => {
    for (const table of SIGN_IN_TABLES) await expect(as("expiry_app", a, `select 1 from ${table}`)).rejects.toThrow(/permission denied/);
    for (const table of COMPANY_TABLES) await expect(as("expiry_auth", a, `select 1 from ${table}`)).rejects.toThrow(/permission denied/);
  });

  it("uses a linking code once, before it expires, and never moves another member's number", async () => {
    const now = Date.now();
    const phone = `demo-${run}`;
    const code = async (person: Person, companyId: string, name: string, expiresAt = now + 1000) => {
      const codeHash = await hashLinkCode(name + run);
      await numbers.createCode({ companyId, shopId: "main", subject: person.id, codeHash, expiresAt });
      return codeHash;
    };
    expect(await numbers.redeem({ codeHash: await code(viewer, a, "old", now), phone, now })).toBe("invalid");
    const good = await code(viewer, a, "good");
    expect(await numbers.redeem({ codeHash: good, phone, now })).toBe("linked");
    expect(await numbers.redeem({ codeHash: good, phone: `${phone}-2`, now })).toBe("invalid");
    expect(await adapter.resolveLinkedNumber(phone)).toEqual({ companyId: a, shopId: "main", subject: viewer.id });
    expect(await numbers.redeem({ codeHash: await code(ownerB, b, "b"), phone, now })).toBe("number_taken");
    expect(await numbers.phoneOf(b, ownerB.id)).toBeNull();

    await numbers.touch(a, phone, now + 5);
    expect(await numbers.lastInbound(phone)).toBe(now + 5);
    // A new phone replaces the member's old one. STOP removes it.
    expect(await numbers.redeem({ codeHash: await code(viewer, a, "new"), phone: `${phone}-2`, now })).toBe("linked");
    expect(await numbers.lastInbound(phone)).toBeNull();
    await numbers.unlinkPhone(`${phone}-2`);
    expect(await numbers.phoneOf(a, viewer.id)).toBeNull();
    expect(await numbers.redeem({ codeHash: await code(viewer, a, "again"), phone, now })).toBe("linked");
  });

  it("changes a role and removes a person at once, together with their number", async () => {
    const { members } = await handle.auth.api.listMembers({ headers: ownerA.headers, query: { organizationId: a } });
    const memberId = members.find((m) => m.userId === viewer.id)!.id;
    await handle.auth.api.updateMemberRole({ headers: ownerA.headers, body: { memberId, role: "reviewer", organizationId: a } });
    expect(await caller(viewer)).toMatchObject({ tenant: { role: "reviewer" } });
    await handle.auth.api.removeMember({ headers: ownerA.headers, body: { memberIdOrEmail: memberId, organizationId: a } });
    expect(await caller(viewer)).toMatchObject({ kind: "no_company" });
    expect(await adapter.getMembership(a, viewer.id)).toMatchObject({ status: "revoked" });
    expect(await adapter.resolveLinkedNumber(`demo-${run}`)).toBeUndefined();
  });
});
