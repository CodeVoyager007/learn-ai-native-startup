/**
 * The one place that works out who is calling and for which company, for the app (a session)
 * and for the connector (a verified token). The company comes from the person's membership and nothing else: not the URL, a header, the
 * body or a message. Membership and role are read from the ledger on every request, so
 * removing someone counts from their next request.
 */
import type { DsorPort } from "../dsor/port.ts";
import type { SignedIn, TenantAuth, TenantContext } from "../dsor/types.ts";
import type { Auth } from "./auth.ts";

export type Person = { userId: string; email: string; name: string };

export type Caller =
  | { kind: "signed_out" }
  | { kind: "no_company"; person: Person }
  | { kind: "member"; person: Person; tenant: TenantContext; companyName: string };

export async function resolveCaller(auth: Auth, port: DsorPort, request: Request): Promise<Caller> {
  const session = await auth.api.getSession({ headers: request.headers });
  if (session === null) return { kind: "signed_out" };
  const { id: userId, email, name } = session.user;
  return companyOf(auth, port, { userId, email, name }, { method: "session", detail: "signed-in session" });
}

/** For the connector: the user ID comes from a token whose signature, expiry and audience were checked. */
export async function resolveTokenCaller(auth: Auth, port: DsorPort, userId: string | undefined): Promise<Caller> {
  if (!userId) return { kind: "signed_out" };
  const { adapter } = await auth.$context;
  const user = await adapter.findOne<{ email: string; name: string }>({ model: "user", where: [{ field: "id", value: userId }] });
  if (user === null) return { kind: "signed_out" };
  return companyOf(auth, port, { userId, email: user.email, name: user.name }, { method: "oauth", detail: "connector in an AI app" });
}

async function companyOf(auth: Auth, port: DsorPort, person: Person, how: TenantAuth): Promise<Caller> {
  const { userId } = person;
  const { adapter } = await auth.$context;
  const member = await adapter.findOne<{ organizationId: string }>({
    model: "member",
    where: [{ field: "userId", value: userId }],
  });
  if (member === null) return { kind: "no_company", person };

  const found = await tenantOf(port, member.organizationId, userId, how);
  return found === null ? { kind: "no_company", person } : { kind: "member", person, ...found };
}

/** For a shop's own software: the company and the person who made the key come from the stored key, never from the request. */
export const resolveKeyCaller = (port: DsorPort, key: { companyId: string; createdBy: string }) =>
  tenantOf(port, key.companyId, key.createdBy, { method: "api_key", detail: "the shop's own software" });

async function tenantOf(port: DsorPort, companyId: string, userId: string, auth: TenantAuth): Promise<{ companyName: string; tenant: TenantContext } | null> {
  const [company, membership] = await Promise.all([port.getCompany(companyId), port.getMembership(companyId, userId)]);
  const shop = company?.shops.find((s) => membership?.shopIds.includes(s.shopId));
  if (company?.status !== "active" || membership?.status !== "active" || shop === undefined) return null;
  return { companyName: company.name, tenant: { companyId: company.companyId, shopId: shop.shopId, subject: userId, role: membership.role, auth } };
}

export async function signedInAs(auth: Auth, port: DsorPort, request: Request): Promise<SignedIn | null> {
  const caller = await resolveCaller(auth, port, request);
  return caller.kind === "member" ? { companyId: caller.tenant.companyId, subject: caller.tenant.subject } : null;
}
