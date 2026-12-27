/** Step 24: one group for each finding the founder marked "fix" (venture/docs/security-review.md). Everyone is made up. */
import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { afterEach, describe, expect, it } from "vitest";
import worker from "../src/index.ts";
import { normalizeBillRead } from "../src/dsor/door.ts";
import type { RecordedBillRead } from "../src/dsor/types.ts";
import { billRead, linkPhone, overrideCustomer, testEnv, tokenIn, twoCompanies, until, whatsapp } from "./tenant/world.ts";

afterEach(() => overrideCustomer(null));

/** The front door itself, for calls the usual helper would not make. */
async function door(request: Request): Promise<Response> {
  const ctx = createExecutionContext();
  const response = await worker.fetch(request, testEnv, ctx);
  await waitOnExecutionContext(ctx);
  return response;
}

const lineOf = (expiry: string | null, expiryRaw: string | null, billDate: string | null = "2026-12-25") =>
  normalizeBillRead({ is_bill: true, billDate, lines: [{ medicine: "M", batch: "B", expiry, expiryRaw, quantity: 1, unitPricePkr: "1.00" }] } as unknown as RecordedBillRead, "2026-12-27").lines[0];

describe("finding 1: a date that disagrees with the print is marked", () => {
  it.each([
    ["2029-03-31", "03/27"], ["2027-08-31", "03/27"], ["2029-03-31", "MAR 2027"], ["2029-03-31", "Exp: 03-2027"],
    ["2029-01-05", "05/01/2027"], ["2027-01-25", "05/01/2027"], ["2027-05-01", "05/01/2027"],
  ])("%s read from a printed %s", (expiry, printed) => {
    const line = lineOf(expiry, printed);
    expect(line).toMatchObject({ uncertain: true, uncertainFields: ["expiry"] });
    expect(line.notes.join()).toContain(printed);
  });

  it.each([["2027-03-31", "smudge"], ["2027-03-31", "13/27"], ["2027-03-31", null]])("%s with a print that can't be compared: %s", (expiry, printed) => {
    expect(lineOf(expiry, printed)).toMatchObject({ uncertain: true, uncertainFields: ["expiry"] });
  });

  it.each([
    ["2027-03-31", "03/27"], ["2027-03-31", "3-2027"], ["2027-03-31", "Mar-27"], ["2027-03-31", "EXP MARCH 2027"], ["2027-03-31", "2027/03"],
    ["2027-01-05", "05/01/2027"], ["2027-01-05", "5.1.27"], ["2027-01-05", "05 Jan 2027"], ["2027-01-05", "2027-01-05"],
  ])("%s from a printed %s is not marked", (expiry, printed) => {
    expect(lineOf(expiry, printed)).toMatchObject({ expiry, uncertain: false, uncertainFields: [], notes: [] });
  });

  it.each([
    ["before the bill's own date", "2027-01-31", "01/27", "2027-02-05"], ["already passed", "2026-11-30", "11/26", null], ["more than 5 years ahead", "2062-01-31", "01/62", "2026-12-25"],
  ])("a date that matches the print but is %s is marked too", (said, expiry, printed, billDate) => {
    const line = lineOf(expiry, printed, billDate);
    expect(line).toMatchObject({ expiry, uncertain: true, uncertainFields: ["expiry"] });
    expect(line.notes.join()).toContain(said);
  });

  it("reaches the owner in the chat and on the signed page", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.photos.bill = billRead({ lines: [{ medicine: "ORS Sachet (made-up)", batch: "NEW-1", expiry: "2029-03-31", expiryRaw: "03/27", quantity: 6, unitPricePkr: "45.00" }] });
    await whatsapp(w, { from: "demo-phone-a", photo: "bill" });
    const link = await until(() => w.sent.find((m) => m.text.includes("token=")));
    expect(link.text).toContain("(check: expiry)");
    const opened = await w.call("/api/v1/approvals/open", { cookie: w.ownerA.cookie, body: { token: tokenIn(link.text) } });
    expect(opened.json.view.bill.lines[0]).toMatchObject({ uncertain: true, uncertainFields: ["expiry"], expiryRaw: "03/27" });
  });
});

describe("finding 3: only https", () => {
  it("sends a page to https, refuses a password sent without it, and tells the browser to remember", async () => {
    const w = await twoCompanies();
    const page = await door(new Request("http://door.expiry-tracking.invalid/app?next=x", { redirect: "manual" }));
    expect([page.status, page.headers.get("location")]).toEqual([308, "https://door.expiry-tracking.invalid/app?next=x"]);
    const typed = { email: w.ownerA.email, password: "made-up owner-a password" };
    const sent = await door(new Request("http://door.expiry-tracking.invalid/api/auth/sign-in/email", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(typed) }));
    expect(sent.status).toBe(403);
    expect(sent.headers.get("set-cookie")).toBeNull();
    expect((await w.call("/app")).headers.get("strict-transport-security")).toBe("max-age=31536000");
  });
});

describe("finding 4: a lost phone can be signed out", () => {
  it("ends every other session of that person, and nobody else's", async () => {
    const w = await twoCompanies();
    const phone = await w.call("/api/auth/sign-in/email", { body: { email: w.ownerA.email, password: "made-up owner-a password" } });
    const lost = phone.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
    const me = async (cookie: string) => (await w.call("/api/v1/me", { cookie })).status;
    expect(await me(lost)).toBe(200);
    expect((await w.call("/api/auth/revoke-other-sessions", { body: {} })).status).toBe(401);
    expect((await w.call("/api/auth/revoke-other-sessions", { cookie: w.ownerA.cookie, body: {} })).status).toBe(200);
    expect([await me(lost), await me(w.ownerA.cookie), await me(w.ownerB.cookie)]).toEqual([401, 200, 200]);
    expect((await w.call("/app")).text).toContain("Sign out my other devices");
  });
});

describe("finding 7: a very large call is refused before it is read", () => {
  it.each([["/channels/whatsapp", 3], ["/webhooks/distributor-confirmation", 0.25], ["/api/v1/company", 0.25], ["/api/auth/sign-in/email", 0.25], ["/mcp", 0.25]])("%s", async (path, limitMb) => {
    const w = await twoCompanies();
    // Doesn't say its size, so only a reader that counts can stop early.
    let sent = 0;
    const huge = new ReadableStream<Uint8Array>({ pull(c) { sent += 65_536; c.enqueue(new Uint8Array(65_536)); if (sent >= 6_000_000) c.close(); } });
    const answer = await door(new Request(`https://door.expiry-tracking.invalid${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: huge, duplex: "half" } as RequestInit));
    expect(answer.status).toBe(413);
    expect(sent).toBeLessThan((limitMb + 0.5) * 1024 * 1024);
  });
});
