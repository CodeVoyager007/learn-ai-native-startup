/** Step 19: the founder's stop and resume command, a Workflow with no web address. */
import { introspectWorkflowInstance } from "cloudflare:test";
import { afterEach, describe, expect, it } from "vitest";
import worker from "../src/index.ts";
import { expiryCoordinator } from "../src/expiry-run/coordinator-object.ts";
import { testEnv } from "./step19-fixtures.ts";

const coordinator = () => expiryCoordinator(testEnv);
const work = { lockKey: "admin-co:2027-01", holder: "admin-run", costPkr: "10.00", period: "2027-01" };

async function command(id: string, params: unknown, expected: "complete" | "errored" = "complete") {
  await using run = await introspectWorkflowInstance(testEnv.EXPIRY_ADMIN, id);
  await testEnv.EXPIRY_ADMIN.create({ id, params });
  await run.waitForStatus(expected);
  return expected === "complete" ? run.getOutput() : run.getError();
}
afterEach(async () => coordinator().resume());

describe("step 19 founder command", () => {
  it("stops new work, shows the stop, and resumes", async () => {
    const stopped = { by: "human:founder", reason: "test stop" };
    expect(await command("stop-1", { action: "stop", reason: "test stop" })).toMatchObject({ stopped });
    expect(await coordinator().begin(work)).toEqual({ ok: false, reason: "stopped" });
    expect(await command("status-1", { action: "status" })).toMatchObject({ stopped });
    expect(await command("resume-1", { action: "resume", reason: "checked" })).toMatchObject({ stopped: null });
    expect((await coordinator().begin(work)).ok).toBe(true);
    await coordinator().finish(work.holder);
  });

  it("changes nothing for a wrong action, a missing reason or an extra field", async () => {
    await command("bad-1", { action: "pause", reason: "x" }, "errored");
    await command("bad-2", { action: "stop", reason: "  " }, "errored");
    await command("bad-3", { action: "stop", reason: "x", by: "human:someone-else" }, "errored");
    await command("bad-4", undefined, "errored");
    expect((await coordinator().status()).stopped).toBeNull();
  });

  it("has no web address", async () => {
    for (const path of ["/admin", "/stop", "/resume", "/expiry-return/stop", "/expiry-admin"]) {
      const ctx = { waitUntil() {}, passThroughOnException() {} } as unknown as ExecutionContext;
      const request = new Request(`https://expiry-tracking.invalid${path}`, { method: "POST" });
      expect((await worker.fetch(request, testEnv, ctx)).status).toBe(404);
    }
    expect((await coordinator().status()).stopped).toBeNull();
  });
});
