/** Step 20: the WhatsApp channel. Numbers, people and bills are made up; nothing is sent to Meta. */
import { afterEach, describe, expect, it } from "vitest";
import { billRead, linkPhone, NOW, overrideCustomer, tokenIn, twoCompanies, until, VERIFY, whatsapp } from "./world.ts";

afterEach(() => overrideCustomer(null));
const settle = () => new Promise((r) => setTimeout(r, 400));

describe("step 20 WhatsApp channel", () => {
  it("answers Meta's address check only with the right word", async () => {
    const w = await twoCompanies();
    const ask = (token: string) => w.call(`/channels/whatsapp?hub.mode=subscribe&hub.challenge=12345&hub.verify_token=${token}`);
    expect(await ask(VERIFY)).toMatchObject({ status: 200, text: "12345" });
    expect((await ask("wrong")).status).toBe(403);
  });

  it("refuses a call without a valid signature", async () => {
    const w = await twoCompanies();
    for (const signature of ["", "sha256=", `sha256=${"0".repeat(64)}`, "nonsense"]) {
      expect((await whatsapp(w, { from: "demo-phone-x", text: "hello", signature })).status).toBe(401);
    }
    await settle();
    expect(w.sent).toEqual([]);
  });

  it("gives an unlinked number only an invitation", async () => {
    const w = await twoCompanies();
    await whatsapp(w, { from: "demo-phone-x", text: "Which medicines expire soon?" });
    await until(() => w.sent.length > 0);
    await settle();
    expect(w.sent).toHaveLength(1);
    expect(w.sent[0].text).toContain("/app");
    expect(w.sent[0].text).not.toMatch(/ALPHA|BRAVO/);
  });

  it("links one number to one member with a one-time code that expires", async () => {
    const w = await twoCompanies();
    const code = (await w.call("/api/v1/whatsapp/link-code", { cookie: w.ownerA.cookie, body: {} })).json.code;
    w.clock.now += 11 * 60_000;
    await whatsapp(w, { from: "demo-phone-a", text: `LINK ${code}` });
    await until(() => w.sent.length === 1);
    expect(w.numbers.links).toEqual([]);

    await linkPhone(w, w.ownerA, "demo-phone-a");
    expect(w.numbers.links).toHaveLength(1);
    // The same phone cannot be taken over by another company's member.
    await linkPhone(w, w.ownerB, "demo-phone-a");
    expect(w.numbers.links).toMatchObject([{ subject: w.ownerA.userId, companyId: w.a }]);
    await whatsapp(w, { from: "demo-phone-z", text: `LINK ${code}` });
    await until(() => w.sent.some((m) => m.to === "demo-phone-z"));
    expect(w.numbers.links).toHaveLength(1);
  });

  it("runs a linked number's message as that member, in that member's company", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    await linkPhone(w, w.ownerB, "demo-phone-b");
    for (const [phone, own, other] of [["demo-phone-a", "ALPHA-1", "BRAVO-1"], ["demo-phone-b", "BRAVO-1", "ALPHA-1"]]) {
      const before = w.sent.length;
      await whatsapp(w, { from: phone, text: "Which medicines expire soon?" });
      const reply = await until(() => w.sent[before]);
      expect(reply.to).toBe(phone);
      expect(reply.text).toContain(own);
      expect(reply.text).not.toContain(other);
    }
    expect((await w.port.snapshot(w.a)).decisions.every((d) => d.subject === w.ownerA.userId)).toBe(true);
  });

  it("records a bill sent as a photo, through the door and the signed link, and handles a repeat once", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.photos.bill = billRead();
    const before = w.sent.length;
    const say = { from: "demo-phone-a", text: "bill photo", photo: "bill", id: "wamid.same" };
    await whatsapp(w, say);
    await whatsapp(w, say);
    const link = await until(() => w.sent.slice(before).find((m) => m.text.includes("token=")));
    await whatsapp(w, say);
    await settle();
    expect((await w.port.snapshot(w.a)).proposals).toHaveLength(1);
    expect(w.sent.slice(before).filter((m) => m.text.includes("token="))).toHaveLength(1);

    const done = await w.call("/api/v1/approvals/decide", { cookie: w.ownerA.cookie, body: { token: tokenIn(link.text), decision: "approve" } });
    expect(done.json).toMatchObject({ status: "approved" });
    await until(() => w.sent.some((m) => m.text.includes("Recorded bill INV-20")));
    const book = await w.port.snapshot(w.a);
    expect(book.postings).toHaveLength(1);
    expect(book.stock.map((s) => s.batch).sort()).toEqual(["ALPHA-1", "NEW-1"]);
  });

  it("never takes a chat reply as an approval", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.photos.bill = billRead();
    await whatsapp(w, { from: "demo-phone-a", text: "bill photo", photo: "bill" });
    const link = await until(() => w.sent.find((m) => m.text.includes("token=")));
    for (const text of ["yes", "approve", "I approve it", tokenIn(link.text), `approve ${link.text}`]) {
      const before = w.sent.length;
      await whatsapp(w, { from: "demo-phone-a", text });
      await until(() => w.sent.length > before);
    }
    const book = await w.port.snapshot(w.a);
    expect(book.postings).toEqual([]);
    expect(book.proposals.every((p) => p.status === "pending_approval")).toBe(true);
  });

  it("holds a message for someone who has not written in 24 hours", async () => {
    const w = await twoCompanies();
    const viewer = await w.join(w.ownerA, "viewer-a", "viewer");
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.clock.now = NOW + 25 * 3_600_000;
    await linkPhone(w, viewer, "demo-phone-v");
    w.photos.bill = billRead();
    const before = w.sent.length;
    await whatsapp(w, { from: "demo-phone-v", text: "bill photo", photo: "bill" });
    await until(() => w.sent.length > before);
    await settle();
    expect(w.sent.slice(before).every((m) => m.to === "demo-phone-v")).toBe(true);
    // The owner still finds it in the signed-in app.
    expect((await w.call("/api/v1/approvals", { cookie: w.ownerA.cookie })).json.approvals).toHaveLength(1);
  });

  it("answers a message Meta delivers again only once, also after it was handled", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    const before = w.sent.length;
    // The inbox answers this one itself, so no later check can hide a repeat.
    const say = { from: "demo-phone-a", type: "audio", id: "wamid.again" };
    await whatsapp(w, say);
    await until(() => w.sent[before]);
    await settle();
    await whatsapp(w, say);
    await settle();
    expect(w.sent.slice(before)).toHaveLength(1);
  });

  it("stops when the person says STOP, and explains what it cannot read", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    const before = w.sent.length;
    await whatsapp(w, { from: "demo-phone-a", type: "audio" });
    expect((await until(() => w.sent[before])).text).toContain("voice notes");
    await whatsapp(w, { from: "demo-phone-a", text: "STOP" });
    await until(() => w.numbers.links.length === 0);
  });
});
