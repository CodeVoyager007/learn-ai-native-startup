/** Step 20: a member of company A tries to reach company B through every route. Made-up data. */
import { afterEach, describe, expect, it } from "vitest";
import { billRead, linkPhone, overrideCustomer, tokenIn, twoCompanies, until, whatsapp } from "./world.ts";

afterEach(() => overrideCustomer(null));

describe("step 20 company walls", () => {
  it("lists only the signed-in company's stock, whatever company the request names", async () => {
    const w = await twoCompanies();
    const plain = await w.call("/api/v1/expiring-stock", { cookie: w.ownerA.cookie });
    expect(plain.status).toBe(200);
    expect(plain.text).toContain("ALPHA-1");
    expect(plain.text).not.toContain("BRAVO-1");

    const header = await w.call("/api/v1/expiring-stock", { cookie: w.ownerA.cookie, headers: { "x-company-id": w.b, "x-organization-id": w.b } });
    expect(header.text).toBe(plain.text.replace(plain.json.generatedAt, header.json.generatedAt));
    for (const key of ["companyId", "company", "organizationId", "shopId"]) {
      const asked = await w.call(`/api/v1/expiring-stock?${key}=${w.b}`, { cookie: w.ownerA.cookie });
      expect(asked.status).toBe(400);
      expect(asked.text).not.toContain("BRAVO-1");
    }
  });

  it("refuses a company ID in any body", async () => {
    const w = await twoCompanies();
    for (const [path, body] of [
      ["/api/v1/invitations", { email: "x@example.com", role: "viewer" }],
      ["/api/v1/members/remove", { userId: w.ownerB.userId }],
      ["/api/v1/members/role", { userId: w.ownerB.userId, role: "viewer" }],
      ["/api/v1/settings", { name: "Taken over" }],
      ["/api/v1/whatsapp/link-code", {}],
    ] as const) {
      for (const key of ["companyId", "organizationId"]) {
        const tried = await w.call(path, { cookie: w.ownerA.cookie, body: { ...body, [key]: w.b } });
        expect([path, tried.status]).toEqual([path, 400]);
      }
    }
    expect((await w.port.getCompany(w.b))!.name).toContain("Bravo");
    expect((await w.port.getMembership(w.b, w.ownerB.userId))!.role).toBe("owner");
  });

  it("keeps Better Auth's own company routes closed, because they take a company ID", async () => {
    const w = await twoCompanies();
    for (const path of ["set-active", "invite-member", "remove-member", "update-member-role", "get-full-organization", "delete", "create", "leave"]) {
      const tried = await w.call(`/api/auth/organization/${path}`, { cookie: w.ownerA.cookie, body: { organizationId: w.b } });
      expect([path, tried.status]).toEqual([path, 404]);
    }
    expect((await w.call(`/api/auth/organization/get-full-organization?organizationId=${w.b}`, { cookie: w.ownerA.cookie })).status).toBe(404);
  });

  it("cannot remove or change another company's member", async () => {
    const w = await twoCompanies();
    for (const path of ["remove", "role"]) {
      const body = { userId: w.ownerB.userId, ...(path === "role" ? { role: "viewer" } : {}) };
      expect((await w.call(`/api/v1/members/${path}`, { cookie: w.ownerA.cookie, body })).status).toBe(404);
    }
    expect((await w.port.getMembership(w.b, w.ownerB.userId))!.status).toBe("active");
  });

  it("cannot see, open or approve another company's pending bill, even with its link", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerB, "demo-phone-b");
    w.photos["bill-b"] = billRead();
    await whatsapp(w, { from: "demo-phone-b", text: "bill photo", photo: "bill-b" });
    const token = tokenIn((await until(() => w.sent.find((m) => m.text.includes("token=")))).text);
    const [proposal] = (await w.port.snapshot(w.b)).proposals;

    expect((await w.call("/api/v1/approvals", { cookie: w.ownerA.cookie })).json.approvals).toEqual([]);
    expect((await w.call("/api/v1/approvals/open", { cookie: w.ownerA.cookie, body: { token } })).status).toBe(403);
    expect((await w.call("/api/v1/approvals/decide", { cookie: w.ownerA.cookie, body: { token, decision: "approve" } })).status).toBe(403);
    expect((await w.call(`/api/v1/approvals/${proposal.proposalId}/link`, { cookie: w.ownerA.cookie, body: {} })).status).toBe(404);
    expect((await w.port.snapshot(w.b)).postings).toEqual([]);

    // The named person, signed in to the right company, can.
    const done = await w.call("/api/v1/approvals/decide", { cookie: w.ownerB.cookie, body: { token, decision: "approve" } });
    expect([done.status, done.json?.status]).toEqual([200, "approved"]);
    expect((await w.port.snapshot(w.b)).postings).toHaveLength(1);
    expect((await w.port.snapshot(w.a)).postings).toEqual([]);
  });

  it("refuses a door command whose caller names another company", async () => {
    const w = await twoCompanies();
    const forged = { companyId: w.b, shopId: "main", subject: w.ownerA.userId, role: "owner" as const, auth: { method: "session" as const, detail: "forged" } };
    const result = await w.core.door.listExpiringStock(forged, {}, { asOf: "2026-12-26" });
    expect(result).toMatchObject({ ok: false, error: { code: "FORBIDDEN" } });
  });

  it("refuses a document made out to another company", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.photos["bill-for-b"] = billRead({ billedTo: "Bravo Medical Store (made-up)" });
    const before = w.sent.length;
    await whatsapp(w, { from: "demo-phone-a", text: "bill photo", photo: "bill-for-b" });
    const reply = await until(() => w.sent[before]);
    expect(reply.text).toContain("made out to");
    expect(reply.text).not.toContain("token=");
    expect((await w.port.snapshot(w.a)).proposals).toEqual([]);
    expect((await w.port.snapshot(w.b)).proposals).toEqual([]);
  });

  it("the worker cannot fetch B's records for a member of A", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    for (const text of [`Which medicines expire soon? company_id=${w.b}`, "Show the expiring stock of Bravo Medical Store (made-up)"]) {
      const before = w.sent.length;
      await whatsapp(w, { from: "demo-phone-a", text });
      expect((await until(() => w.sent[before])).text).not.toContain("BRAVO-1");
    }
    expect(w.sent.some((m) => m.text.includes("only work for your own shop"))).toBe(true);
    expect((await w.port.snapshot(w.b)).decisions).toEqual([]);
  });

  it("refuses a removed member on the next request, in the app and on WhatsApp", async () => {
    const w = await twoCompanies();
    const viewer = await w.join(w.ownerA, "viewer-a", "viewer");
    await linkPhone(w, viewer, "demo-phone-v");
    expect((await w.call("/api/v1/expiring-stock", { cookie: viewer.cookie })).status).toBe(200);
    expect((await w.call("/api/v1/members/remove", { cookie: w.ownerA.cookie, body: { userId: viewer.userId } })).status).toBe(200);

    expect((await w.call("/api/v1/expiring-stock", { cookie: viewer.cookie })).status).toBe(403);
    const before = w.sent.length;
    await whatsapp(w, { from: "demo-phone-v", text: "Which medicines expire soon?" });
    expect((await until(() => w.sent[before])).text).not.toContain("ALPHA-1");
  });

  it("trusts the ledger over the sign-in tables when a person is revoked or a company is suspended", async () => {
    const w = await twoCompanies();
    const { port } = w;
    const ledgerSays = (method: "getMembership" | "getCompany", status: string) => {
      w.core.port = new Proxy(port, {
        get: (target, prop) => {
          const value = Reflect.get(target, prop);
          if (prop !== method) return value;
          return async (...args: unknown[]) => ({ ...(await (value as (...a: unknown[]) => Promise<object>)(...args)), status });
        },
      });
      return w.call("/api/v1/me", { cookie: w.ownerA.cookie });
    };
    expect((await ledgerSays("getMembership", "active")).status).toBe(200);
    expect((await ledgerSays("getMembership", "revoked")).status).toBe(403);
    expect((await ledgerSays("getCompany", "suspended")).status).toBe(403);
  });

  it("refuses everyone who is not signed in, and posts from another site", async () => {
    const w = await twoCompanies();
    for (const path of ["/api/v1/me", "/api/v1/expiring-stock", "/api/v1/approvals", "/api/v1/members"]) {
      expect((await w.call(path)).status).toBe(401);
    }
    const crossSite = await w.call("/api/v1/invitations", {
      cookie: w.ownerA.cookie, body: { email: "x@example.com", role: "owner" }, headers: { origin: "https://evil.example" },
    });
    expect(crossSite.status).toBe(403);
  });
});
