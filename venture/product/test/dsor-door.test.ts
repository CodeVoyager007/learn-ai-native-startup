import { beforeEach, describe, expect, it } from "vitest";
import { FakeAdapter } from "../src/dsor/fake-adapter.ts";
import { Door } from "../src/dsor/door.ts";
import { createApprovalSigner, type ApprovalSigner } from "../src/approvals/link.ts";
import { loadAdmittedRules, type AdmittedRules } from "../src/ksor/rules.ts";
import { ADMITTED_RULES_BUNDLE } from "../src/ksor/admitted-rules.generated.ts";
import type { PhotoLineDraft, TenantContext } from "../src/dsor/types.ts";
import { AS_OF, baseDraft, editableFromDraft, lineDraft, readOf, RUNTIME } from "./contract/dsor-contract.ts";

const COMPANY = "company-a";
const SHOP = "shop-a";
const OWNER = "owner-a";
const OWNER_PHONE = "demo-phone-a";
const STAFF = "staff-a";
const STAFF_PHONE = "demo-phone-staff";
const DAY_MS = 24 * 60 * 60 * 1000;

type Ctx = {
  adapter: FakeAdapter;
  door: Door;
  signer: ApprovalSigner;
  rules: AdmittedRules;
  now: { ms: number };
  advance: (ms: number) => void;
  owner: TenantContext;
  staff: TenantContext;
};

async function setup(): Promise<Ctx> {
  const adapter = new FakeAdapter();
  adapter.seedCompany({
    companyId: COMPANY,
    name: "Company A (made-up)",
    shops: [{ shopId: SHOP, name: "Shop A (made-up)" }],
    memberships: [
      { subject: OWNER, role: "owner", shopIds: [SHOP] },
      { subject: STAFF, role: "staff", shopIds: [SHOP] },
    ],
    linkedNumbers: [
      { phone: OWNER_PHONE, shopId: SHOP, subject: OWNER, role: "owner" },
      { phone: STAFF_PHONE, shopId: SHOP, subject: STAFF, role: "staff" },
    ],
    stock: [],
  });
  const key = crypto.getRandomValues(new Uint8Array(32));
  const signer = await createApprovalSigner(key, { baseUrl: "https://approval.expiry-tracking.invalid/confirm" });
  const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
  const now = { ms: Date.parse("2026-12-24T09:00:00.000Z") };
  const door = new Door({
    port: adapter,
    rules,
    signer,
    now: () => now.ms,
    approvalTtlMs: DAY_MS,
  });
  const ownerRes = await door.resolveCaller(OWNER_PHONE);
  if (!ownerRes.ok) throw new Error("owner resolve failed");
  const staffRes = await door.resolveCaller(STAFF_PHONE);
  if (!staffRes.ok) throw new Error("staff resolve failed");
  return {
    adapter,
    door,
    signer,
    rules,
    now,
    advance: (ms: number) => {
      now.ms += ms;
    },
    owner: ownerRes.tenant,
    staff: staffRes.tenant,
  };
}

async function draftBill(
  c: Ctx,
  lines?: PhotoLineDraft[],
  opts: { invoice?: string } = {},
): Promise<{ draftId: string; token: string; draft: ReturnType<typeof baseDraft> }> {
  const base = baseDraft(lines);
  const draft = opts.invoice === undefined ? base : { ...base, invoiceNumber: opts.invoice };
  const saved = await c.door.saveBillDraft(
    c.owner,
    { photoRef: "test-photo-ref", photoContentHash: "test-photo-hash", read: readOf(draft) },
    RUNTIME,
  );
  if (!saved.ok) throw new Error(`saveBillDraft failed: ${saved.error.code}`);
  if (saved.data.status !== "draft_saved") throw new Error(`expected draft_saved, got ${saved.data.status}`);
  return { draftId: saved.data.proposalId, token: saved.data.link.token, draft };
}

describe("approval link through the door", () => {
  let c: Ctx;
  beforeEach(async () => {
    c = await setup();
  });

  it("opens a pending bill approval page with the draft lines and a 24-hour expiry", async () => {
    const blurry = lineDraft(2, {
      medicine: "Zinc Tablets (made-up)",
      batch: "DEMO-B12",
      expiry: null,
      expiryRaw: null,
      expiryDisplay: null,
      quantity: null,
      unitPricePkr: "60.00",
      uncertain: true,
      uncertainFields: ["expiry", "quantity"],
      notes: ["cut off"],
    });
    const { token, draft } = await draftBill(c, [lineDraft(1), blurry]);
    const opened = await c.door.openApprovalLink(token, RUNTIME);
    expect(opened.status).toBe("open");
    if (opened.status !== "open") return;
    expect(opened.view.mode).toBe("bill");
    expect(opened.view.status).toBe("pending_approval");
    expect(opened.view.shopId).toBe(SHOP);
    expect(opened.view.subject).toBe(OWNER);
    expect(opened.view.expiresAt).toBe(c.now.ms + DAY_MS);
    expect(opened.view.bill?.lines[1].uncertain).toBe(true);
    expect(opened.view.bill?.lines[1].uncertainFields).toEqual(["expiry", "quantity"]);
    expect(opened.view.bill?.recordedLines).toBeNull();
    expect(opened.view.editableFields).toEqual(["medicine", "batch", "expiry", "quantity", "price"]);
    expect(draft.lines.length).toBe(2);
  });

  it("approving with corrected complete lines records the approval and writes the confirmed values", async () => {
    const blurry = lineDraft(2, {
      medicine: "Zinc Tablets (made-up)",
      batch: "DEMO-B12",
      expiry: null,
      expiryRaw: null,
      expiryDisplay: null,
      quantity: null,
      unitPricePkr: "60.00",
      uncertain: true,
      uncertainFields: ["expiry", "quantity"],
      notes: [],
    });
    const { token, draftId } = await draftBill(c, [lineDraft(1), blurry]);

    const incomplete = await c.door.submitApprovalLink(token, { decision: "approve" }, RUNTIME);
    expect(incomplete.status).toBe("error");
    if (incomplete.status === "error") expect(incomplete.error.code).toBe("VALIDATION_ERROR");

    const lines = [
      editableFromDraft(baseDraft([lineDraft(1)]))[0],
      { lineNo: 2, medicine: "Zinc Tablets (made-up)", batch: "DEMO-B12", expiry: "2027-01-20", quantity: 8, unitPricePkr: "60.00" },
    ];
    const submitted = await c.door.submitApprovalLink(token, { decision: "approve", lines }, RUNTIME);
    expect(submitted.status).toBe("approved");
    if (submitted.status !== "approved") return;
    expect(submitted.mode).toBe("bill");
    expect(submitted.approvalVersion).toBe(1);
    expect(submitted.signalKey).toBe(`${draftId}:v1`);
    expect(submitted.taskId).toBeNull();
    expect(submitted.proposal.status).toBe("approved");

    const approvalTenant = await c.door.approvalTenant(COMPANY, draftId);
    expect(approvalTenant.auth.method).toBe("approval_link");
    expect(approvalTenant.subject).toBe(OWNER);
    const confirmed = await c.door.confirmBill(approvalTenant, { proposalId: draftId }, RUNTIME);
    expect(confirmed.ok).toBe(true);
    if (!confirmed.ok) return;
    const stock = await c.adapter.readStock(approvalTenant);
    const zinc = stock.items.find((s) => s.batch === "DEMO-B12");
    expect(zinc?.expiry).toBe("2027-01-20");
    expect(zinc?.quantity).toBe(8);
  });

  it("an owner can leave an incomplete draft line off the bill and it is never guessed or written", async () => {
    const blurry = lineDraft(2, {
      medicine: "Zinc Tablets (made-up)",
      batch: "DEMO-B12",
      expiry: null,
      expiryRaw: null,
      expiryDisplay: null,
      quantity: null,
      uncertain: true,
      uncertainFields: ["expiry", "quantity"],
      notes: [],
    });
    const { token, draftId } = await draftBill(c, [lineDraft(1), blurry]);
    const lines = editableFromDraft(baseDraft([lineDraft(1)]));
    const submitted = await c.door.submitApprovalLink(token, { decision: "approve", lines }, RUNTIME);
    expect(submitted.status).toBe("approved");
    if (submitted.status !== "approved") return;
    const approvalTenant = await c.door.approvalTenant(COMPANY, draftId);
    const confirmed = await c.door.confirmBill(approvalTenant, { proposalId: draftId }, RUNTIME);
    expect(confirmed.ok).toBe(true);
    if (confirmed.ok) {
      expect(confirmed.data.bill.lines.length).toBe(1);
      expect(confirmed.data.bill.lines[0].batch).toBe("DEMO-C11");
    }
    const stock = await c.adapter.readStock(approvalTenant);
    expect(stock.items.find((s) => s.batch === "DEMO-B12")).toBeUndefined();
    const snap = await c.adapter.snapshot(COMPANY);
    const ownerConfirmed = snap.cases.find((r) => r.type === "owner_confirmed");
    expect(ownerConfirmed).toBeDefined();
  });

  it("rejects invalid edited lines without consuming the link", async () => {
    const { token, draftId } = await draftBill(c);
    const good = editableFromDraft(baseDraft())[0];
    const badCases = [
      { ...good, medicine: "   " },
      { ...good, batch: "" },
      { ...good, expiry: "2027-02-30" },
      { ...good, expiry: "20/01/2027" },
      { ...good, quantity: 0 },
      { ...good, quantity: 1.5 },
      { ...good, unitPricePkr: "12.345" },
      { ...good, unitPricePkr: "-1.00" },
      { ...good, unitPricePkr: "abc" },
    ];
    for (const bad of badCases) {
      const res = await c.door.submitApprovalLink(token, { decision: "approve", lines: [bad] }, RUNTIME);
      expect(res.status, JSON.stringify(bad)).toBe("error");
      if (res.status === "error") expect(res.error.code).toBe("VALIDATION_ERROR");
    }
    const stillOpen = await c.door.openApprovalLink(token, RUNTIME);
    expect(stillOpen.status).toBe("open");
    const ok = await c.door.submitApprovalLink(token, { decision: "approve", lines: [good] }, RUNTIME);
    expect(ok.status).toBe("approved");
    expect((await c.adapter.snapshot(COMPANY)).postings.length).toBe(0);
    expect(draftId).toBeTruthy();
  });

  it("a link is single-use: a second submit is refused and nothing changes", async () => {
    const { token } = await draftBill(c);
    const lines = editableFromDraft(baseDraft());
    const first = await c.door.submitApprovalLink(token, { decision: "approve", lines }, RUNTIME);
    expect(first.status).toBe("approved");
    const second = await c.door.submitApprovalLink(token, { decision: "reject", lines }, RUNTIME);
    expect(second.status).toBe("error");
    if (second.status === "error") expect(second.error.code).toBe("APPROVAL_ALREADY_USED");
    const opened = await c.door.openApprovalLink(token, RUNTIME);
    expect(opened.status).toBe("already_used");
    const snap = await c.adapter.snapshot(COMPANY);
    expect(snap.proposals[0].status).toBe("approved");
    expect(snap.cases.filter((r) => r.type === "owner_rejected").length).toBe(0);
  });

  it("a rejection records the owner's decision and writes nothing to the ledger", async () => {
    const { token, draftId } = await draftBill(c);
    const rejected = await c.door.submitApprovalLink(token, { decision: "reject" }, RUNTIME);
    expect(rejected.status).toBe("rejected");
    if (rejected.status !== "rejected") return;
    expect(rejected.proposal.status).toBe("rejected");

    const approvalTenant = await c.door.approvalTenant(COMPANY, draftId);
    const confirm = await c.door.confirmBill(approvalTenant, { proposalId: draftId }, RUNTIME);
    expect(confirm.ok).toBe(false);
    if (!confirm.ok) expect(confirm.error.code).toBe("PROPOSAL_NOT_APPROVED");

    const snap = await c.adapter.snapshot(COMPANY);
    expect(snap.postings.length).toBe(0);
    expect(snap.intents.length).toBe(0);
    expect(snap.stock.length).toBe(0);
    const rejectedCase = snap.cases.find((r) => r.type === "owner_rejected");
    expect(rejectedCase?.origin).toBe("confirmed");
    expect(rejectedCase?.dsorDecisionId).toBe(rejected.decisionId);
    const decision = snap.decisions.find((d) => d.decisionId === rejected.decisionId);
    expect(decision?.op).toBe("reject_bill");
    expect(decision?.outcome).toBe("ALLOW");
  });

  it("an expired link cannot be used, opens as expired, and expireApproval records the expiry", async () => {
    const { token, draftId } = await draftBill(c);
    c.advance(DAY_MS);
    const opened = await c.door.openApprovalLink(token, RUNTIME);
    expect(opened.status).toBe("expired");
    const submit = await c.door.submitApprovalLink(token, { decision: "approve", lines: editableFromDraft(baseDraft()) }, RUNTIME);
    expect(submit.status).toBe("error");
    if (submit.status === "error") expect(submit.error.code).toBe("APPROVAL_EXPIRED");

    const expired = await c.door.expireApproval(COMPANY, draftId);
    expect(expired.kind).toBe("expired");
    if (expired.kind !== "expired") return;
    const again = await c.door.expireApproval(COMPANY, draftId);
    expect(again.kind).toBe("already_decided");

    const snap = await c.adapter.snapshot(COMPANY);
    expect(snap.proposals[0].status).toBe("expired");
    expect(snap.postings.length).toBe(0);
    expect(snap.intents.length).toBe(0);
    expect(snap.cases.some((r) => r.type === "approval_expired")).toBe(true);
    const decision = snap.decisions.find((d) => d.decisionId === expired.decisionId);
    expect(decision?.reasonCode).toBe("APPROVAL_EXPIRED");
    expect(snap.links[0].status).toBe("expired");
  });

  it("a new link can be sent; the old link stops working and the new one approves", async () => {
    const { token, draftId } = await draftBill(c);
    c.advance(1000);
    const resent = await c.door.resendApproval(c.owner, draftId);
    expect(resent.ok).toBe(true);
    if (!resent.ok) return;
    expect(resent.data.link.version).toBe(2);
    expect(resent.data.link.token).not.toBe(token);
    expect(resent.data.link.expiresAt).toBe(c.now.ms + DAY_MS);
    expect(resent.data.link.signalKey).toBe(`${draftId}:v2`);

    const oldOpen = await c.door.openApprovalLink(token, RUNTIME);
    expect(oldOpen.status).toBe("revoked");
    const oldSubmit = await c.door.submitApprovalLink(token, { decision: "approve" }, RUNTIME);
    expect(oldSubmit.status).toBe("error");
    if (oldSubmit.status === "error") expect(oldSubmit.error.code).toBe("APPROVAL_INVALID");

    const newOpen = await c.door.openApprovalLink(resent.data.link.token, RUNTIME);
    expect(newOpen.status).toBe("open");
    const sub = await c.door.submitApprovalLink(
      resent.data.link.token,
      { decision: "approve", lines: editableFromDraft(baseDraft()) },
      RUNTIME,
    );
    expect(sub.status).toBe("approved");
    if (sub.status === "approved") expect(sub.approvalVersion).toBe(2);
  });

  it("after expiry a new link restores the proposal to pending approval", async () => {
    const { token, draftId } = await draftBill(c);
    c.advance(DAY_MS + 1);
    const exp = await c.door.expireApproval(COMPANY, draftId);
    expect(exp.kind).toBe("expired");
    const oldToken = token;
    const resent = await c.door.resendApproval(c.owner, draftId);
    expect(resent.ok).toBe(true);
    if (!resent.ok) return;
    const oldOpen = await c.door.openApprovalLink(oldToken, RUNTIME);
    expect(oldOpen.status).toBe("expired");
    const opened = await c.door.openApprovalLink(resent.data.link.token, RUNTIME);
    expect(opened.status).toBe("open");
    if (opened.status === "open") expect(opened.view.status).toBe("pending_approval");
  });

  it("resending a link is refused for staff and for already-decided proposals", async () => {
    const { token, draftId } = await draftBill(c);
    const staffResend = await c.door.resendApproval(c.staff, draftId);
    expect(staffResend.ok).toBe(false);
    if (!staffResend.ok) expect(staffResend.error.code).toBe("FORBIDDEN");

    const rejected = await c.door.submitApprovalLink(token, { decision: "reject" }, RUNTIME);
    expect(rejected.status).toBe("rejected");
    const afterReject = await c.door.resendApproval(c.owner, draftId);
    expect(afterReject.ok).toBe(false);
    if (!afterReject.ok) expect(afterReject.error.code).toBe("PROPOSAL_NOT_PENDING");
  });

  it("a tampered or foreign token is invalid and reveals nothing", async () => {
    const { token } = await draftBill(c);
    const parts = token.split(".");
    const forged = `${parts[0]}.${parts[1]}.${parts[2].startsWith("A") ? "B" : "A"}${parts[2].slice(1)}`;
    const opened = await c.door.openApprovalLink(forged, RUNTIME);
    expect(opened.status).toBe("invalid");
    const submit = await c.door.submitApprovalLink(forged, { decision: "approve" }, RUNTIME);
    expect(submit.status).toBe("error");
    if (submit.status === "error") expect(submit.error.code).toBe("APPROVAL_INVALID");
    const junk = await c.door.openApprovalLink("not-a-token", RUNTIME);
    expect(junk.status).toBe("invalid");
  });

  it("opening a link re-checks authority: a revoked owner is refused", async () => {
    const { token } = await draftBill(c);
    c.adapter.updateMembership(COMPANY, OWNER, { status: "revoked" });
    const opened = await c.door.openApprovalLink(token, RUNTIME);
    expect(opened.status).toBe("forbidden");
    const submit = await c.door.submitApprovalLink(token, { decision: "approve", lines: editableFromDraft(baseDraft()) }, RUNTIME);
    expect(submit.status).toBe("error");
    if (submit.status === "error") expect(submit.error.code).toBe("FORBIDDEN");
    c.adapter.updateMembership(COMPANY, OWNER, { status: "active" });
    const after = await c.door.openApprovalLink(token, RUNTIME);
    expect(after.status).toBe("open");
  });

  it("confirming requires exactly the approved lines: different lines are refused", async () => {
    const { token, draftId } = await draftBill(c);
    const lines = editableFromDraft(baseDraft());
    const sub = await c.door.submitApprovalLink(token, { decision: "approve", lines }, RUNTIME);
    expect(sub.status).toBe("approved");
    if (sub.status !== "approved") return;
    const approvalTenant = await c.door.approvalTenant(COMPANY, draftId);
    const different = [{ ...lines[0], quantity: 99 }];
    const res = await c.door.confirmBill(approvalTenant, { proposalId: draftId, lines: different }, RUNTIME);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.error.code).toBe("VALIDATION_ERROR");
    expect((await c.adapter.snapshot(COMPANY)).postings.length).toBe(0);
    expect(sub.proposal.status).toBe("approved");
  });

  it("a return proposal approval can adjust the quantity and is validated without consuming the link", async () => {
    c.adapter.seedCompany({
      companyId: COMPANY,
      shops: [{ shopId: SHOP }],
      memberships: [{ subject: OWNER, role: "owner", shopIds: [SHOP] }],
      linkedNumbers: [{ phone: OWNER_PHONE, shopId: SHOP, subject: OWNER, role: "owner" }],
      stock: [
        { shopId: SHOP, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
      ],
    });
    const proposed = await c.door.recordReturn(c.owner, { batch: "DEMO-S01", quantity: 4 }, RUNTIME);
    expect(proposed.ok).toBe(true);
    if (!proposed.ok || proposed.data.status !== "proposal_saved") return;
    const bad = await c.door.submitApprovalLink(proposed.data.link.token, { decision: "approve", returnQuantity: 0 }, RUNTIME);
    expect(bad.status).toBe("error");
    if (bad.status === "error") expect(bad.error.code).toBe("VALIDATION_ERROR");
    const good = await c.door.submitApprovalLink(proposed.data.link.token, { decision: "approve", returnQuantity: 6 }, RUNTIME);
    expect(good.status).toBe("approved");
    if (good.status !== "approved" || good.mode !== "return") return;
    const approvalTenant = await c.door.approvalTenant(COMPANY, proposed.data.proposalId);
    const confirmed = await c.door.confirmReturn(approvalTenant, { proposalId: proposed.data.proposalId }, RUNTIME);
    expect(confirmed.ok).toBe(true);
    if (confirmed.ok) {
      expect(confirmed.data.removed).toEqual([
        { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 6 },
      ]);
    }
  });

  it("the runtime as-of date is recorded on the bill and the expiry list", async () => {
    const { token, draftId } = await draftBill(c);
    const lines = editableFromDraft(baseDraft());
    const sub = await c.door.submitApprovalLink(token, { decision: "approve", lines }, RUNTIME);
    expect(sub.status).toBe("approved");
    const approvalTenant = await c.door.approvalTenant(COMPANY, draftId);
    const laterRuntime = { asOf: "2026-12-30" };
    const confirmed = await c.door.confirmBill(approvalTenant, { proposalId: draftId }, laterRuntime);
    expect(confirmed.ok).toBe(true);
    if (!confirmed.ok) return;
    expect(confirmed.data.bill.recordedOn).toBe("2026-12-30");
    expect(confirmed.data.list.asOf).toBe("2026-12-30");
    expect(confirmed.data.list.throughDate).toBe("2027-01-29");
    expect(AS_OF).toBe("2026-12-24");
  });
});
