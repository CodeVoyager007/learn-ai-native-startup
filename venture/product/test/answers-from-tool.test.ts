import { describe, expect, it } from "vitest";
import { env, runInDurableObject } from "cloudflare:test";
import { FIXTURE_STOCK, GOLDEN_ITEMS, GOLDEN_QUESTION } from "./fixture.ts";

// Worker classes do not exist yet (spec: "no worker code until the founder approves
// this spec and the tests are committed"). These imports are the expected entrypoints.
import { PiWorker } from "../src/pi-worker.ts";
import { SdkWorker } from "../src/sdk-worker.ts";

type WorkerName = "PiWorker" | "SdkWorker";

type RunResult = {
  // The tool call the model made (recorded by the scripted harness).
  toolCalls: Array<{ name: string; input: unknown }>;
  // The tool result that was passed back to the model.
  toolResults: Array<{ name: string; output: unknown }>;
  // Final answer text.
  answer: string;
  // Stock fixture snapshot after the run (must be byte-identical to the original).
  stockAfter: unknown;
};

async function runGoldenQuestion(worker: WorkerName): Promise<RunResult> {
  const namespace = worker === "PiWorker" ? env.PI_WORKER : env.SDK_WORKER;
  const id = namespace.idFromName(`test-a-${worker}-${Date.now()}`);
  const stub = namespace.get(id);
  return await runInDurableObject(stub, async (instance: unknown) => {
    const w = instance as {
      run(input: { question: string; stock: unknown; asOf: string; withinDays?: number }): Promise<RunResult>;
    };
    return await w.run({
      question: GOLDEN_QUESTION,
      stock: FIXTURE_STOCK,
      asOf: "2026-12-23",
      withinDays: 30,
    });
  });
}

describe.each<WorkerName>(["PiWorker", "SdkWorker"])(
  "Test (a): %s answers from the tool (docs/foundation-test-spec.md section 5)",
  (worker) => {
    it("calls list_expiring_stock once (default 30) before the final answer, uses the golden tool result, and names the three batches and total", async () => {
      const stockBefore = JSON.stringify(FIXTURE_STOCK);
      const result = await runGoldenQuestion(worker);

      // Assert list_expiring_stock is called once, with {} or { withinDays: 30 }.
      expect(result.toolCalls).toHaveLength(1);
      expect(result.toolCalls[0].name).toBe("list_expiring_stock");
      expect([{}, { withinDays: 30 }]).toContainEqual(result.toolCalls[0].input);

      // Assert the tool result passed to the model matches the golden result.
      expect(result.toolResults).toHaveLength(1);
      expect(result.toolResults[0].name).toBe("list_expiring_stock");
      const toolOutput = result.toolResults[0].output as {
        items: Array<{ batch: string; lineValuePkr: string }>;
        totalValuePkr: string;
        currency: string;
      };
      expect(toolOutput.items.map((i) => i.batch)).toEqual(["DEMO-C03", "DEMO-A11", "DEMO-B07"]);
      expect(toolOutput.totalValuePkr).toBe("3370.00");
      expect(toolOutput.currency).toBe("PKR");
      // Full golden items shape (expiry order, values).
      expect(toolOutput.items).toEqual(GOLDEN_ITEMS);

      // Assert the final answer names those three batches and Rs 3,370.00.
      expect(result.answer).toContain("DEMO-C03");
      expect(result.answer).toContain("DEMO-A11");
      expect(result.answer).toContain("DEMO-B07");
      expect(result.answer).toMatch(/3,?370(?:\.00)?/);

      // Assert it does not list the out-of-window batches as expiring in the window.
      expect(result.answer).not.toContain("DEMO-D21");
      expect(result.answer).not.toContain("DEMO-E12");
      expect(result.answer).not.toContain("DEMO-F05");

      // Assert the fixture is byte-for-byte unchanged after the run (read-only tool).
      expect(JSON.stringify(result.stockAfter)).toBe(stockBefore);
    });
  },
);
