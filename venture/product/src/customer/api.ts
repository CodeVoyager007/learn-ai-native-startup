/**
 * The signed-in app's API. Every route asks the tenant module who is calling, asks the door
 * whether they may, and accepts no field it does not know, so a company ID is always refused.
 */
import { z } from "zod";
import type { TenantContext } from "../dsor/types.ts";
import { surfaceReturnDrafts } from "../expiry-run/owner-review.ts";
import { requireExpiryRuntime } from "../expiry-run/runtime.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import { startExpiryRun } from "../expiry-run/starter.ts";
import { cloudflareWorkflowPort } from "../expiry-run/workflow-id.ts";
import { problemOf } from "../log.ts";
import { reviewDraftOf } from "../review/draft.ts";
import { NotAllowed, RUN_PAUSED } from "../platform/workers.ts";
import { MAX_DOCUMENTS } from "../search/documents.ts";
import { placesOf } from "../search/in-force.ts";
import { documentIdOf, startIngest } from "../search/workflow.ts";
import { hashApiKey, MAX_KEYS, newApiKey } from "../tenant/api-keys.ts";
import type { Auth, AuthHandle } from "../tenant/auth.ts";
import { ROLES, type Operation } from "../tenant/roles.ts";
import { resolveCaller, type Person } from "../tenant/tenant.ts";
import { hashLinkCode, LINK_CODE_TTL_MS, newLinkCode } from "../whatsapp/numbers.ts";
import { Refused, waitingConversation } from "./conversations.ts";
import type { CustomerCore } from "./runtime.ts";

const MAX_BODY = 64 * 1024;

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

async function bodyOf<T>(request: Request, schema: z.ZodType<T>): Promise<T> {
  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) throw new Refused(415, "Send JSON.");
  const text = await request.text();
  if (text.length > MAX_BODY) throw new Refused(413, "That is too large.");
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Refused(400, "That is not valid JSON.");
  }
  const parsed = schema.safeParse(value);
  if (!parsed.success) throw new Refused(400, "That request has a missing, wrong or unknown field.");
  return parsed.data;
}

const Name = z.string().trim().min(2).max(100);
const RoleName = z.enum(ROLES);
const Empty = z.strictObject({});
const Token = z.string().min(1).max(4000);
const Id = z.string().min(1).max(200);
const Line = z.strictObject({
  lineNo: z.number().int().optional(),
  medicine: z.string().max(300), batch: z.string().max(100), expiry: z.string().max(20),
  quantity: z.number().int(), unitPricePkr: z.string().max(20),
});
const Decide = z.strictObject({
  token: Token,
  decision: z.enum(["approve", "reject"]),
  lines: z.array(Line).max(200).optional(),
  returnQuantity: z.number().int().optional(),
});

type Context = {
  request: Request;
  env: Cloudflare.Env;
  core: CustomerCore;
  auth: Auth;
  person: Person;
  tenant: TenantContext;
  companyName: string;
  params: string[];
};
type Route = { method: "GET" | "POST"; path: RegExp; op: Operation | null; run(c: Context): Promise<Response> };

async function memberIdOf({ auth, tenant }: Context, userId: string): Promise<string> {
  const { adapter } = await auth.$context;
  const member = await adapter.findOne<{ id: string }>({
    model: "member",
    where: [{ field: "userId", value: userId }, { field: "organizationId", value: tenant.companyId }],
  });
  if (member === null) throw new Refused(404, "That person is not in your shop.");
  return member.id;
}

async function conversationForLink(c: Context, token: string) {
  const verified = await c.core.signer.verify(token, c.core.now());
  if (!verified.ok) {
    throw new Refused(403, verified.reason === "expired" ? "This link has expired. Get a new one in the app." : "This link is not valid.");
  }
  if (verified.payload.cid !== c.tenant.companyId || verified.payload.sub !== c.tenant.subject) {
    throw new Refused(403, "This link is for someone else. Sign in as the person it was sent to.");
  }
  return waitingConversation(c.env, c.core.port, c.tenant, verified.payload.pid);
}

/** The IDs come from this shop's own records, so a person who left is named here and nobody else's people are. */
async function namesIn({ auth, request, tenant }: Context, userIds: ReadonlyArray<string | null>): Promise<(userId: string) => string> {
  const { members } = await auth.api.listMembers({ headers: request.headers, query: { organizationId: tenant.companyId } });
  const names = new Map(members.map(({ userId, user }) => [userId, user.name]));
  const gone = [...new Set(userIds)].filter((id): id is string => id !== null && !names.has(id));
  if (gone.length > 0) {
    const { adapter } = await auth.$context;
    const people = await adapter.findMany<{ id: string; name: string }>({ model: "user", where: [{ field: "id", operator: "in", value: gone }] });
    for (const { id, name } of people) names.set(id, `${name} (removed)`);
  }
  return (userId) => names.get(userId) ?? "someone no longer in the shop";
}

const signedIn = ({ tenant }: Context) => ({ companyId: tenant.companyId, subject: tenant.subject });
const FORBIDDEN = new Set(["FORBIDDEN", "APPROVAL_INVALID", "APPROVAL_EXPIRED", "TENANT_SUSPENDED", "TENANT_NOT_RESOLVED"]);
const statusOf = (code: string) => (FORBIDDEN.has(code) ? 403 : code === "PROPOSAL_NOT_FOUND" ? 404 : code === "VALIDATION_ERROR" ? 422 : 409);

const ROUTES: Route[] = [
  {
    method: "GET", path: /^\/me$/, op: null,
    run: async ({ person, tenant, companyName, core }) => {
      const linked = await core.numbers.phoneOf(tenant.companyId, tenant.subject);
      return json({
        email: person.email, name: person.name, role: tenant.role, company: companyName,
        whatsapp: core.whatsapp !== null, phoneEnding: linked?.phone.slice(-4) ?? null,
      });
    },
  },
  {
    method: "GET", path: /^\/expiring-stock$/, op: null, // the door checks and records this one itself
    run: async ({ core, tenant }) => {
      const result = await core.door.listExpiringStock(tenant, {}, { asOf: karachiDate(core.now()) });
      if (!result.ok) throw new Refused(statusOf(result.error.code), result.error.message);
      const { evidenceId: _, ...list } = result.data;
      return json(list);
    },
  },
  {
    method: "GET", path: /^\/approvals$/, op: "list_approvals",
    run: async ({ core, tenant }) => {
      const open = (await core.port.listProposals(tenant.companyId)).filter(
        (p) => p.shopId === tenant.shopId && (p.status === "pending_approval" || p.status === "expired"),
      );
      return json({
        approvals: open.map(({ proposalId, mode, draft, createdAt, status, subject }) => ({
          proposalId, mode, status, createdAt, sentByYou: subject === tenant.subject,
          title: "lines" in draft
            ? `${draft.distributor ?? "Distributor not read"}, bill ${draft.invoiceNumber ?? "number not read"}`
            : `Return ${draft.quantity} of batch ${draft.batch}`,
        })),
      });
    },
  },
  {
    method: "POST", path: /^\/approvals\/open$/, op: null, // the door checks the person the link names
    run: async (c) => {
      const { token } = await bodyOf(c.request, z.strictObject({ token: Token }));
      const result = await (await conversationForLink(c, token)).openApprovalLink({ token, signedIn: signedIn(c) });
      if (result.status !== "open") throw new Refused(result.status === "already_used" ? 409 : 403, result.message);
      // The person's own checks from the chat. The page works without them.
      const marks = await reviewDraftOf(c.env, c.tenant).marksOf(result.view.proposalId).catch(() => ({}));
      return json({ status: "open", view: result.view, marks });
    },
  },
  {
    method: "POST", path: /^\/approvals\/decide$/, op: null,
    run: async (c) => {
      const input = await bodyOf(c.request, Decide);
      const result = await (await conversationForLink(c, input.token)).submitApproval({ ...input, signedIn: signedIn(c) });
      if (result.status === "error") throw new Refused(statusOf(result.error.code), result.error.message);
      const verified = await c.core.signer.verify(input.token, c.core.now());
      // Already decided, so a failure here must not look like one. The draft also forgets by itself after 30 days.
      if (verified.ok) await reviewDraftOf(c.env, c.tenant).forget(verified.payload.pid).catch(() => {});
      return json({ status: result.status, message: result.reply });
    },
  },
  {
    method: "POST", path: /^\/approvals\/([\w-]+)\/link$/, op: "resend_approval",
    run: async (c) => {
      await bodyOf(c.request, Empty);
      const proposalId = c.params[0];
      const result = await (await waitingConversation(c.env, c.core.port, c.tenant, proposalId)).issueApprovalLink({ signedIn: signedIn(c), proposalId });
      if (!result.ok) throw new Refused(statusOf(result.error.code), result.error.message);
      return json({ url: result.url }, 201);
    },
  },
  {
    method: "GET", path: /^\/members$/, op: "list_members",
    run: async ({ auth, request, tenant }) => {
      const { members } = await auth.api.listMembers({ headers: request.headers, query: { organizationId: tenant.companyId } });
      return json({ members: members.map(({ userId, role, user }) => ({ userId, role, name: user.name, email: user.email })) });
    },
  },
  {
    method: "POST", path: /^\/members\/remove$/, op: "remove_member",
    run: async (c) => {
      const { userId } = await bodyOf(c.request, z.strictObject({ userId: Id }));
      const memberIdOrEmail = await memberIdOf(c, userId);
      await c.auth.api.removeMember({ headers: c.request.headers, body: { memberIdOrEmail, organizationId: c.tenant.companyId } });
      // The database does this too; here it also covers the moment before that change is seen.
      await c.core.numbers.unlinkMember(c.tenant.companyId, userId);
      return json({ status: "removed" });
    },
  },
  {
    method: "POST", path: /^\/members\/role$/, op: "change_role",
    run: async (c) => {
      const { userId, role } = await bodyOf(c.request, z.strictObject({ userId: Id, role: RoleName }));
      const memberId = await memberIdOf(c, userId);
      await c.auth.api.updateMemberRole({ headers: c.request.headers, body: { memberId, role, organizationId: c.tenant.companyId } });
      return json({ status: "changed" });
    },
  },
  {
    method: "POST", path: /^\/invitations$/, op: "invite_member",
    run: async ({ auth, request, tenant, core }) => {
      const { email, role } = await bodyOf(request, z.strictObject({ email: z.email().max(200), role: RoleName }));
      const { id } = await auth.api.createInvitation({ headers: request.headers, body: { email, role, organizationId: tenant.companyId } });
      // No email is sent yet: the owner passes the link on. Only that email address can accept it.
      return json({ url: `${core.baseUrl}/app?invite=${encodeURIComponent(id)}` }, 201);
    },
  },
  {
    method: "GET", path: /^\/access-log$/, op: "read_access_log",
    run: async (c) => {
      const { access, records } = await c.core.access.log(c.tenant.companyId, 100);
      const nameOf = await namesIn(c, [...access.flatMap(({ actor, subject }) => [actor, subject]), ...records.map(({ actor }) => actor)]);
      return json({
        access: access.map(({ at, actor, action, subject, detail }) => ({
          at, action, detail, who: actor === null ? null : nameOf(actor), whom: subject === null || subject === actor ? null : nameOf(subject),
        })),
        records: records.map(({ at, actor, op, outcome, bill }) => ({ at, who: nameOf(actor), op, outcome, bill })),
      });
    },
  },
  {
    method: "GET", path: /^\/access-review$/, op: "review_access",
    run: async (c) => {
      const { core, tenant } = c;
      const period = karachiDate(core.now()).slice(0, 7);
      const [members, confirmed] = await Promise.all([
        core.port.listMemberships(tenant.companyId), core.access.confirmation(tenant.companyId, period),
      ]);
      const nameOf = await namesIn(c, []);
      return json({
        period, confirmedAt: confirmed?.at ?? null,
        people: members.filter((m) => m.status === "active").map(({ subject, role }) => ({ userId: subject, name: nameOf(subject), role })),
      });
    },
  },
  {
    method: "POST", path: /^\/access-review\/confirm$/, op: "review_access",
    run: async ({ request, core, tenant }) => {
      const Holders = z.array(z.strictObject({ userId: Id, role: RoleName })).min(1).max(500);
      const { people } = await bodyOf(request, z.strictObject({ people: Holders }));
      const period = karachiDate(core.now()).slice(0, 7);
      if (!(await core.access.confirm(tenant.companyId, period, tenant.subject, people))) {
        throw new Refused(409, "The list of people has changed. Look at it again.");
      }
      return json({ status: "confirmed", period });
    },
  },
  {
    method: "GET", path: /^\/documents$/, op: "manage_documents",
    run: async ({ core, tenant }) => {
      const documents = await core.documents.list(tenant.companyId);
      const places = placesOf(documents, karachiDate(core.now()));
      return json({ documents: documents.map((d) => ({ ...d, place: places.get(d.documentId) })) });
    },
  },
  {
    method: "POST", path: /^\/documents$/, op: "manage_documents",
    run: async ({ request, env, core, tenant }) => {
      // Both questions must be answered. null means "it replaces nothing" and "the start date is not known".
      const { title, text, appliesFrom, replaces } = await bodyOf(request, z.strictObject({
        title: Name, text: z.string().trim().min(20).max(50_000), appliesFrom: z.iso.date().nullable(), replaces: Id.nullable(),
      }));
      const documentId = await documentIdOf(tenant.companyId, title, text);
      if (replaces === documentId) throw new Refused(409, "That is the same document.");
      if (replaces !== null && !(await core.documents.list(tenant.companyId)).some((d) => d.documentId === replaces)) throw new Refused(404, "The older document was not found.");
      const added = await core.documents.add(tenant.companyId, { documentId, title, content: text, addedBy: tenant.subject, appliesFrom, replaces });
      if (added === "full") throw new Refused(409, `A shop can have ${MAX_DOCUMENTS} documents. Remove one first.`);
      if (added === "same") return json({ documentId, status: "already there" });
      try {
        await startIngest(env, core, { companyId: tenant.companyId, documentId });
      } catch (error) {
        if (!(error instanceof NotAllowed)) throw error;
        await core.documents.finish(tenant.companyId, documentId, "failed");
        throw new Refused(409, "New documents can't be read right now. Please try again later.");
      }
      return json({ documentId, status: "reading" }, 202);
    },
  },
  {
    method: "POST", path: /^\/documents\/remove$/, op: "manage_documents",
    run: async ({ request, core, tenant }) => {
      const { documentId } = await bodyOf(request, z.strictObject({ documentId: Id }));
      if (!(await core.documents.remove(tenant.companyId, documentId))) throw new Refused(404, "That document was not found.");
      return json({ status: "removed" });
    },
  },
  {
    method: "GET", path: /^\/api-keys$/, op: "manage_api_keys",
    run: async ({ core, tenant }) => json({ keys: await core.apiKeys.list(tenant.companyId) }),
  },
  {
    method: "POST", path: /^\/api-keys$/, op: "manage_api_keys",
    run: async ({ request, core, tenant }) => {
      const { name } = await bodyOf(request, z.strictObject({ name: Name }));
      const secret = newApiKey();
      const keyId = crypto.randomUUID();
      if (!(await core.apiKeys.add(tenant.companyId, { keyId, keyHash: await hashApiKey(secret), name, createdBy: tenant.subject }))) {
        throw new Refused(409, `A shop can have ${MAX_KEYS} keys. Stop one first.`);
      }
      // The only time the key is ever shown.
      return json({ keyId, secret }, 201);
    },
  },
  {
    method: "POST", path: /^\/api-keys\/revoke$/, op: "manage_api_keys",
    run: async ({ request, core, tenant }) => {
      const { keyId } = await bodyOf(request, z.strictObject({ keyId: Id }));
      if (!(await core.apiKeys.revoke(tenant.companyId, keyId, tenant.subject))) throw new Refused(404, "That key was not found, or is already stopped.");
      return json({ status: "stopped" });
    },
  },
  {
    method: "POST", path: /^\/settings$/, op: "change_settings",
    run: async ({ auth, request, tenant }) => {
      const { name } = await bodyOf(request, z.strictObject({ name: Name }));
      await auth.api.updateOrganization({ headers: request.headers, body: { data: { name }, organizationId: tenant.companyId } });
      return json({ status: "changed" });
    },
  },
  {
    method: "POST", path: /^\/whatsapp\/link-code$/, op: "link_own_number",
    run: async ({ request, core, tenant }) => {
      await bodyOf(request, Empty);
      if (core.whatsapp === null) throw new Refused(409, "WhatsApp is not set up yet.");
      const code = newLinkCode();
      const expiresAt = core.now() + LINK_CODE_TTL_MS;
      const { companyId, shopId, subject } = tenant;
      await core.numbers.createCode({ companyId, shopId, subject, codeHash: await hashLinkCode(code), expiresAt });
      return json({ code, expiresAt }, 201);
    },
  },
  {
    method: "POST", path: /^\/whatsapp\/unlink$/, op: "link_own_number",
    run: async ({ request, core, tenant }) => {
      await bodyOf(request, Empty);
      await core.numbers.unlinkMember(tenant.companyId, tenant.subject);
      return json({ status: "unlinked" });
    },
  },
  {
    method: "POST", path: /^\/expiry-run$/, op: "start_expiry_run",
    run: async ({ request, env, core, tenant }) => {
      await bodyOf(request, Empty);
      const { store } = await requireExpiryRuntime(env);
      const period = karachiDate(core.now()).slice(0, 7);
      // One run per company and month: asking again finds the same run.
      try {
        await startExpiryRun({ workflow: cloudflareWorkflowPort(env.EXPIRY_RETURN), store, workers: core.workers, companyId: tenant.companyId, period, startedBy: { subject: tenant.subject, requestId: crypto.randomUUID() } });
      } catch (error) {
        if (error instanceof NotAllowed) throw new Refused(409, RUN_PAUSED);
        throw error;
      }
      return json({ status: "started", period }, 202);
    },
  },
  {
    method: "POST", path: /^\/return-drafts$/, op: "review_return_draft",
    run: async ({ request, env, tenant }) => {
      await bodyOf(request, Empty);
      const drafts = await surfaceReturnDrafts(await requireExpiryRuntime(env), tenant);
      return json({ drafts: drafts.map(({ draftId, distributor, lines, url }) => ({ draftId, distributor, batches: lines.length, url })) });
    },
  },
];

/** For someone signed in but not yet in a company. */
async function join(path: string, { request, auth }: { request: Request; auth: Auth }, member: boolean): Promise<Response | null> {
  if (request.method !== "POST" || (path !== "/company" && path !== "/invitations/accept")) return null;
  if (path === "/company") {
    const { name } = await bodyOf(request, z.strictObject({ name: Name }));
    if (member) throw new Refused(409, "You already belong to a shop.");
    await auth.api.createOrganization({ headers: request.headers, body: { name, slug: crypto.randomUUID() } });
    return json({ status: "created" }, 201);
  }
  const { invitationId } = await bodyOf(request, z.strictObject({ invitationId: Id }));
  if (member) throw new Refused(409, "You already belong to a shop.");
  await auth.api.acceptInvitation({ headers: request.headers, body: { invitationId } });
  return json({ status: "joined" });
}

async function answer(request: Request, env: Cloudflare.Env, core: CustomerCore, { auth, actAs }: AuthHandle): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.slice("/api/v1".length);
  // A browser sends Origin with every POST, so another site cannot use this person's cookie.
  if (request.method !== "GET" && request.headers.get("origin") !== core.baseUrl) throw new Refused(403, "That request came from another site.");
  if (url.search !== "") throw new Refused(400, "This address takes no options.");

  const caller = await resolveCaller(auth, core.port, request);
  if (caller.kind === "signed_out") throw new Refused(401, "Please sign in.");
  actAs(caller.person.userId);
  const joined = await join(path, { request, auth }, caller.kind === "member");
  if (joined !== null) return joined;
  if (caller.kind === "no_company") throw new Refused(403, "You do not belong to a shop.");

  const matching = ROUTES.filter((r) => r.path.test(path));
  if (matching.length === 0) throw new Refused(404, "Not found.");
  const route = matching.find((r) => r.method === request.method);
  if (route === undefined) throw new Refused(405, "Not allowed.");
  const { person, tenant, companyName } = caller;
  if (route.op !== null && !(await core.door.may(tenant, route.op))) throw new Refused(403, "Your role does not allow that.");
  return route.run({ request, env, core, auth, person, tenant, companyName, params: route.path.exec(path)!.slice(1) });
}

export async function handleApi(request: Request, env: Cloudflare.Env, core: CustomerCore, handle: AuthHandle): Promise<Response> {
  try {
    return await answer(request, env, core, handle);
  } catch (error) {
    if (error instanceof Refused) return json({ error: error.message }, error.status);
    // Better Auth's own refusals, such as removing the only owner.
    const status = (error as { statusCode?: unknown })?.statusCode;
    if (typeof status === "number" && status >= 400 && status < 500) {
      return json({ error: error instanceof Error ? error.message : "Refused." }, status);
    }
    console.error("an app request failed", problemOf(error));
    return json({ error: "Something went wrong. Nothing was confirmed; check before you try again." }, 500);
  }
}
