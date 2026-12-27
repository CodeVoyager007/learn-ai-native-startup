/** Step 30: a shop that leaves is deleted from every store outside the database, and its neighbour is not touched. Made-up shops. */
import { evictDurableObject, introspectWorkflowInstance, runInDurableObject } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import { conversationOf } from "../../src/customer/conversations.ts";
import type { DeletionOutput } from "../../src/deletion/workflow.ts";
import { sha256Hex } from "../../src/dsor/canonical.ts";
import { reviewDraftOf } from "../../src/review/draft.ts";
import { conversationName } from "../../src/whatsapp/conversation-name.ts";
import { billRead, linkPhone, overrideCustomer, testEnv, tokenIn, twoCompanies, until, whatsapp, type TenantWorld } from "../tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});

async function deleteShop(params: unknown, expected: "complete" | "errored" = "complete") {
  const id = crypto.randomUUID();
  await using run = await introspectWorkflowInstance(testEnv.SHOP_DELETION, id);
  await testEnv.SHOP_DELETION.create({ id, params });
  await run.waitForStatus(expected);
  return expected === "complete" ? ((await run.getOutput()) as DeletionOutput) : run.getError();
}

const chatOf = (company: string, person: string) => conversationOf(testEnv, conversationName(company, person));
const inboxOf = async (phone: string) => testEnv.WHATSAPP_INBOX.get(testEnv.WHATSAPP_INBOX.idFromName(await sha256Hex(phone))) as unknown as { holds(): Promise<number> };

/** Both shops have a linked phone, a chat with a bill photo, a waiting approval and a half-finished check. */
async function twoBusyShops() {
  const w = await twoCompanies();
  const helper = await w.join(w.ownerA, "helper-a", "viewer");
  await linkPhone(w, w.ownerA, "demo-phone-a");
  await linkPhone(w, helper, "demo-phone-h");
  await linkPhone(w, w.ownerB, "demo-phone-b");
  w.photos.bill = billRead();
  const send = async (from: string, to: string) => {
    const before = w.sent.length;
    await whatsapp(w, { from, text: "bill photo", photo: "bill" });
    return tokenIn((await until(() => w.sent.slice(before).find((m) => m.to === to && m.text.includes("token=")))).text);
  };
  await send("demo-phone-h", "demo-phone-a");
  const tokenB = await send("demo-phone-b", "demo-phone-b");
  await reviewDraftOf(testEnv, { companyId: w.a, subject: w.ownerA.userId }).mark("bill-1", 1, "flagged");
  await reviewDraftOf(testEnv, { companyId: w.b, subject: w.ownerB.userId }).mark("bill-1", 1, "accepted");
  return { ...w, helper, tokenB };
}
const confirmed = (w: TenantWorld & { a: string }) => ({ companyId: w.a, confirm: `delete ${w.a}` });

describe("step 30 deleting a shop", () => {
  it("empties its chats, photos, checks and phone inboxes, and leaves the other shop working", async () => {
    const w = await twoBusyShops();
    expect(await chatOf(w.a, w.helper.userId).holds()).toBeGreaterThan(5);
    const before = await chatOf(w.b, w.ownerB.userId).holds();

    const lines: string[] = [];
    vi.spyOn(console, "log").mockImplementation((line) => void lines.push(String(line)));
    const answer = (await deleteShop(confirmed(w))) as DeletionOutput;
    expect(answer.deleted).toMatchObject({ chat: expect.any(Number), billCheck: 1, inbox: expect.any(Number) });
    expect(answer.deleted.chat).toBeGreaterThan(5);
    expect(answer.notDeleted.join(" ")).toContain("30 days");
    expect(w.erased.get(w.a)).toEqual(answer.deleted);
    // The proof holds counts, never a name, phone, bill or medicine.
    expect(JSON.stringify([answer, lines])).not.toMatch(/demo-phone|INV-20|ORS|helper-a|@example/);

    for (const person of [w.ownerA.userId, w.helper.userId]) {
      expect(await chatOf(w.a, person).holds()).toBe(0);
      expect(await reviewDraftOf(testEnv, { companyId: w.a, subject: person }).holds()).toBe(0);
      // Also after the object stops and starts again.
      await evictDurableObject(chatOf(w.a, person) as never);
      expect(await chatOf(w.a, person).holds()).toBe(0);
      const photos = await runInDurableObject(chatOf(w.a, person) as never, async (_object, ctx: DurableObjectState) => (await ctx.storage.list({ prefix: "photo" })).size);
      expect(photos).toBe(0);
    }
    for (const phone of ["demo-phone-a", "demo-phone-h"]) expect(await (await inboxOf(phone)).holds()).toBe(0);

    expect(await chatOf(w.b, w.ownerB.userId).holds()).toBe(before);
    expect(await reviewDraftOf(testEnv, { companyId: w.b, subject: w.ownerB.userId }).marksOf("bill-1")).toEqual({ 1: "accepted" });
    expect(await (await inboxOf("demo-phone-b")).holds()).toBeGreaterThan(0);
    const done = await w.call("/api/v1/approvals/decide", { cookie: w.ownerB.cookie, body: { token: w.tokenB, decision: "approve" } });
    expect(done.json.status).toBe("approved");
  });

  it("never empties another shop's chat, even if a record points to it", async () => {
    const w = await twoBusyShops();
    const [proposal] = (await w.port.snapshot(w.a)).proposals;
    await w.port.saveProposal({ ...proposal, conversation: conversationName(w.b, w.ownerB.userId) });
    const before = await chatOf(w.b, w.ownerB.userId).holds();
    await deleteShop(confirmed(w));
    expect(await chatOf(w.b, w.ownerB.userId).holds()).toBe(before);
  });

  it("deletes nothing without the exact confirmation, or for a shop that is not there", async () => {
    const w = await twoBusyShops();
    const before = await chatOf(w.a, w.helper.userId).holds();
    for (const params of [{ companyId: w.a }, { companyId: w.a, confirm: "delete" }, { companyId: w.a, confirm: `delete ${w.b}` }, { ...confirmed(w), extra: 1 }, undefined, { companyId: "no-such-shop", confirm: "delete no-such-shop" }]) {
      await deleteShop(params, "errored");
    }
    expect(await chatOf(w.a, w.helper.userId).holds()).toBe(before);
    expect(w.erased.size).toBe(0);
  });

  it("finishes by itself when the database fails in the middle", async () => {
    const w = await twoBusyShops();
    const { erase } = w.core.deletion;
    let tries = 0;
    w.core.deletion.erase = async (...args) => {
      tries += 1;
      if (tries === 1) throw new Error("made-up outage");
      return erase(...args);
    };
    await deleteShop(confirmed(w));
    expect(tries).toBe(2);
    expect(await chatOf(w.a, w.helper.userId).holds()).toBe(0);
  }, 30_000);

  it("has no web address", async () => {
    const w = await twoCompanies();
    for (const path of ["/shop-deletion", "/api/v1/company/delete", "/admin/delete"]) {
      expect((await w.call(path, { cookie: w.ownerA.cookie, body: confirmed(w) })).status).toBe(404);
    }
  });
});
