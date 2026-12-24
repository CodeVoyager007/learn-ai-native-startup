import { describe, expect, it } from "vitest";
import {
  loadAdmittedRules,
  RuleAdmissionError,
  RULE1_CONTROL,
  RULE1_DOCUMENT,
  type AdmittedRuleDocument,
  type AdmittedRulesBundle,
} from "../src/ksor/rules.ts";
import { ADMITTED_RULES_BUNDLE } from "../src/ksor/admitted-rules.generated.ts";
import { FakeAdapter } from "../src/dsor/fake-adapter.ts";
import { Door } from "../src/dsor/door.ts";
import { createApprovalSigner } from "../src/approvals/link.ts";
import { AS_OF, baseDraft, companySetup, editableFromDraft, readOf, RUNTIME } from "./contract/dsor-contract.ts";

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function doc(
  path: string,
  content: string,
  over: Partial<AdmittedRuleDocument> = {},
): Promise<AdmittedRuleDocument> {
  return {
    path,
    title: "A test rule",
    status: "stable",
    admitted: ["public"],
    approval: { by: "human:founder", at: "2026-12-21T00:20:00+05:00" },
    sha256: await sha256Hex(content),
    content,
    ...over,
  };
}

function bundleWith(documents: AdmittedRuleDocument[]): AdmittedRulesBundle {
  return {
    buildId: "sha256:test-build",
    ksorVersion: "test",
    asOf: "2026-12-24T00:00:00.000Z",
    documents,
  };
}

describe("admitted KSoR rules", () => {
  it("loads Rule 1 from the ksor build as admitted by a human", async () => {
    const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
    const rule1 = rules.rule1();
    expect(rule1).not.toBeNull();
    if (rule1 === null) return;
    expect(rule1.document).toBe(RULE1_DOCUMENT);
    expect(rule1.document).toBe("rules/01-expired-medicines-removed-from-saleable-stock.md");
    expect(rule1.control).toBe(RULE1_CONTROL);
    expect(rule1.approval?.by).toBe("human:founder");
    expect(rule1.approval?.at).toBe("2026-12-21T00:20:00+05:00");
    expect(rule1.sha256).toBe("ac196c51da53e6b87a3f9b8a672ed3ad2075b7ce9a7ca08efc080d8c46f61beb");
    expect(rule1.buildId).toBe(ADMITTED_RULES_BUNDLE.buildId);
    expect(rule1.ksorVersion).toBe(ADMITTED_RULES_BUNDLE.ksorVersion);
    const content = rules.documents().find((d) => d.path === RULE1_DOCUMENT)?.content ?? "";
    expect(content).toContain("Drugs Act 1976");
  });

  it("every generated document is stable, admitted for public use and approved by a human", async () => {
    const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
    const docs = rules.documents();
    expect(docs.length).toBeGreaterThan(0);
    expect(docs.length).toBe(ADMITTED_RULES_BUNDLE.documents.length);
    for (const d of docs) {
      expect(d.status).toBe("stable");
      expect(d.admitted).toContain("public");
      expect(d.approval?.by.startsWith("human:")).toBe(true);
    }
    expect(new Set(docs.map((d) => d.path)).size).toBe(docs.length);
  });

  it("leaves drafts, unadmitted documents and documents without a human approval out", async () => {
    const admitted = await doc("rules/50-admitted.md", "admitted body");
    const draft = await doc("rules/51-draft.md", "draft body", { status: "draft" });
    const notAdmitted = await doc("rules/52-private.md", "private body", { admitted: ["internal"] });
    const noApproval = await doc("rules/53-no-approval.md", "no approval body", { approval: null });
    const aiApproval = await doc("rules/54-ai-approval.md", "ai approval body", {
      approval: { by: "claude:assistant", at: "2026-12-21T00:20:00+05:00" },
    });
    const rules = await loadAdmittedRules(bundleWith([admitted, draft, notAdmitted, noApproval, aiApproval]));
    expect(rules.documents().map((d) => d.path)).toEqual(["rules/50-admitted.md"]);
    expect(rules.rule1()).toBeNull();
  });

  it("refuses an admitted document whose content does not match its recorded hash", async () => {
    const good = await doc("rules/50-admitted.md", "the real content");
    const tampered = { ...good, content: "tampered content" };
    await expect(loadAdmittedRules(bundleWith([tampered]))).rejects.toBeInstanceOf(RuleAdmissionError);
  });

  it("still loads when no Rule 1 is admitted, and rule1() is null", async () => {
    const rules = await loadAdmittedRules(bundleWith([]));
    expect(rules.rule1()).toBeNull();
    expect(rules.list()).toEqual([]);
  });

  it("the door refuses to list or confirm when Rule 1 is not admitted", async () => {
    const adapter = new FakeAdapter();
    adapter.seedCompany(companySetup());
    const key = crypto.getRandomValues(new Uint8Array(32));
    const signer = await createApprovalSigner(key, { baseUrl: "https://approval.expiry-tracking.invalid/confirm" });
    const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
    const now = () => Date.parse("2026-12-24T09:00:00.000Z");
    const fullDoor = new Door({ port: adapter, rules, signer, now, approvalTtlMs: 86_400_000 });
    const noRulesDoor = new Door({
      port: adapter,
      rules: await loadAdmittedRules(bundleWith([])),
      signer,
      now,
      approvalTtlMs: 86_400_000,
    });

    const caller = await fullDoor.resolveCaller("demo-phone-a");
    if (!caller.ok) throw new Error("resolveCaller failed");
    const tenant = caller.tenant;

    const readList = await noRulesDoor.listExpiringStock(tenant, {}, RUNTIME);
    expect(readList.ok).toBe(false);
    if (!readList.ok) expect(readList.error.code).toBe("RULE_NOT_ADMITTED");

    const draft = baseDraft();
    const saved = await fullDoor.saveBillDraft(
      tenant,
      { photoRef: "test-photo-ref", photoContentHash: "test-photo-hash", read: readOf(draft) },
      RUNTIME,
    );
    if (!saved.ok || saved.data.status !== "draft_saved") throw new Error("saveBillDraft failed");
    const submitted = await fullDoor.submitApprovalLink(
      saved.data.link.token,
      { decision: "approve", lines: editableFromDraft(draft) },
      RUNTIME,
    );
    expect(submitted.status).toBe("approved");
    const approvalTenant = await fullDoor.approvalTenant("company-a", saved.data.proposalId);

    const confirm = await noRulesDoor.confirmBill(approvalTenant, { proposalId: saved.data.proposalId }, RUNTIME);
    expect(confirm.ok).toBe(false);
    if (!confirm.ok) expect(confirm.error.code).toBe("RULE_NOT_ADMITTED");
    const snap = await adapter.snapshot("company-a");
    expect(snap.postings.length).toBe(0);
    const claim = snap.idempotency.find((r) => r.op === "confirm_bill");
    expect(claim).toBeUndefined();
    expect(AS_OF).toBe(RUNTIME.asOf);
  });
});
