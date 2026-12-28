/** Runs only when DATABASE_URL names the Neon dev branch with migrations 0003 to 0011 applied. Made-up people; it removes them. */
import { env } from "cloudflare:test";
import { neon } from "@neondatabase/serverless";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { NativeNeonAdapter } from "../../src/dsor/native-neon-adapter.ts";
import { NeonFeedbackStore } from "../../src/feedback.ts";
import { CALLS_A_MINUTE, hashApiKey, MAX_KEYS, NeonApiKeyStore, newApiKey } from "../../src/tenant/api-keys.ts";
import { NeonWorkerStates } from "../../src/platform/workers.ts";
import { NeonAccessStore } from "../../src/tenant/access.ts";
import { openAuth, type AuthHandle } from "../../src/tenant/auth.ts";
import { resolveCaller } from "../../src/tenant/tenant.ts";
import { NeonUsageStore, usageRow } from "../../src/usage.ts";
import { hashLinkCode, NeonNumberStore } from "../../src/whatsapp/numbers.ts";

const url = (env as unknown as { DATABASE_URL?: string }).DATABASE_URL ?? "";
const BASE = "https://door.expiry-tracking.invalid";
const run = crypto.randomUUID().slice(0, 8);
const COMPANY_TABLES = [
  "companies", "company_shops", "memberships", "linked_numbers", "whatsapp_link_codes", "stock", "bills", "postings", "idempotency",
  "decisions", "intents", "audit_log", "evidence", "case_records", "proposals", "approval_links", "expiry_runs", "matters", "return_drafts", "outbox", "usage", "feedback", "access_log", "access_reviews", "api_keys", "documents", "passages",
];
const SIGN_IN_TABLES = [
  "auth_user", "auth_session", "auth_account", "auth_verification", "auth_organization", "auth_member", "auth_invitation", "auth_rate_limit",
  "auth_jwks", "auth_oauth_client", "auth_oauth_resource", "auth_oauth_client_resource", "auth_oauth_refresh_token", "auth_oauth_access_token",
  "auth_oauth_consent", "auth_oauth_client_assertion",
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

  it("adds each usage row once, for its own company only, and never changes or deletes one", async () => {
    const usage = new NeonUsageStore(url);
    const row = (companyId: string, id: string) => usageRow({
      usageId: id, companyId, correlationId: `job-${id}`, job: "bill", work: "chat", at: 1_767_225_600_123, model: "made-up-model", tokensIn: 900, tokensOut: 40, listUsd: 0.00037,
    });
    const review = usageRow({ usageId: "u-2", companyId: a, correlationId: "job-u-1", job: "bill", work: "review", at: 1_767_225_700_000, outcome: "accepted", reviewMinutes: 2.5 });
    await usage.add(a, [row(a, "u-1"), review]);
    await usage.add(a, [row(a, "u-1"), review]);
    await usage.add(b, [row(b, "u-1")]);
    expect(await usage.list(a)).toEqual([row(a, "u-1"), review]);
    expect(await usage.list(b)).toEqual([row(b, "u-1")]);
    await expect(as("expiry_app", a, `insert into usage (company_id, usage_id, correlation_id, job, work, tokens_in, tokens_out, paid_usd, failed, at) values ('${b}', 'x', 'x', 'bill', 'chat', 0, 0, 0, false, 0)`)).rejects.toThrow(/row-level security/);
    await expect(as("expiry_app", a, "update usage set tokens_in = 0")).rejects.toThrow(/permission denied/);
    await expect(as("expiry_app", a, "delete from usage")).rejects.toThrow(/permission denied/);
  });

  it("keeps each shop's feedback once, for itself only, and never changes or deletes it", async () => {
    const feedback = new NeonFeedbackStore(url);
    const item = { kind: "bug" as const, prompted: false, correlationId: null, note: "Made-up: the list came late", at: 1_767_225_600_000 };
    expect([await feedback.add(a, item), await feedback.add(a, { ...item, at: item.at + 1 }), await feedback.add(b, item)]).toEqual([true, false, true]);
    expect(await feedback.list(a)).toEqual([item]);
    expect(await feedback.list(b)).toEqual([item]);
    await expect(as("expiry_app", a, `insert into feedback (company_id, feedback_id, kind, prompted, note, at) values ('${b}', 'x', 'bug', false, 'made-up', 0)`)).rejects.toThrow(/row-level security/);
    await expect(as("expiry_app", a, "update feedback set note = 'changed'")).rejects.toThrow(/permission denied/);
    await expect(as("expiry_app", a, "delete from feedback")).rejects.toThrow(/permission denied/);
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

  it("keeps an AI app's registration and a person's yes in the sign-in tables", async () => {
    // Stops before the token: a signing key made with this test's secret would break the real sign-in.
    const connector = openAuth({ databaseUrl: url, secret: crypto.randomUUID() + crypto.randomUUID(), baseUrl: BASE, connector: true });
    try {
      const post = (path: string, body: unknown, headers = new Headers()) => {
        headers.set("content-type", "application/json");
        headers.set("origin", BASE);
        headers.set("cf-connecting-ip", `made-up-${run}`);
        return connector.auth.handler(new Request(`${BASE}/api/auth${path}`, { method: "POST", headers, body: JSON.stringify(body) }));
      };
      const callback = "https://ai-app.example/callback";
      const made = (await (await post("/oauth2/register", { client_name: `Made-up AI app ${run}`, redirect_uris: [callback], token_endpoint_auth_method: "none" })).json()) as { client_id: string };
      const signedIn = await connector.auth.api.signUpEmail({ body: { name: "app", email: `neon-app-${run}@example.com`, password: crypto.randomUUID() }, returnHeaders: true });
      const cookie = signedIn.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
      const query = new URLSearchParams({
        response_type: "code", client_id: made.client_id, redirect_uri: callback, code_challenge: "x".repeat(43), code_challenge_method: "S256", state: "s", resource: `${BASE}/mcp`,
      });
      const asked = await connector.auth.handler(new Request(`${BASE}/api/auth/oauth2/authorize?${query}`, { headers: { cookie } }));
      const question = new URL(asked.headers.get("location")!, BASE);
      expect(question.pathname).toBe("/connect");
      const agreed = (await (await post("/oauth2/consent", { accept: true, oauth_query: question.search.slice(1) }, new Headers({ cookie }))).json()) as { url: string };
      expect(new URL(agreed.url).searchParams.get("code")).toBeTruthy();
      const [consent] = await sql.query('select resources, scopes from auth_oauth_consent where "clientId" = $1', [made.client_id]);
      expect(consent).toMatchObject({ resources: [`${BASE}/mcp`], scopes: expect.arrayContaining(["openid"]) });
    } finally {
      await connector.close();
      await sql.query("delete from auth_oauth_client where name = $1", [`Made-up AI app ${run}`]);
      await sql.query("delete from auth_oauth_resource where identifier = $1", [`${BASE}/mcp`]);
    }
  });

  it("answers many questions at the same moment, and keeps the audit chain whole", async () => {
    const before = (await adapter.listAudit(a)).length;
    const ask = () => adapter.appendDecision({
      companyId: a, shopId: "main", subject: ownerA.id, role: "owner", op: "list_expiring_stock", outcome: "ALLOW", reasonCode: null, reason: null,
      ruleCitations: [], proposalId: null, idempotencyKey: null, inputHash: null,
    });
    const answers = await Promise.allSettled(Array.from({ length: 10 }, ask));
    expect(answers.filter((r) => r.status === "rejected")).toEqual([]);
    expect((await adapter.listAudit(a)).length).toBe(before + 10);
    expect(await adapter.verifyAuditChain(a)).toEqual({ ok: true });
  }, 30_000);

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

  it("writes the access log itself, says who did it, and shows it to that shop only", async () => {
    const access = new NeonAccessStore(url);
    const act = openAuth({ databaseUrl: url, secret: crypto.randomUUID() + crypto.randomUUID(), baseUrl: BASE });
    try {
      const name = `neon-log-${run}`, password = crypto.randomUUID();
      const { response } = await act.auth.api.signUpEmail({ body: { name, email: `${name}@example.com`, password }, returnHeaders: true });
      const { adapter: db } = await act.auth.$context;
      const id = response.user.id;
      act.actAs(ownerA.id);
      await db.create({ model: "member", data: { organizationId: a, userId: id, role: "viewer", createdAt: new Date() } });
      await db.update({ model: "member", where: [{ field: "userId", value: id }], update: { role: "reviewer" } });
      await act.auth.api.signInEmail({ body: { email: `${name}@example.com`, password } });
      await numbers.createCode({ companyId: a, shopId: "main", subject: id, codeHash: `made-up-log-${run}`, expiresAt: Date.now() + 60_000 });
      expect(await numbers.redeem({ codeHash: `made-up-log-${run}`, phone: `made-up-log-${run}`, now: Date.now() })).toBe("linked");
      await db.delete({ model: "member", where: [{ field: "userId", value: id }] });
      // Someone changes access by hand, outside the app.
      await sql.query("update memberships set status = 'active' where company_id = $1 and subject = $2", [a, id]);
      await sql.query("update memberships set status = 'revoked' where company_id = $1 and subject = $2", [a, id]);

      const { access: entries } = await access.log(a, 100);
      const about = entries.filter((e) => e.subject === id || (e.actor === id && e.action === "signed_in")).reverse();
      expect(about.map(({ actor, action, detail }) => [actor, action, detail])).toEqual([
        [ownerA.id, "person_joined", "viewer"],
        [ownerA.id, "role_changed", "viewer to reviewer"],
        [id, "signed_in", null],
        [id, "phone_linked", null],
        [ownerA.id, "phone_unlinked", null],
        [ownerA.id, "person_removed", "reviewer"],
        [null, "changed_directly", "reviewer, active"],
        [null, "changed_directly", "reviewer, revoked"],
      ]);
      const other = await access.log(b, 100);
      expect(JSON.stringify(other)).not.toContain(id);
      expect(other.access.map((e) => e.action)).toContain("shop_created");
      // No email, phone or name is kept in it.
      expect(JSON.stringify(entries)).not.toMatch(/@|made-up-log|neon-/);
    } finally {
      await act.close();
    }
  });

  it("says which bill an approval was for, and never another shop's bill", async () => {
    const access = new NeonAccessStore(url);
    const draft = (invoiceNumber: string) => ({ distributor: "Neon Distributor (made-up)", invoiceNumber, billDate: "2026-12-25", lines: [] });
    const propose = async (companyId: string, proposalId: string, record: object) => {
      await sql.query("insert into proposals (proposal_id, company_id, shop_id, record) values ($1, $2, 'main', $3::jsonb)", [proposalId, companyId, JSON.stringify(record)]);
      return proposalId;
    };
    const decide = (op: string, proposalId: string | null) => adapter.appendDecision({
      companyId: a, shopId: "main", subject: viewer.id, role: "viewer", op, outcome: "ALLOW", reasonCode: null, reason: null,
      ruleCitations: [], proposalId, idempotencyKey: null, inputHash: null,
    });
    // The number was corrected at approval, so the corrected one is shown.
    await decide("approve_bill", await propose(a, `p-fixed-${run}`, { draft: draft("READ-WRONG"), confirmed: { bill: draft("INV-RIGHT") } }));
    await decide("reject_bill", await propose(a, `p-draft-${run}`, { draft: draft("INV-DRAFT") }));
    await decide("approve_return", await propose(a, `p-return-${run}`, { draft: { batch: "B-1", quantity: 2 } }));
    await decide("approve_bill", await propose(b, `p-other-${run}`, { draft: draft("BRAVO-BILL") }));
    const { records } = await access.log(a, 4);
    expect(records.map(({ op, bill }) => [op, bill?.invoiceNumber ?? null, bill?.distributor ?? null])).toEqual([
      ["approve_bill", null, null],
      ["approve_return", null, null],
      ["reject_bill", "INV-DRAFT", "Neon Distributor (made-up)"],
      ["approve_bill", "INV-RIGHT", "Neon Distributor (made-up)"],
    ]);
  });

  it("still finds the name of a person who was removed", async () => {
    const db = (await handle.auth.$context).adapter;
    const found = await db.findMany<{ id: string; name: string }>({ model: "user", where: [{ field: "id", operator: "in", value: [viewer.id, "made-up-nobody"] }] });
    expect(found.map(({ id, name }) => [id, name])).toEqual([[viewer.id, "neon-viewer-a"]]);
  });

  it("keeps a software key inside its shop, counts it exactly, and stops it at once", async () => {
    const keys = new NeonApiKeyStore(url);
    const now = Date.now();
    const make = async (companyId: string, by: string) => {
      const secret = newApiKey(), keyId = crypto.randomUUID();
      const added = await keys.add(companyId, { keyId, keyHash: await hashApiKey(secret), name: "Made-up till", createdBy: by });
      return { added, keyId, hash: await hashApiKey(secret), secret };
    };
    const mine = await make(a, ownerA.id);
    expect(await keys.use(mine.hash, now)).toEqual({ ok: true, companyId: a, createdBy: ownerA.id, scopes: ["stock.read"] });
    expect(await keys.use(await hashApiKey(newApiKey()), now)).toEqual({ ok: false, reason: "unknown" });
    expect((await keys.list(b)).length).toBe(0);
    expect(await keys.revoke(b, mine.keyId, ownerB.id)).toBe(false);
    // Calls at the same moment are each counted once.
    const later = now + 120_000;
    const together = await Promise.all(Array.from({ length: CALLS_A_MINUTE + 5 }, () => keys.use(mine.hash, later)));
    expect(together.filter((r) => r.ok)).toHaveLength(CALLS_A_MINUTE);
    // The app's role can't lengthen a key's rights, move it or bring it back under another hash.
    for (const change of ["scopes = '{}'", `company_id = '${b}'`, "key_hash = 'x'", "created_by = 'x'"]) {
      await expect(as("expiry_app", a, `update api_keys set ${change}`)).rejects.toThrow(/permission denied/);
    }
    await expect(sql.query("update api_keys set scopes = array['stock.write'] where key_id = $1", [mine.keyId])).rejects.toThrow(/check/);
    expect(await keys.revoke(a, mine.keyId, ownerA.id)).toBe(true);
    expect(await keys.use(mine.hash, later + 120_000)).toEqual({ ok: false, reason: "unknown" });
    expect(await keys.revoke(a, mine.keyId, ownerA.id)).toBe(false);

    const rows = JSON.stringify(await sql.query("select * from api_keys where company_id = $1", [a]));
    expect(rows).not.toContain(mine.secret);
    const { access: log } = await new NeonAccessStore(url).log(a, 10);
    expect(log.slice(0, 2).map(({ actor, action, detail }) => [actor, action, detail])).toEqual([
      [ownerA.id, "software_key_stopped", "Made-up till"], [ownerA.id, "software_key_made", "Made-up till"],
    ]);
    for (let n = 0; n < MAX_KEYS; n += 1) expect((await make(a, ownerA.id)).added).toBe(true);
    expect((await make(a, ownerA.id)).added).toBe(false);
  }, 60_000);

  it("lets the app read which workers are on, and never switch one", async () => {
    const states = new NeonWorkerStates(url);
    expect([await states.status("chat-assistant"), await states.status("expiry-run")]).toEqual(["active", "active"]);
    expect(await states.status("not-a-worker" as never)).toBeNull();
    for (const query of ["update worker_states set status = 'suspended'", "delete from worker_states", "insert into worker_states values ('x', 'active', 'x')"]) {
      await expect(as("expiry_app", a, query)).rejects.toThrow(/permission denied/);
    }
  });

  it("keeps which worker did a job, and what kind of data the model saw", async () => {
    const usage = new NeonUsageStore(url);
    const row = usageRow({ usageId: `worker-${run}`, companyId: a, correlationId: `worker-${run}`, job: "question", work: "chat", model: "made-up", listUsd: 0, worker: "chat-assistant", workerVersion: 1, dataClass: "made_up", at: 1 });
    await usage.add(a, [row]);
    expect((await usage.list(a)).find((r) => r.usageId === row.usageId)).toEqual(row);
    await expect(usage.add(a, [{ ...row, usageId: `personal-${run}`, dataClass: "personal" }])).rejects.toThrow(/check/);
  });

  it("names this shop's approvers and nobody else, and only to the shop that asks", async () => {
    const access = new NeonAccessStore(url);
    expect(await access.approvers(a)).toEqual([{ name: "neon-owner-a", role: "owner" }]);
    expect(await access.approvers(b)).toEqual([{ name: "neon-owner-b", role: "owner" }]);
    expect(await access.approvers("no-such-shop")).toEqual([]);
    await expect(as("expiry_auth", a, "select * from shop_approvers()")).rejects.toThrow(/permission denied/);
  });

  it("lets nobody write, change or delete the access log", async () => {
    await expect(as("expiry_app", a, `insert into access_log (company_id, action) values ('${a}', 'signed_in')`)).rejects.toThrow(/permission denied/);
    await expect(as("expiry_app", a, `select note_access('${a}', null, 'signed_in', null, null)`)).rejects.toThrow(/permission denied/);
    await expect(as("expiry_app", a, "delete from access_log")).rejects.toThrow(/permission denied/);
    // Not even the account that owns the database.
    await expect(sql.query("update access_log set actor = null where company_id = $1", [a])).rejects.toThrow(/append-only/);
    await expect(sql.query("delete from access_log where company_id = $1", [a])).rejects.toThrow(/append-only/);
  });

  it("confirms the access list only as it is now, once a month, for one shop", async () => {
    const access = new NeonAccessStore(url);
    const now = (await adapter.listMemberships(a)).filter((m) => m.status === "active").map((m) => ({ userId: m.subject, role: m.role }));
    expect(await access.confirm(a, "2027-01", ownerA.id, now.slice(1))).toBe(false);
    expect(await access.confirmation(a, "2027-01")).toBeNull();
    expect(await access.confirm(a, "2027-01", ownerA.id, now)).toBe(true);
    expect(await access.confirm(a, "2027-01", viewer.id, now)).toBe(true);
    expect(await access.confirmation(a, "2027-01")).toMatchObject({ by: ownerA.id });
    expect(await access.confirmation(b, "2027-01")).toBeNull();
    await expect(sql.query("delete from access_reviews where company_id = $1", [a])).rejects.toThrow(/append-only/);
  });

  it("forgets sign-in data that has run out, and keeps the rest", async () => {
    const add = (id: string, ends: string) => sql.query(
      `insert into auth_session (id, "expiresAt", token, "updatedAt", "ipAddress", "userId") values ($1, now() + $2::interval, $1, now(), 'made-up', $3)`, [id, ends, ownerA.id]);
    await add(`old-${run}`, "-1 minute");
    await add(`new-${run}`, "1 hour");
    await numbers.createCode({ companyId: b, shopId: "main", subject: ownerB.id, codeHash: `old-code-${run}`, expiresAt: Date.now() - 1000 });
    const counts = await new NeonAccessStore(url).forgetExpired();
    expect(counts.sessions).toBeGreaterThanOrEqual(1);
    expect(counts.linkCodes).toBeGreaterThanOrEqual(1);
    const left = await sql.query("select id from auth_session where id = any($1::text[])", [[`old-${run}`, `new-${run}`]]);
    expect(left).toEqual([{ id: `new-${run}` }]);
  });

  it("still deletes a whole company, with its log and a linked phone", async () => {
    const id = `made-up-gone-${run}`;
    await adapter.seedCompany({
      companyId: id, shops: [{ shopId: "main" }], stock: [], memberships: [{ subject: "made-up-person", role: "owner", shopIds: ["main"] }],
      linkedNumbers: [],
    });
    await sql.query("insert into linked_numbers (phone, company_id, shop_id, subject) values ($1, $1, 'main', 'made-up-person')", [id]);
    expect((await sql.query("select 1 from access_log where company_id = $1", [id])).length).toBeGreaterThan(0);
    await sql.query("delete from companies where company_id = $1", [id]);
    expect(await sql.query("select 1 from access_log where company_id = $1", [id])).toEqual([]);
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
