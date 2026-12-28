/**
 * Two made-up companies behind the real front door: real Better Auth sign-in, the real
 * Worker routes and the real door, on in-memory stores. Nothing here is a real person.
 */
import { MemoryDocuments, testEmbedder } from "../memory-documents.ts";
import { MemoryApiKeys, memoryWorkers } from "../memory-platform.ts";
import { createExecutionContext, env, waitOnExecutionContext } from "cloudflare:test";
import { memoryAdapter } from "better-auth/adapters/memory";
import worker from "../../src/index.ts";
import { createApprovalSigner } from "../../src/approvals/link.ts";
import { overrideCustomer, type CustomerCore } from "../../src/customer/runtime.ts";
import { Door } from "../../src/dsor/door.ts";
import { FakeAdapter } from "../../src/dsor/fake-adapter.ts";
import type { DsorPort, FakeSeedStock } from "../../src/dsor/port.ts";
import type { BillDraft, LinkedIdentity, Role } from "../../src/dsor/types.ts";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { createSliceScriptedModels } from "../../src/slice/scripted-model.ts";
import type { RecordedPhotoRead } from "../../src/slice/photo-reader.ts";
import { createAuth } from "../../src/tenant/auth.ts";
import { MemoryUsageStore } from "../memory-usage.ts";
import type { Counts, DeletionLedger } from "../../src/deletion/ledger.ts";
import type { AccessStore, Confirmation } from "../../src/tenant/access.ts";
import type { LinkCode, NumberStore } from "../../src/whatsapp/numbers.ts";

export const BASE = "https://door.expiry-tracking.invalid";
export const testEnv = env as unknown as Cloudflare.Env;
export const NOW = Date.parse("2026-12-26T06:00:00.000Z");
export const APP_KEY = crypto.randomUUID() + crypto.randomUUID();
export const VERIFY = crypto.randomUUID();
export const OUR_NUMBER_ID = "demo-number-id";

type Rows = Record<string, Record<string, unknown>[]>;
type Linked = LinkedIdentity & { phone: string; lastInboundAt: number };

export class MemoryNumbers implements NumberStore {
  codes: Array<LinkCode & { used: boolean }> = [];
  links: Linked[] = [];
  async createCode(code: LinkCode) {
    this.codes = this.codes.filter((c) => c.subject !== code.subject);
    this.codes.push({ ...code, used: false });
  }
  async redeem({ codeHash, phone, now }: { codeHash: string; phone: string; now: number }) {
    const code = this.codes.find((c) => c.codeHash === codeHash && !c.used && c.expiresAt > now);
    if (!code) return "invalid" as const;
    code.used = true;
    const taken = this.links.find((l) => l.phone === phone);
    if (taken && taken.subject !== code.subject) return "number_taken" as const;
    this.links = this.links.filter((l) => l.subject !== code.subject);
    this.links.push({ companyId: code.companyId, shopId: code.shopId, subject: code.subject, phone, lastInboundAt: now });
    return "linked" as const;
  }
  async unlinkMember(companyId: string, subject: string) {
    this.links = this.links.filter((l) => l.companyId !== companyId || l.subject !== subject);
  }
  async unlinkPhone(phone: string) {
    this.links = this.links.filter((l) => l.phone !== phone);
  }
  async phoneOf(companyId: string, subject: string) {
    const link = this.links.find((l) => l.companyId === companyId && l.subject === subject);
    return link ? { phone: link.phone, lastInboundAt: link.lastInboundAt } : null;
  }
  async lastInbound(phone: string) {
    return this.links.find((l) => l.phone === phone)?.lastInboundAt ?? null;
  }
  async touch(companyId: string, phone: string, at: number) {
    for (const link of this.links) if (link.companyId === companyId && link.phone === phone) link.lastInboundAt = at;
  }
}

/** The log itself is written by database triggers, which the Neon tests check. Here a test puts entries in by hand. */
function memoryAccess(port: () => DsorPort, db: Rows) {
  const entries = new Map<string, Awaited<ReturnType<AccessStore["log"]>>>();
  const reviews = new Map<string, Confirmation>();
  const store: AccessStore = {
    async log(companyId) {
      const given = entries.get(companyId);
      if (given) return given;
      const { decisions, proposals } = await port().snapshot(companyId);
      return { access: [], records: decisions.toReversed().map((d) => {
        const proposal = proposals.find((p) => p.proposalId === d.proposalId);
        const { invoiceNumber = null, distributor = null } = (proposal?.confirmed?.bill ?? proposal?.draft ?? {}) as Partial<BillDraft>;
        return { at: d.at, actor: d.subject, op: d.op, outcome: d.outcome, bill: invoiceNumber ?? distributor ? { invoiceNumber, distributor } : null };
      }) };
    },
    confirmation: async (companyId, period) => reviews.get(`${companyId}:${period}`) ?? null,
    async confirm(companyId, period, by, people) {
      const flat = (list: Array<{ id: string; role: string }>) => list.map(({ id, role }) => `${id}:${role}`).sort().join();
      const now = (await port().listMemberships(companyId)).filter((m) => m.status === "active").map((m) => ({ id: m.subject, role: m.role }));
      if (flat(now) !== flat(people.map((p) => ({ id: p.userId, role: p.role })))) return false;
      const key = `${companyId}:${period}`;
      if (!reviews.has(key)) reviews.set(key, { at: NOW, by });
      return true;
    },
    async approvers(companyId) {
      const nameOf = (id: string) => String(db.auth_user.find((u) => u.id === id)?.name ?? "");
      return (await port().listMemberships(companyId)).filter((m) => m.status === "active" && m.role !== "viewer")
        .map((m) => ({ name: nameOf(m.subject), role: m.role as "owner" | "reviewer" })).sort((x, y) => x.role.localeCompare(y.role) || x.name.localeCompare(y.name));
    },
    forgetExpired: async () => ({ sessions: 0 }),
  };
  return { store, entries };
}

/** The database's own part is tested on Neon. Here it only says where the shop's data lives, and what it was told. */
function memoryDeletion(port: () => DsorPort, numbers: MemoryNumbers) {
  const erased = new Map<string, Counts>();
  const ledger: DeletionLedger = {
    async close(companyId) {
      if (erased.has(companyId)) return null;
      const people = (await port().listMemberships(companyId)).map((m) => m.subject);
      if (people.length === 0) return null;
      const phones = (await Promise.all(people.map((person) => numbers.phoneOf(companyId, person)))).flatMap((found) => (found === null ? [] : [found.phone]));
      const conversations = (await port().snapshot(companyId)).proposals.flatMap((p) => (p.conversation === undefined ? [] : [p.conversation]));
      return { people, phones, conversations, runs: [] };
    },
    async erase(companyId, outside) {
      erased.set(companyId, outside);
      return outside;
    },
    left: async () => ({}),
  };
  return { ledger, erased };
}

/** Stands in for the database triggers in migration 0003, which the Neon tests check. */
function followMembers(fake: FakeAdapter, db: Rows, numbers: MemoryNumbers): DsorPort {
  const seen = new Map<string, string>();
  const sync = () => {
    for (const org of db.auth_organization) {
      const companyId = String(org.id);
      const members = db.auth_member.filter((m) => m.organizationId === companyId);
      fake.seedCompany({
        companyId, name: String(org.name), shops: [{ shopId: "main", name: String(org.name) }], linkedNumbers: [], stock: [],
        memberships: members.map((m) => ({ subject: String(m.userId), role: m.role as Role, shopIds: ["main"], status: "active" })),
      });
      for (const m of members) seen.set(String(m.userId), companyId);
      for (const [subject, company] of seen) {
        if (company === companyId && !members.some((m) => m.userId === subject)) {
          fake.updateMembership(companyId, subject, { status: "revoked" });
        }
      }
    }
  };
  return new Proxy(fake as unknown as DsorPort, {
    get(target, prop) {
      if (prop === "resolveLinkedNumber") return async (phone: string) => numbers.links.find((l) => l.phone === phone);
      const value = Reflect.get(target, prop, target);
      if (typeof value !== "function") return value;
      return (...args: unknown[]) => {
        sync();
        return value.apply(target, args);
      };
    },
  });
}

export type Person = { email: string; cookie: string; userId: string };

export async function tenantWorld() {
  const db: Rows = Object.fromEntries(
    ["auth_user", "auth_session", "auth_account", "auth_verification", "auth_organization", "auth_member", "auth_invitation", "auth_rate_limit",
      "auth_jwks", "auth_oauth_client", "auth_oauth_resource", "auth_oauth_client_resource", "auth_oauth_refresh_token", "auth_oauth_access_token",
      "auth_oauth_consent", "auth_oauth_client_assertion"].map((k) => [k, []]),
  );
  const numbers = new MemoryNumbers();
  const usage = new MemoryUsageStore();
  const fake = new FakeAdapter();
  const port = followMembers(fake, db, numbers);
  const access = memoryAccess(() => port, db);
  const actors: string[] = [];
  const deletion = memoryDeletion(() => port, numbers);
  const workers = memoryWorkers();
  const apiKeys = new MemoryApiKeys();
  const documents = new MemoryDocuments();
  /** Everything here is made up, so every shop is a test shop, unless a test says it plays a real one. */
  const real = new Set<string>();
  const testShops = { has: (id: string) => !real.has(id) } as ReadonlySet<string>;
  const clock = { now: NOW };
  const sent: Array<{ to: string; text: string }> = [];
  const photos: Record<string, RecordedPhotoRead> = {};
  const signer = await createApprovalSigner(crypto.getRandomValues(new Uint8Array(32)), { baseUrl: `${BASE}/approvals` });
  const core: CustomerCore = {
    port, numbers, usage, access: access.store, deletion: deletion.ledger, documents, embed: testEmbedder, workers, apiKeys, testShops, signer, confirmKey: crypto.getRandomValues(new Uint8Array(32)), baseUrl: BASE, now: () => clock.now,
    door: new Door({ port, signer, rules: await loadAdmittedRules(ADMITTED_RULES_BUNDLE), now: () => clock.now, approvalTtlMs: 86_400_000 }),
    ...createSliceScriptedModels(),
    // The "photo" bytes are only a key into recorded reads.
    readPhoto: async ({ bytes }) => photos[new TextDecoder().decode(bytes)] ?? { is_bill: false, lines: [] },
    whatsapp: {
      appSecret: APP_KEY, verifyToken: VERIFY, phoneNumberId: OUR_NUMBER_ID,
      sender: {
        sendText: async (to, text) => void sent.push({ to, text }),
        fetchMedia: async (id) => ({ bytes: new TextEncoder().encode(id), mime: "image/jpeg" }),
      },
    },
  };
  const secret = crypto.randomUUID() + crypto.randomUUID();
  overrideCustomer({
    core: async () => core,
    auth: (connector) => ({ auth: createAuth({ database: memoryAdapter(db), secret, baseUrl: BASE, connector }), actAs: (userId) => void actors.push(userId), close: async () => {} }),
  });

  const call = async (path: string, init: { method?: string; cookie?: string; body?: unknown; headers?: Record<string, string>; redirect?: "manual"; noOrigin?: boolean } = {}) => {
    const ctx = createExecutionContext();
    const headers = new Headers({ origin: BASE, "cf-connecting-ip": "192.0.2.1", ...init.headers });
    if (init.noOrigin) headers.delete("origin");
    if (init.cookie) headers.set("cookie", init.cookie);
    const request: RequestInit = { method: init.method ?? (init.body === undefined ? "GET" : "POST"), headers };
    if (init.body !== undefined) {
      if (!headers.has("content-type")) headers.set("content-type", "application/json");
      request.body = typeof init.body === "string" ? init.body : JSON.stringify(init.body);
    }
    const response = await worker.fetch(new Request(`${BASE}${path}`, request), testEnv, ctx);
    await waitOnExecutionContext(ctx);
    const text = await response.text();
    let json: any = null;
    try { json = JSON.parse(text); } catch { /* a page, not JSON */ }
    return { status: response.status, text, json, headers: response.headers };
  };

  const signUp = async (name: string): Promise<Person> => {
    const email = `${name}@example.com`;
    const made = await call("/api/auth/sign-up/email", { body: { name, email, password: `made-up ${name} password` } });
    if (made.status !== 200) throw new Error(`sign-up failed: ${made.status} ${made.text}`);
    const cookie = made.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
    return { email, cookie, userId: made.json.user.id };
  };
  const company = async (owner: Person, name: string): Promise<string> => {
    const made = await call("/api/v1/company", { cookie: owner.cookie, body: { name } });
    if (made.status !== 201) throw new Error(`company failed: ${made.status} ${made.text}`);
    return String(db.auth_member.find((m) => m.userId === owner.userId)!.organizationId);
  };
  const join = async (owner: Person, name: string, role: Role): Promise<Person> => {
    const person = await signUp(name);
    const invited = await call("/api/v1/invitations", { cookie: owner.cookie, body: { email: person.email, role } });
    if (invited.status !== 201) throw new Error(`invite failed: ${invited.status} ${invited.text}`);
    const id = new URL(invited.json.url).searchParams.get("invite");
    const accepted = await call("/api/v1/invitations/accept", { cookie: person.cookie, body: { invitationId: id } });
    if (accepted.status !== 200) throw new Error(`accept failed: ${accepted.status} ${accepted.text}`);
    return person;
  };
  const stock = (companyId: string, batch: string, expiry = "2027-01-10"): void => {
    const row: FakeSeedStock = { shopId: "main", medicine: `Medicine ${batch} (made-up)`, batch, expiry, quantity: 5, unitPricePkr: "45.00" };
    fake.seedCompany({ companyId, shops: [{ shopId: "main" }], memberships: [], linkedNumbers: [], stock: [row] });
  };
  return { db, fake, port, core, usage, accessEntries: access.entries, erased: deletion.erased, documents, workers, apiKeys, real, actors, clock, sent, photos, numbers, call, signUp, company, join, stock };
}

export type TenantWorld = Awaited<ReturnType<typeof tenantWorld>>;

export async function twoCompanies() {
  const w = await tenantWorld();
  const ownerA = await w.signUp("owner-a");
  const ownerB = await w.signUp("owner-b");
  const a = await w.company(ownerA, "Alpha Medical Store (made-up)");
  const b = await w.company(ownerB, "Bravo Medical Store (made-up)");
  await w.port.getCompany(a);
  w.stock(a, "ALPHA-1");
  w.stock(b, "BRAVO-1");
  return { ...w, ownerA, ownerB, a, b };
}

export const billRead = (over: Partial<RecordedPhotoRead> = {}): RecordedPhotoRead => ({
  is_bill: true, distributor: "Demo Distributor (made-up)", invoiceNumber: "INV-20", billDate: "2026-12-25",
  lines: [{ medicine: "ORS Sachet (made-up)", batch: "NEW-1", expiry: "2027-01-20", expiryRaw: "20/01/2027", quantity: 6, unitPricePkr: "45.00" }],
  ...over,
});

async function hmacHex(secret: string, text: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text)))].map((x) => x.toString(16).padStart(2, "0")).join("");
}

export type Say = { from: string; id?: string; text?: string; photo?: string; signature?: string; type?: string };

/** What Meta posts for one message, signed with the app secret unless a signature is given. */
export async function whatsapp(w: TenantWorld, say: Say) {
  const id = say.id ?? `wamid.${crypto.randomUUID()}`;
  const content = say.type
    ? { type: say.type, [say.type]: { id: "media-x", mime_type: "audio/ogg" } }
    : say.photo
      ? { type: "image", image: { id: say.photo, mime_type: "image/jpeg", caption: say.text } }
      : { type: "text", text: { body: say.text } };
  const body = JSON.stringify({
    object: "whatsapp_business_account",
    entry: [{ id: "demo-waba", changes: [{ field: "messages", value: {
      messaging_product: "whatsapp", metadata: { display_phone_number: "demo", phone_number_id: OUR_NUMBER_ID },
      messages: [{ from: say.from, id, timestamp: String(Math.floor(w.clock.now / 1000)), ...content }],
    } }] }],
  });
  const signature = say.signature ?? `sha256=${await hmacHex(APP_KEY, body)}`;
  return w.call("/channels/whatsapp", { body, headers: { "x-hub-signature-256": signature } });
}

export async function until<T>(read: () => T | undefined | false | Promise<T | undefined | false>, ms = 8000): Promise<T> {
  const end = Date.now() + ms;
  for (;;) {
    const value = await read();
    if (value) return value;
    if (Date.now() > end) throw new Error("timed out waiting");
    await new Promise((r) => setTimeout(r, 20));
  }
}

/** Links a made-up number the way a person does: code from the signed-in app, sent from the phone. */
export async function linkPhone(w: TenantWorld, person: Person, phone: string): Promise<void> {
  const made = await w.call("/api/v1/whatsapp/link-code", { cookie: person.cookie, body: {} });
  if (made.status !== 201) throw new Error(`link code failed: ${made.status} ${made.text}`);
  const before = w.sent.length;
  await whatsapp(w, { from: phone, text: `LINK ${made.json.code}` });
  await until(() => w.sent.length > before);
}

export const tokenIn = (text: string): string => decodeURIComponent(/token=([^\s&]+)/.exec(text)?.[1] ?? "");
export { overrideCustomer };
