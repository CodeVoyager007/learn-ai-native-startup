/** Step 20: sends that cannot be confirmed, the pages, and the monthly run from the app. Made-up data. */
import { afterEach, describe, expect, it } from "vitest";
import { overrideExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { splitText } from "../../src/slice/slice-worker.ts";
import { SendRefused } from "../../src/whatsapp/graph.ts";
import { MemoryRunStore } from "../step19-memory-store.ts";
import { billRead, linkPhone, overrideCustomer, twoCompanies, until, whatsapp } from "./world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
});
const settle = () => new Promise((r) => setTimeout(r, 400));

describe("step 20 edges", () => {
  it("never repeats a send it could not confirm, and still shows the approval in the app", async () => {
    for (const failure of [new Error("connection lost"), new SendRefused("Meta answered 400")]) {
      const w = await twoCompanies();
      await linkPhone(w, w.ownerA, "demo-phone-a");
      const tries: string[] = [];
      w.core.whatsapp!.sender.sendText = async (_to, text) => {
        tries.push(text);
        throw failure;
      };
      w.photos.bill = billRead();
      await whatsapp(w, { from: "demo-phone-a", text: "bill photo", photo: "bill" });
      await until(() => tries.length > 0);
      await whatsapp(w, { from: "demo-phone-a", text: "Which medicines expire soon?" });
      await until(() => tries.length > 1);
      await settle();
      expect(new Set(tries).size).toBe(tries.length);
      expect((await w.call("/api/v1/approvals", { cookie: w.ownerA.cookie })).json.approvals).toHaveLength(1);
    }
  });

  it("invites an unlinked number at most once a day", async () => {
    const w = await twoCompanies();
    const from = "demo-phone-once";
    await whatsapp(w, { from, text: "hello" });
    await until(() => w.sent.length === 1);
    await whatsapp(w, { from, text: "hello again" });
    await settle();
    expect(w.sent).toHaveLength(1);
  });

  it("cuts a long list into parts WhatsApp accepts, losing nothing", () => {
    const text = Array.from({ length: 300 }, (_, i) => `line ${i} of a long list`).join("\n");
    const parts = splitText(text);
    expect(parts.length).toBeGreaterThan(1);
    expect(parts.every((p) => p.length <= 4000)).toBe(true);
    expect(parts.join("\n")).toBe(text);
    expect(splitText("x".repeat(9000)).join("")).toBe("x".repeat(9000));
  });

  it("serves its pages locked down, with no shop data in them", async () => {
    const w = await twoCompanies();
    for (const path of ["/app", "/approvals?token=anything"]) {
      const page = await w.call(path, { cookie: w.ownerA.cookie });
      expect(page.status).toBe(200);
      expect(page.text).not.toMatch(/ALPHA-1|Alpha Medical/);
      expect(page.headers.get("content-security-policy")).toMatch(/default-src 'none'; script-src 'nonce-/);
      expect(page.headers.get("cache-control")).toBe("no-store");
    }
  });

  it("shows the monthly return drafts only to those who may decide them, from their own company", async () => {
    const w = await twoCompanies();
    const viewer = await w.join(w.ownerA, "viewer-a", "viewer");
    const store = new MemoryRunStore();
    overrideExpiryRuntime(async () => ({
      store, workers: w.workers, usage: w.usage, door: w.core.door, signer: w.core.signer, now: () => w.clock.now, webhookSecretFor: async () => null, signedIn: async () => null,
    }));
    const ask = (cookie: string, path = "/api/v1/return-drafts") => w.call(path, { cookie, body: {} });
    expect((await ask(viewer.cookie)).status).toBe(403);
    expect((await ask(viewer.cookie, "/api/v1/expiry-run")).status).toBe(403);
    expect(await ask(w.ownerA.cookie)).toMatchObject({ status: 200, json: { drafts: [] } });
  });
});
