/**
 * The one place that works out who is calling and for which company. The company comes
 * from the signed-in person's membership and nothing else: not the URL, a header, the
 * body or a message. Membership and role are read from the ledger on every request, so
 * removing someone counts from their next request.
 */
import type { DsorPort } from "../dsor/port.ts";
import type { SignedIn, TenantContext } from "../dsor/types.ts";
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
  const person: Person = { userId, email, name };

  const { adapter } = await auth.$context;
  const member = await adapter.findOne<{ organizationId: string }>({
    model: "member",
    where: [{ field: "userId", value: userId }],
  });
  if (member === null) return { kind: "no_company", person };

  const [company, membership] = await Promise.all([
    port.getCompany(member.organizationId),
    port.getMembership(member.organizationId, userId),
  ]);
  const shop = company?.shops.find((s) => membership?.shopIds.includes(s.shopId));
  if (company?.status !== "active" || membership?.status !== "active" || shop === undefined) {
    return { kind: "no_company", person };
  }
  return {
    kind: "member",
    person,
    companyName: company.name,
    tenant: {
      companyId: company.companyId,
      shopId: shop.shopId,
      subject: userId,
      role: membership.role,
      auth: { method: "session", detail: "signed-in session" },
    },
  };
}

export async function signedInAs(auth: Auth, port: DsorPort, request: Request): Promise<SignedIn | null> {
  const caller = await resolveCaller(auth, port, request);
  return caller.kind === "member" ? { companyId: caller.tenant.companyId, subject: caller.tenant.subject } : null;
}
