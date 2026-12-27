/** Step 25: usage rows. One ID follows a job, and each model call writes one row. Everyone and every bill is made up. */
import { createAssistantMessageEventStream, type AssistantMessage, type Model } from "@earendil-works/pi-ai";
import { createModels, createProvider } from "@earendil-works/pi-ai/models";
import { afterEach, describe, expect, it, vi } from "vitest";
import { overrideExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { listCostUsd, runCorrelation, type UsageRow } from "../src/usage.ts";
import { callTool, confirmTool, signInMcp } from "./mcp/client.ts";
import { ask, longWorld, reply } from "./long-work/world.ts";
import { billRead, linkPhone, overrideCustomer, tokenIn, twoCompanies, until, whatsapp } from "./tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
  vi.restoreAllMocks();
});

type Shops = Awaited<ReturnType<typeof twoCompanies>>;
const PHONE = "demo-phone-a";
const PHOTO_USAGE = { model: "made-up-reader", tokensIn: 1000, tokensOut: 200, listUsd: 0.0008 };

async function shopOnWhatsApp() {
  const w = await twoCompanies();
  await linkPhone(w, w.ownerA, PHONE);
  return w;
}

async function sendBill(w: Shops, id = `wamid.${crypto.randomUUID()}`, photo = "photo-1") {
  w.photos[photo] ??= { ...billRead(), usage: PHOTO_USAGE };
  const before = w.sent.length;
  await whatsapp(w, { from: PHONE, id, photo });
  await until(() => w.sent.length > before);
  await until(() => w.usage.rows.some((r) => r.work === "read_photo"));
  await until(() => w.usage.rows.some((r) => r.work === "chat"));
  return tokenIn(w.sent.at(-1)!.text);
}

const decide = async (w: Shops, token: string, change: Record<string, unknown> | null, decision = "approve") => {
  const opened = await w.call("/api/v1/approvals/open", { cookie: w.ownerA.cookie, body: { token } });
  expect(opened.status).toBe(200);
  const lines = opened.json.view.bill.lines.map(({ lineNo, medicine, batch, expiry, quantity, unitPricePkr }: Record<string, unknown>) =>
    ({ lineNo, medicine, batch, expiry, quantity, unitPricePkr, ...change }));
  w.clock.now += 3 * 60_000;
  const done = await w.call("/api/v1/approvals/decide", { cookie: w.ownerA.cookie, body: { token, decision, ...(decision === "approve" ? { lines } : {}) } });
  expect(done.status).toBe(200);
};
/** A made-up model that refuses every call. */
function breakModel(w: Shops) {
  const nothing = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 };
  const model: Model<"openai-completions"> = {
    id: "broken", name: "Broken (made-up)", api: "openai-completions", provider: "broken", baseUrl: "https://broken.invalid",
    input: ["text"], cost: nothing, reasoning: false, contextWindow: 16384, maxTokens: 2048,
  };
  const stream = () => {
    const events = createAssistantMessageEventStream();
    const error: AssistantMessage = {
      role: "assistant", content: [], api: model.api, provider: model.provider, model: model.id, usage: { ...nothing, totalTokens: 0, cost: nothing },
      stopReason: "error", errorMessage: "made-up: invalid request", timestamp: Date.now(),
    };
    events.push({ type: "error", reason: "error", error });
    return events;
  };
  const models = createModels();
  models.setProvider(createProvider({
    id: "broken", name: "Broken (made-up)", auth: { apiKey: { name: "made-up", resolve: async () => ({ auth: { apiKey: "made-up" } }) } },
    models: [model], api: { stream, streamSimple: stream },
  }));
  w.core.models = models;
  w.core.modelRef = { provider: "broken", modelId: "broken" };
}
const reviews = (rows: UsageRow[]) => rows.filter((r) => r.work === "review");

describe("step 25: a bill sent on WhatsApp", () => {
  it("writes one row for each model call and one for the decision, all with the same ID", async () => {
    const w = await shopOnWhatsApp();
    const token = await sendBill(w);
    await decide(w, token, null);
    const { rows } = w.usage;
    expect(rows.filter((r) => r.work === "read_photo")).toMatchObject([{ job: "bill", model: "made-up-reader", tokensIn: 1000, tokensOut: 200, listUsd: 0.0008, paidUsd: 0, companyId: w.a }]);
    // Read the photo, save the draft, then answer: three calls to the chat model.
    expect(rows.filter((r) => r.work === "chat")).toHaveLength(3);
    expect(reviews(rows)).toMatchObject([{ job: "bill", outcome: "accepted", reviewMinutes: 3 }]);
    expect(new Set(rows.map((r) => r.correlationId)).size).toBe(1);
    expect(new Set(rows.map((r) => r.itemId)).size).toBe(1);
    expect(rows[0].itemId).toBeTruthy();
  });

  it("writes nothing twice when Meta sends the same message again", async () => {
    const w = await shopOnWhatsApp();
    const id = `wamid.${crypto.randomUUID()}`;
    await sendBill(w, id);
    const before = w.usage.rows.length;
    await whatsapp(w, { from: PHONE, id, photo: "photo-1" });
    await new Promise((r) => setTimeout(r, 400));
    expect(w.usage.rows).toHaveLength(before);
  });

  it.each([
    ["medicine", { medicine: "Another Medicine (made-up)" }, "corrected"],
    ["expiry", { expiry: "2027-02-20" }, "corrected"],
    ["batch", { batch: "NEW-2" }, "corrected"],
    ["quantity", { quantity: 7 }, "corrected"],
    ["price", { unitPricePkr: "46.00" }, "accepted"],
  ])("a changed %s counts as the founder decided", async (_field, change, outcome) => {
    const w = await shopOnWhatsApp();
    await decide(w, await sendBill(w), change);
    expect(reviews(w.usage.rows)).toMatchObject([{ outcome }]);
  });

  it("a rejected bill is not accepted", async () => {
    const w = await shopOnWhatsApp();
    await decide(w, await sendBill(w), null, "reject");
    expect(reviews(w.usage.rows)).toMatchObject([{ outcome: "rejected" }]);
  });

  it("keeps the rows and tries again when the database is down, and still answers", async () => {
    const w = await shopOnWhatsApp();
    w.usage.down = true;
    w.photos["photo-1"] = { ...billRead(), usage: PHOTO_USAGE };
    const before = w.sent.length;
    await whatsapp(w, { from: PHONE, photo: "photo-1" });
    await until(() => w.sent.length > before);
    await new Promise((r) => setTimeout(r, 200));
    expect(w.usage.rows).toEqual([]);
    w.usage.down = false;
    await whatsapp(w, { from: PHONE, text: "Which medicines expire soon?" });
    await until(() => w.usage.rows.some((r) => r.job === "question"));
    expect(w.usage.rows.filter((r) => r.work === "read_photo")).toHaveLength(1);
    expect(new Set(w.usage.rows.map((r) => r.correlationId)).size).toBe(2);
  });

  it("records a photo call that failed", async () => {
    const w = await shopOnWhatsApp();
    w.core.readPhoto = async () => { throw new Error("the photo reader answered 503"); };
    await whatsapp(w, { from: PHONE, photo: "photo-1" });
    await until(() => w.usage.rows.some((r) => r.work === "read_photo"));
    expect(w.usage.rows.find((r) => r.work === "read_photo")).toMatchObject({ failed: true, tokensIn: 0 });
  });

  it("records a chat call that failed, and still answers", async () => {
    const w = await shopOnWhatsApp();
    breakModel(w);
    const before = w.sent.length;
    await whatsapp(w, { from: PHONE, text: "Which medicines expire soon?" });
    await until(() => w.sent.length > before);
    await until(() => w.usage.rows.length > 0);
    expect(w.sent.at(-1)!.text).toContain("could not answer");
    const { rows } = w.usage;
    expect(rows.every((r) => r.work === "chat" && r.failed && r.job === "question")).toBe(true);
    expect(new Set(rows.map((r) => r.usageId)).size).toBe(rows.length);
    expect(new Set(rows.map((r) => r.correlationId)).size).toBe(1);
  });

  it("holds no phone number, message ID, medicine, batch, name or email", async () => {
    const w = await shopOnWhatsApp();
    await decide(w, await sendBill(w), { medicine: "Another Medicine (made-up)" });
    expect(JSON.stringify(w.usage.rows)).not.toMatch(/demo-phone|wamid|Medicine|NEW-1|Sachet|Distributor|example\.com|INV-20/);
  });
});

describe("step 25: one ID through the connector, the worker, the Workflow and the logs", () => {
  it("carries the connector's ID to the draft and to the owner's decision", async () => {
    const w = await longWorld();
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const { itemId } = (await confirmTool(w, w.owner, "propose_return", { batch: "ALPHA-1", quantity: 2 })).result.structuredContent as { itemId: string };
    const url = (await w.call(`/api/v1/approvals/${itemId}/link`, { cookie: w.ownerA.cookie, body: {} })).json.url;
    await w.call("/api/v1/approvals/decide", { cookie: w.ownerA.cookie, body: { token: tokenIn(url), decision: "approve", returnQuantity: 1 } });
    const rows = w.usage.rows.filter((r) => r.itemId === itemId);
    expect(rows).toMatchObject([{ work: "no_model", job: "app_request", model: null }, { work: "review", job: "return", outcome: "corrected" }]);
    expect(rows[0].correlationId).toBe(rows[1].correlationId);
    const line = log.mock.calls.map(([l]) => String(l)).filter((l) => l.includes("mcp_call")).map((l) => JSON.parse(l)).find((l) => l.item === itemId);
    expect(line.correlationId).toBe(rows[0].correlationId);
  });

  it("writes one row for a request that calls no model, and none for a refusal or a question", async () => {
    const w = await longWorld();
    await callTool(w, w.owner, "list_expiring_stock");
    await callTool(w, w.owner, "list_bill_lines", { itemId: "bill-of-another-shop" });
    await callTool(w, w.owner, "propose_return", { batch: "ALPHA-1", quantity: 2 });
    expect(w.usage.rows).toMatchObject([{ job: "app_request", work: "no_model", companyId: w.a }]);
  });

  it("the monthly run writes one row, joined to the request that started it", async () => {
    const w = await longWorld();
    const watch = await w.watch();
    const asked = await ask(w, w.owner, "start_expiry_run", {});
    await reply(w, w.owner, "start_expiry_run", {}, asked.result.requestState);
    await until(() => w.usage.rows.some((r) => r.job === "expiry_run"));
    const id = await runCorrelation(w.runId);
    const run = w.usage.rows.filter((r) => r.job === "expiry_run");
    expect(run).toMatchObject([{ correlationId: id, itemId: w.runId, work: "no_model" }]);
    expect(w.usage.rows.find((r) => r.job === "app_request")).toMatchObject({ correlationId: id, itemId: w.runId });
    await watch.dispose();
  });
});

describe("step 25: whose rows", () => {
  it("a shop reads only its own rows, and the store refuses a row for another shop", async () => {
    const w = await shopOnWhatsApp();
    await sendBill(w);
    const other = (await signInMcp(w, w.ownerB)).token;
    await callTool(w, other, "list_expiring_stock");
    const own = await w.usage.list(w.a);
    expect(own.length).toBeGreaterThan(0);
    expect(own.every((r) => r.companyId === w.a)).toBe(true);
    expect((await w.usage.list(w.b)).every((r) => r.companyId === w.b)).toBe(true);
    await expect(w.usage.add(w.b, own)).rejects.toThrow("another company");
  });

  it("prices a call as Google's paid plan would", () => {
    expect(listCostUsd("gemini-3.5-flash-lite", { input: 1_000_000, output: 1_000_000, cached: 0 })).toBeCloseTo(2.8);
    expect(listCostUsd("gemini-3.5-flash-lite", { input: 1_000_000, output: 0, cached: 1_000_000 })).toBeCloseTo(0.03);
    expect(listCostUsd("unknown-model", { input: 1, output: 1, cached: 0 })).toBeNull();
  });
});
