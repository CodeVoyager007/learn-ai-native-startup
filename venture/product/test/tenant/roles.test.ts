/** Step 20: the founder's role table. Everyone may send; a reviewer may not approve their own. Made-up data. */
import { afterEach, describe, expect, it } from "vitest";
import { mayApprove, mayDo, ROLE_TABLE } from "../../src/tenant/roles.ts";
import { billRead, linkPhone, overrideCustomer, tokenIn, twoCompanies, until, whatsapp } from "./world.ts";

afterEach(() => overrideCustomer(null));

async function shop() {
  const w = await twoCompanies();
  const reviewer = await w.join(w.ownerA, "reviewer-a", "reviewer");
  const viewer = await w.join(w.ownerA, "viewer-a", "viewer");
  await linkPhone(w, w.ownerA, "demo-phone-a");
  await linkPhone(w, reviewer, "demo-phone-r");
  await linkPhone(w, viewer, "demo-phone-v");
  w.photos.bill = billRead();
  const sendBill = async (from: string) => {
    const before = w.sent.length;
    await whatsapp(w, { from, text: "bill photo", photo: "bill" });
    await until(() => w.sent.slice(before).some((m) => m.text.includes("token=")) && w.sent.slice(before).some((m) => m.to === from));
    return w.sent.slice(before);
  };
  const link = async (person: { cookie: string }) => {
    const [proposal] = (await w.port.snapshot(w.a)).proposals;
    return w.call(`/api/v1/approvals/${proposal.proposalId}/link`, { cookie: person.cookie, body: {} });
  };
  const decide = (person: { cookie: string }, token: string) =>
    w.call("/api/v1/approvals/decide", { cookie: person.cookie, body: { token, decision: "approve" } });
  return { ...w, reviewer, viewer, sendBill, link, decide };
}

describe("step 20 role table", () => {
  it("matches the founder's decision and denies anything not listed", () => {
    for (const role of ["owner", "reviewer", "viewer"] as const) {
      for (const op of ["list_expiring_stock", "save_bill_draft", "record_return"]) expect(mayDo(role, op)).toBe(true);
      expect(mayDo(role, "something_new")).toBe(false);
      expect(mayDo(role, "toString")).toBe(false);
    }
    for (const op of ["invite_member", "remove_member", "change_role", "change_settings", "start_expiry_run"]) {
      expect(ROLE_TABLE[op as keyof typeof ROLE_TABLE]).toEqual(["owner"]);
    }
    expect(mayApprove({ role: "owner", subject: "o" }, "o")).toBe(true);
    expect(mayApprove({ role: "reviewer", subject: "r" }, "v")).toBe(true);
    expect(mayApprove({ role: "reviewer", subject: "r" }, "r")).toBe(false);
    expect(mayApprove({ role: "viewer", subject: "v" }, "o")).toBe(false);
  });

  it("a viewer can send a bill, gets no approval link, and cannot approve it", async () => {
    const s = await shop();
    const messages = await s.sendBill("demo-phone-v");
    expect(messages.filter((m) => m.to === "demo-phone-v").some((m) => m.text.includes("token="))).toBe(false);
    const toOwner = messages.find((m) => m.to === "demo-phone-a")!;
    expect((await s.link(s.viewer)).status).toBe(403);
    expect((await s.decide(s.viewer, tokenIn(toOwner.text))).status).toBe(403);
    expect((await s.call("/api/v1/approvals", { cookie: s.viewer.cookie })).status).toBe(403);
    expect((await s.port.snapshot(s.a)).postings).toEqual([]);
    expect((await s.decide(s.ownerA, tokenIn(toOwner.text))).json).toMatchObject({ status: "approved" });
    expect((await s.port.snapshot(s.a)).postings).toHaveLength(1);
  });

  it("a reviewer approves what someone else sent, and is recorded as the one who decided", async () => {
    const s = await shop();
    await s.sendBill("demo-phone-v");
    const made = await s.link(s.reviewer);
    expect(made.status).toBe(201);
    expect((await s.decide(s.reviewer, tokenIn(made.json.url))).json).toMatchObject({ status: "approved" });
    const book = await s.port.snapshot(s.a);
    expect(book.postings).toHaveLength(1);
    expect(book.decisions.find((d) => d.op === "approve_bill")).toMatchObject({ subject: s.reviewer.userId, role: "reviewer" });
  });

  it("a reviewer cannot approve what they sent themselves", async () => {
    const s = await shop();
    const messages = await s.sendBill("demo-phone-r");
    expect(messages.filter((m) => m.to === "demo-phone-r").some((m) => m.text.includes("token="))).toBe(false);
    expect((await s.link(s.reviewer)).status).toBe(403);
    const token = tokenIn(messages.find((m) => m.to === "demo-phone-a")!.text);
    expect((await s.decide(s.reviewer, token)).status).toBe(403);
    expect((await s.port.snapshot(s.a)).postings).toEqual([]);
  });

  it("only the owner invites, changes roles, removes people and changes settings", async () => {
    const s = await shop();
    for (const person of [s.reviewer, s.viewer]) {
      for (const [path, body] of [
        ["/api/v1/invitations", { email: "new@example.com", role: "viewer" }],
        ["/api/v1/members/role", { userId: s.viewer.userId, role: "owner" }],
        ["/api/v1/members/remove", { userId: s.viewer.userId }],
        ["/api/v1/settings", { name: "New name" }],
      ] as const) {
        expect([path, (await s.call(path, { cookie: person.cookie, body })).status]).toEqual([path, 403]);
      }
    }
    expect((await s.call("/api/v1/settings", { cookie: s.ownerA.cookie, body: { name: "Alpha Two (made-up)" } })).status).toBe(200);
  });

  it("a role change counts on the next request, also for a link already sent", async () => {
    const s = await shop();
    await s.sendBill("demo-phone-v");
    const made = await s.link(s.reviewer);
    expect((await s.call("/api/v1/members/role", { cookie: s.ownerA.cookie, body: { userId: s.reviewer.userId, role: "viewer" } })).status).toBe(200);
    expect((await s.decide(s.reviewer, tokenIn(made.json.url))).status).toBe(403);
    expect((await s.port.snapshot(s.a)).postings).toEqual([]);
  });

  it("lets a person belong to one company, and only the invited email accept", async () => {
    const s = await shop();
    expect((await s.call("/api/v1/company", { cookie: s.ownerA.cookie, body: { name: "Second" } })).status).toBe(409);
    const stranger = await s.signUp("stranger");
    const invited = await s.call("/api/v1/invitations", { cookie: s.ownerA.cookie, body: { email: "someone-else@example.com", role: "viewer" } });
    const invitationId = new URL(invited.json.url).searchParams.get("invite");
    expect((await s.call("/api/v1/invitations/accept", { cookie: stranger.cookie, body: { invitationId } })).status).toBe(403);
    expect((await s.call("/api/v1/invitations/accept", { cookie: s.ownerB.cookie, body: { invitationId } })).status).toBe(409);
  });
});
