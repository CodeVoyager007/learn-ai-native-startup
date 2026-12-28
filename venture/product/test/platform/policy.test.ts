/** Step 29: the founder's platform policy, as tests. Everyone and everything is made up. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { Coordinator } from "../../src/expiry-run/coordinator.ts";
import { MONTHLY_BUDGET_PKR, RUN_COST_PKR } from "../../src/expiry-run/coordinator-object.ts";
import { startExpiryRun } from "../../src/expiry-run/starter.ts";
import { planMessage, withoutPersonal } from "../../src/platform/context.ts";
import { underContract } from "../../src/platform/guard.ts";
import { MODELS, routeModel } from "../../src/platform/models.ts";
import { DATA_CLASSES, NotAllowed, requireProcess, requireTool, WORKERS, type WorkerId } from "../../src/platform/workers.ts";
import { usageRow } from "../../src/usage.ts";
import { reportText, weeklyReport } from "../../src/usage-report.ts";
import { memoryWorkers } from "../memory-platform.ts";
import { billRead, linkPhone, overrideCustomer, twoCompanies, until, whatsapp, type TenantWorld } from "../tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});
const ids = Object.keys(WORKERS) as WorkerId[];

describe("step 29 what a worker may do", () => {
  it("no worker's contract holds anything that approves, changes stock or writes to a distributor", () => {
    for (const id of ids) {
      for (const tool of ["confirm_bill", "confirm_return", "approve_bill", "record_return", "send_message", "message_distributor"]) {
        expect(() => requireTool(id, tool), `${id} ${tool}`).toThrow(NotAllowed);
      }
    }
    expect(WORKERS["chat-assistant"].tools).toEqual(["read_bill_photo", "save_bill_draft", "propose_return", "list_expiring_stock", "search_documents"]);
    expect(WORKERS["expiry-run"].tools).toEqual([]);
  });

  it("refuses a tool outside the contract before it can be offered, and again when it is called", async () => {
    const tool = { name: "message_distributor", execute: async () => ({ output: [] }) };
    expect(() => underContract("chat-assistant", tool)).toThrow(NotAllowed);
    const renamed = underContract("chat-assistant", { ...tool, name: "propose_return" as string });
    tool.name = renamed.name;
    expect((await renamed.execute()).output).toEqual([]);
  });

  it("the monthly run never spends over Rs 10, and only it may start the run", async () => {
    expect(RUN_COST_PKR).toBe("10.00");
    expect(() => requireProcess("expiry-run", "expiry-return", "10.00")).not.toThrow();
    expect(() => requireProcess("expiry-run", "expiry-return", "10.01")).toThrow(/may not spend/);
    expect(() => requireProcess("expiry-run", "something-else", "1.00")).toThrow(/may not start/);
    expect(() => requireProcess("chat-assistant", "expiry-return", "1.00")).toThrow(/may not start/);
    expect((await new Coordinator({ budgetPkr: MONTHLY_BUDGET_PKR }).begin({ lockKey: "x:2027-01", costPkr: RUN_COST_PKR })).ok).toBe(true);
  });

  it("a paused run is refused before anything is created, so the month can still start later", async () => {
    const created: string[] = [];
    const workers = memoryWorkers();
    const input = {
      workflow: { create: async ({ id }: { id: string }) => (created.push(id), { id }), get: async (id: string) => ({ id }) },
      store: { recordStart: async () => {}, findStart: async () => null }, companyId: "made-up-co", period: "2027-01", workers,
    };
    for (const status of ["suspended", "retired", null] as const) {
      workers.set("expiry-run", status);
      await expect(startExpiryRun(input)).rejects.toThrow(NotAllowed);
    }
    expect(created).toEqual([]);
    workers.set("expiry-run", "active");
    expect((await startExpiryRun(input)).status).toBe("started");
  });
});

describe("step 29 which model may see what", () => {
  it("a shop's data goes only to Google's paid plan, but for one model that only turns text into numbers, and personal data to no model", () => {
    for (const worker of ids) for (const activity of ["chat", "read_photo"] as const) for (const plan of ["free", "paid"] as const) {
      expect(routeModel({ worker, activity, dataClass: "personal", plan })).toBeNull();
      expect(routeModel({ worker, activity, dataClass: "shop", plan })?.plan ?? null).toBe(worker === "chat-assistant" && plan === "paid" ? "paid" : null);
    }
    expect(MODELS.filter((m) => m.dataClasses.includes("shop")).map((m) => [m.provider, m.plan])).toEqual([["google", "paid"], ["cloudflare", null]]);
    for (const plan of ["free", "paid"] as const) {
      expect(routeModel({ worker: "document-index", activity: "embed", dataClass: "shop", plan })?.model).toBe("@cf/baai/bge-m3");
      expect(routeModel({ worker: "chat-assistant", activity: "embed", dataClass: "shop", plan })).toBeNull();
    }
    expect(MODELS.find((m) => m.provider === "cloudflare")?.activities).toEqual(["embed"]);
    expect(MODELS.filter((m) => m.dataClasses.includes("personal"))).toEqual([]);
    expect(DATA_CLASSES).toContain("personal");
  });

  it("the monthly run may use no model at all", () => {
    for (const dataClass of DATA_CLASSES) expect(routeModel({ worker: "expiry-run", activity: "chat", dataClass, plan: "paid" })).toBeNull();
  });

  it("takes numbers, emails and CNICs out of text, and leaves batches, dates and amounts alone", () => {
    const text = "Salesman 0300-1234567 or +92 300 1234567, a.b@example.com, CNIC 35202-1234567-1. Batch 0301234, B-03001234567X, 2027-01-31, Rs 1,250.00, qty 300, barcode 8964000123456, {\"at\":1798264800000}"; // privacy-check: made up
    expect(withoutPersonal(text)).toBe(
      "Salesman [phone removed] or [phone removed], [email removed], CNIC [CNIC removed]. Batch 0301234, B-03001234567X, 2027-01-31, Rs 1,250.00, qty 300, barcode 8964000123456, {\"at\":1798264800000}");
    expect(planMessage("x".repeat(50), 20)).toBe(`${"x".repeat(20)} [the rest was too long and was left out]`);
  });
});

describe("step 29 the chat assistant follows the policy", () => {
  const ask = async (w: TenantWorld, say: { text: string; photo?: string }) => {
    const before = w.sent.length;
    await whatsapp(w, { from: "demo-phone-a", ...say });
    return (await until(() => w.sent.slice(before).find((m) => m.to === "demo-phone-a"))).text;
  };
  const watched = async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    w.photos.bill = billRead();
    const read = vi.fn(w.core.readPhoto);
    const chat = vi.spyOn(w.core.models, "streamSimple");
    w.core.readPhoto = read;
    return { ...w, read, chat };
  };

  it("sends nothing of a real shop to a model while we are on the free plan, and says so", async () => {
    const w = await watched();
    w.real.add(w.a);
    for (const say of [{ text: "bill photo", photo: "bill" }, { text: "Which medicines expire soon?" }]) expect(await ask(w, say)).toContain("can't use the AI for your shop yet");
    expect(w.read).not.toHaveBeenCalled();
    expect(w.chat).not.toHaveBeenCalled();
    expect(w.usage.rows.filter((r) => r.model !== null)).toEqual([]);
    expect((await w.port.snapshot(w.a)).proposals).toEqual([]);
  });

  it("a paused assistant reads nothing and says so, for every shop, until it is on again", async () => {
    const w = await watched();
    w.workers.set("chat-assistant", "suspended");
    expect(await ask(w, { text: "bill photo", photo: "bill" })).toContain("paused");
    expect(w.read).not.toHaveBeenCalled();
    w.workers.set("chat-assistant", "active");
    expect(w.chat).not.toHaveBeenCalled();
    expect(await ask(w, { text: "bill photo", photo: "bill" })).not.toContain("paused");
    expect(w.chat).toHaveBeenCalled();
    expect(w.read).toHaveBeenCalledTimes(1);
  });

  it("when the model is down it tells the person, and asks no other model", async () => {
    const w = await watched();
    w.core.readPhoto = async () => { throw new Error("made-up outage"); };
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await ask(w, { text: "bill photo", photo: "bill" })).toContain("not answering right now");
    expect((await w.port.snapshot(w.a)).proposals).toEqual([]);
    const failed = await until(() => w.usage.rows.find((r) => r.work === "read_photo"));
    expect(failed.failed).toBe(true);
    expect(new Set(w.usage.rows.filter((r) => r.work === "chat").map((r) => r.model)).size).toBeLessThanOrEqual(1);
  });

  it("charges each job to one worker, version and shop, under one ID", async () => {
    const w = await watched();
    await ask(w, { text: "bill photo", photo: "bill" });
    const rows = await until(() => { const mine = w.usage.rows.filter((r) => r.job === "bill"); return mine.length > 0 && mine; });
    expect(new Set(rows.map((r) => `${r.companyId} ${r.correlationId} ${r.worker} ${r.workerVersion} ${r.dataClass}`)).size).toBe(1);
    expect(rows[0]).toMatchObject({ companyId: w.a, worker: "chat-assistant", workerVersion: 2, dataClass: "made_up" });
  });
});

describe("step 29 the routing report", () => {
  it("groups the week's calls by worker, model, work and data", () => {
    const at = Date.parse("2027-01-10T00:00:00Z");
    const row = (n: number, over = {}) => usageRow({ usageId: `u${n}`, companyId: "c", correlationId: `j${n}`, job: "bill", work: "chat", model: "m1", listUsd: 0.01, worker: "chat-assistant", workerVersion: 1, dataClass: "shop", at, ...over });
    const report = weeklyReport([{ startedAt: 0, rows: [row(1), row(2, { failed: true }), row(3, { work: "read_photo" }), row(4, { at: at - 8 * 86_400_000 })] }], at + 1);
    expect(report.routes).toEqual([
      { worker: "chat-assistant", model: "m1", work: "chat", dataClass: "shop", calls: 2, failed: 1, listUsd: 0.02 },
      { worker: "chat-assistant", model: "m1", work: "read_photo", dataClass: "shop", calls: 1, failed: 0, listUsd: 0.01 },
    ]);
    expect(reportText(report, { now: at, rupeesPerDollar: 100, note: "made up" })).toContain("| chat-assistant | m1 | chat | shop | 2 | 1 | Rs 2.00 |");
  });
});
