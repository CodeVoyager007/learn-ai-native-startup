import { describe, expect, it } from "vitest";
import { env, evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { FIXTURE_STOCK, GOLDEN_ITEMS, GOLDEN_QUESTION } from "./fixture.ts";

import { PiWorker } from "../src/pi-worker.ts";
import { SdkWorker } from "../src/sdk-worker.ts";

type WorkerName = "PiWorker" | "SdkWorker";

type StartResult = {
  status: "paused" | "done";
  // number of model turns observed so far (user+tool-result turns fed to the model)
  modelTurns: number;
  toolCalls: Array<{ name: string; input: unknown }>;
};

type ResumeResult = {
  answer: string;
  toolCalls: Array<{ name: string; input: unknown }>;
  toolResults: Array<{ name: string; output: unknown }>;
  modelTurns: number;
  // full transcript counts for asserting "one user message and one tool result, not duplicates"
  transcript: Array<{ role: string; kind?: string; name?: string }>;
  stockAfter: unknown;
};

async function startThenPause(worker: WorkerName, objectName: string): Promise<StartResult> {
  const namespace = worker === "PiWorker" ? env.PI_WORKER : env.SDK_WORKER;
  const id = namespace.idFromName(objectName);
  const stub = namespace.get(id);
  return await runInDurableObject(stub, async (instance: unknown) => {
    const w = instance as {
      start(input: { question: string; stock: unknown; asOf: string; withinDays?: number }): Promise<StartResult>;
    };
    return await w.start({
      question: GOLDEN_QUESTION,
      stock: FIXTURE_STOCK,
      asOf: "2026-12-23",
      withinDays: 30,
    });
  });
}

async function evictRunningObject(worker: WorkerName, objectName: string): Promise<void> {
  const namespace = worker === "PiWorker" ? env.PI_WORKER : env.SDK_WORKER;
  const id = namespace.idFromName(objectName);
  await evictDurableObject(namespace.get(id));
}

async function resumeAfterKill(worker: WorkerName, objectName: string): Promise<ResumeResult> {
  const namespace = worker === "PiWorker" ? env.PI_WORKER : env.SDK_WORKER;
  const id = namespace.idFromName(objectName);
  const stub = namespace.get(id);
  // Wake/resume the same object. For Pi (durable alarm-driven) we trigger the alarm;
  // for the SDK worker we call resume() directly. Both target the same DO instance.
  if (worker === "PiWorker") {
    // Trigger any scheduled alarm so Pi's durable scheduler continues.
    await runDurableObjectAlarm(stub);
  }
  return await runInDurableObject(stub, async (instance: unknown) => {
    const w = instance as {
      resume(): Promise<ResumeResult>;
      // Some implementations may complete on alarm; expose a read.
      result?(): Promise<ResumeResult>;
    };
    if (typeof w.resume === "function") {
      return await w.resume();
    }
    if (typeof w.result === "function") {
      return await w.result();
    }
    throw new Error("worker exposes neither resume() nor result()");
  });
}

describe.each<WorkerName>(["PiWorker", "SdkWorker"])(
  "Test (c): %s survives being killed mid-run (docs/foundation-test-spec.md section 5)",
  (worker) => {
    it("finishes with the golden answer after kill/evict, continues from saved state (no repeated first turn, no duplicate transcript entries), fixture unchanged", async () => {
      const stockBefore = JSON.stringify(FIXTURE_STOCK);
      const objectName = `test-c-${worker}-${Date.now()}`;

      // Start the golden question with the scripted model. The worker must call the tool,
      // persist the tool result, then pause before the final answer.
      const started = await startThenPause(worker, objectName);
      expect(started.toolCalls).toHaveLength(1);
      expect(started.toolCalls[0].name).toBe("list_expiring_stock");
      // Paused mid-run (tool result persisted, final answer not produced yet).
      expect(started.status).toBe("paused");
      expect(started.modelTurns).toBe(1); // first model turn happened (it produced the tool call)

      // Force a real eviction: the running Durable Object instance is torn down and its
      // in-memory state is lost. Only durable storage survives into the resume.
      await evictRunningObject(worker, objectName);

      // Wake/resume the same object after eviction.
      const resumed = await resumeAfterKill(worker, objectName);

      // Assert the run finishes with the golden answer.
      expect(resumed.answer).toContain("DEMO-C03");
      expect(resumed.answer).toContain("DEMO-A11");
      expect(resumed.answer).toContain("DEMO-B07");
      expect(resumed.answer).toMatch(/3,?370(?:\.00)?/);
      expect(resumed.answer).not.toContain("DEMO-D21");
      expect(resumed.answer).not.toContain("DEMO-E12");
      expect(resumed.answer).not.toContain("DEMO-F05");

      // The tool result the model saw is the golden one.
      expect(resumed.toolResults).toHaveLength(1);
      const toolOutput = resumed.toolResults[0].output as {
        items: Array<{ batch: string }>;
        totalValuePkr: string;
      };
      expect(toolOutput.items.map((i) => i.batch)).toEqual(["DEMO-C03", "DEMO-A11", "DEMO-B07"]);
      expect(toolOutput.totalValuePkr).toBe("3370.00");
      expect((resumed.toolResults[0].output as { items: unknown[] }).items).toEqual(GOLDEN_ITEMS);

      // Assert the saved session continues from the last saved state instead of starting over:
      // the first model turn is not repeated, and the transcript has one user message and one
      // tool result, not duplicates.
      expect(resumed.modelTurns).toBe(2); // turn 1 (tool call) + turn 2 (final answer) = 2, not 3
      const userMessages = resumed.transcript.filter((e) => e.role === "user");
      const toolResults = resumed.transcript.filter((e) => e.role === "toolResult" || e.kind === "tool_result" || e.kind === "tool-result");
      expect(userMessages).toHaveLength(1);
      expect(toolResults).toHaveLength(1);

      // Assert the fixture is unchanged.
      expect(JSON.stringify(resumed.stockAfter)).toBe(stockBefore);
    });
  },
);
