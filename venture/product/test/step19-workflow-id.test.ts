/** Step 19: our colon run id stays in our records; Cloudflare gets an underscore id. Made-up data. */
import { memoryWorkers } from "./memory-platform.ts";
import { describe, expect, it } from "vitest";
import { expiryRunId, startExpiryRun } from "../src/expiry-run/starter.ts";
import { cloudflareInstanceId, cloudflareWorkflowPort } from "../src/expiry-run/workflow-id.ts";

const CLOUDFLARE_ID = /^[a-zA-Z0-9_][a-zA-Z0-9-_]*$/;

/** Refuses bad and used ids, as Cloudflare does. */
function strictBinding() {
  const ids = new Set<string>();
  return {
    ids,
    async create(options: { id: string; params: unknown }) {
      if (!CLOUDFLARE_ID.test(options.id) || options.id.length > 100) throw new Error("instance.invalid_id");
      if (ids.has(options.id)) throw new Error("instance.already_exists");
      ids.add(options.id);
      return { id: options.id };
    },
    async get(id: string) {
      if (!ids.has(id)) throw new Error("instance.not_found");
      return { id };
    },
  };
}

describe("step 19 workflow ids", () => {
  it("maps the run id to a legal Cloudflare id", () => {
    const id = cloudflareInstanceId(expiryRunId("test-company", "2027-01"));
    expect(id).toBe("company_test-company_expiry-return_2027-01");
    expect(id).toMatch(CLOUDFLARE_ID);
  });

  it("never gives two companies the same Cloudflare id", () => {
    const companies = ["a", "a_b", "a-b", "a_expiry-return_2027-01", "company_a", "_a", "a_"];
    const ids = companies.map((c) => cloudflareInstanceId(expiryRunId(c, "2027-01")));
    expect(new Set(ids).size).toBe(companies.length);
  });

  it("refuses anything that is not a run id, or is too long for Cloudflare", () => {
    expect(() => cloudflareInstanceId("company:a:close:2027-01")).toThrow(/run id/);
    expect(() => cloudflareInstanceId("company:a:b:expiry-return:2027-01")).toThrow(/run id/);
    expect(cloudflareInstanceId(expiryRunId("a".repeat(70), "2027-01"))).toHaveLength(100);
    expect(() => cloudflareInstanceId(expiryRunId("a".repeat(71), "2027-01"))).toThrow(/100/);
  });

  it("starts once through a strict binding while our records keep the colon id", async () => {
    const binding = strictBinding();
    const rows = new Map<string, string>();
    let crash = true;
    const store = {
      async recordStart(runId: string, instanceId: string) {
        if (crash) {
          crash = false;
          throw new Error("simulated restart");
        }
        rows.set(runId, instanceId);
      },
      async findStart(runId: string) {
        return rows.get(runId) ?? null;
      },
    };
    const input = { workflow: cloudflareWorkflowPort(binding), store, workers: memoryWorkers(), companyId: "test-company", period: "2027-01" };
    await expect(startExpiryRun(input)).rejects.toThrow("simulated restart");
    const again = await startExpiryRun(input);
    const runId = "company:test-company:expiry-return:2027-01";
    expect(again).toEqual({ runId, instanceId: runId, status: "already_started" });
    expect([...binding.ids]).toEqual(["company_test-company_expiry-return_2027-01"]);
    expect([...rows]).toEqual([[runId, runId]]);
  });
});
