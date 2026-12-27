/** Step 31: planted made-up details must never reach the model, and ordinary shop text must reach it whole. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { TEXTS } from "../../evals/privacy/texts.mjs";
import { withoutPersonal } from "../../src/platform/context.ts";
import { billRead, linkPhone, overrideCustomer, twoCompanies, until, whatsapp } from "../tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});

describe("step 31 our own rules", () => {
  it("leave every text with nothing personal exactly as it was", () => {
    const clean = TEXTS.filter(({ spans }) => spans.length === 0);
    expect(clean.length).toBeGreaterThan(40);
    for (const { text } of clean) expect(withoutPersonal(text)).toBe(text);
  });

  it("take out every email, phone and bank account of the test set", () => {
    for (const { text, spans } of TEXTS) {
      for (const { label, start, end } of spans.filter((s) => ["email", "phone", "account"].includes(s.label))) {
        expect(withoutPersonal(text), label).not.toContain(text.slice(start, end));
      }
    }
  });
});

describe("step 31 planted details", () => {
  it("never reach the model or the logs, from a typed message or from what was read on a bill", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    const made = (part: number) => String(part).padStart(7, "3");
    const planted = { phone: `0345-${made(12)}`, email: "canary.person@example.com", account: `PK36DEMO${"4".repeat(16)}`, cnic: `42101-${made(34)}-5` };
    const all = Object.values(planted).join(" ");
    const seen: string[] = [];
    const { models } = w.core;
    const lines: string[] = [];
    for (const level of ["log", "error", "warn"] as const) vi.spyOn(console, level).mockImplementation((...parts) => void lines.push(parts.map(String).join(" ")));
    // Everything the model is given goes through one of these.
    for (const name of ["stream", "complete", "streamSimple", "completeSimple"] as const) {
      const real = (models as unknown as Record<string, unknown>)[name];
      if (typeof real !== "function") continue;
      (models as unknown as Record<string, unknown>)[name] = (...given: unknown[]) => {
        seen.push(JSON.stringify(given[1]));
        return (real as (...a: unknown[]) => unknown).apply(models, given);
      };
    }
    w.photos.bill = billRead({ distributor: `Demo Distributor ${all}` });
    await whatsapp(w, { from: "demo-phone-a", text: `bill photo ${all}`, photo: "bill" });
    await until(() => w.sent.some((m) => m.text.includes("token=")));
    expect(seen.length).toBeGreaterThan(1);
    expect(seen.join("\n")).toContain("removed]");
    for (const [kind, value] of Object.entries(planted)) {
      expect(seen.join("\n"), kind).not.toContain(value);
      expect(lines.join("\n"), kind).not.toContain(value);
    }
  });
});
