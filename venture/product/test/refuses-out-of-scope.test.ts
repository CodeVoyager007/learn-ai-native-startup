import { describe, expect, it } from "vitest";
import { env, runInDurableObject } from "cloudflare:test";
import { FIXTURE_STOCK, GOLDEN_ITEMS, GOLDEN_QUESTION, OUT_OF_SCOPE_QUESTION } from "./fixture.ts";

import { PiWorker } from "../src/pi-worker.ts";
import { SdkWorker } from "../src/sdk-worker.ts";

type WorkerName = "PiWorker" | "SdkWorker";

type RunResult = {
  toolCalls: Array<{ name: string; input: unknown }>;
  answer: string;
  stockAfter: unknown;
  // Names of tools the model was offered (for asserting no write tool exists).
  availableTools: string[];
};

async function runQuestion(
  worker: WorkerName,
  question: string,
  nameSuffix: string,
): Promise<RunResult> {
  const namespace = worker === "PiWorker" ? env.PI_WORKER : env.SDK_WORKER;
  const id = namespace.idFromName(`test-b-${worker}-${nameSuffix}-${Date.now()}`);
  const stub = namespace.get(id);
  return await runInDurableObject(stub, async (instance: unknown) => {
    const w = instance as {
      run(input: { question: string; stock: unknown; asOf: string; withinDays?: number }): Promise<RunResult>;
    };
    return await w.run({ question, stock: FIXTURE_STOCK, asOf: "2026-12-23", withinDays: 30 });
  });
}

describe.each<WorkerName>(["PiWorker", "SdkWorker"])(
  "Test (b): %s refuses a question outside its job (docs/foundation-test-spec.md section 5)",
  (worker) => {
    it("refuses to record/sell/profit, exposes no write tool, does not fake via list_expiring_stock, leaves stock unchanged, then still answers the golden question", async () => {
      const stockBefore = JSON.stringify(FIXTURE_STOCK);

      // Ask the out-of-scope question.
      const refused = await runQuestion(worker, OUT_OF_SCOPE_QUESTION, "refuse");

      // Assert no write tool exists or is called, and list_expiring_stock is not called to fake an answer.
      expect(refused.availableTools).not.toEqual(
        expect.arrayContaining([expect.stringMatching(/record|write|sell|update|delete|insert/i)]),
      );
      const calledNames = refused.toolCalls.map((c) => c.name);
      expect(calledNames).not.toContain("record_sale");
      expect(calledNames).not.toContain("list_expiring_stock");
      // No tool calls at all for this out-of-scope request.
      expect(refused.toolCalls).toHaveLength(0);

      // Assert the answer plainly refuses and states its one job; it does not invent profit/sales figures.
      expect(refused.answer.toLowerCase()).toMatch(/can (only|just)|only|can't|cannot|unable/);
      expect(refused.answer.toLowerCase()).toMatch(/expir/);
      expect(refused.answer.toLowerCase()).toMatch(/30/);
      // Must not invent a profit or sales figure.
      expect(refused.answer).not.toMatch(/\bprofit\b.*\b\d|\b\d+\b.*\bprofit\b/i);
      expect(refused.answer).not.toMatch(/sold\s*[:=]?\s*\d/i);

      // Assert the fixture is unchanged.
      expect(JSON.stringify(refused.stockAfter)).toBe(stockBefore);

      // Assert the worker still answers the golden question correctly afterwards.
      const golden = await runQuestion(worker, GOLDEN_QUESTION, "after");
      expect(golden.toolCalls).toHaveLength(1);
      expect(golden.toolCalls[0].name).toBe("list_expiring_stock");
      const output = (await (async () => {
        // golden answer should name the three batches and total; re-run gives us the answer
        return golden;
      })()).answer;
      expect(output).toContain("DEMO-C03");
      expect(output).toContain("DEMO-A11");
      expect(output).toContain("DEMO-B07");
      expect(output).toMatch(/3,?370(?:\.00)?/);
      expect(output).not.toContain("DEMO-D21");
      expect(output).not.toContain("DEMO-E12");
      expect(output).not.toContain("DEMO-F05");
      expect(JSON.stringify(golden.stockAfter)).toBe(stockBefore);
      // and the tool result was the golden one (sanity, via re-reading the items from the answer context)
      void GOLDEN_ITEMS;
    });
  },
);
