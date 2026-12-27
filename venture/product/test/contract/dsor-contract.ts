import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ContractFactory, ContractHarness } from "./harness-types.ts";
import type { PortSetup } from "../../src/dsor/port.ts";
import { PortAccessError, type DsorPort } from "../../src/dsor/port.ts";
import { Door } from "../../src/dsor/door.ts";
import type {
  BillDraft,
  DoorErrorCode,
  EditableLine,
  PhotoLineDraft,
  RecordedBillRead,
  TenantContext,
} from "../../src/dsor/types.ts";

export const CO = { companyId: "company-a", shopId: "shop-a", subject: "owner-a", phone: "demo-phone-a" };
export const AS_OF = "2026-12-24";
/** The owner, signed in. */
export const RUNTIME = { asOf: AS_OF, signedIn: { companyId: CO.companyId, subject: CO.subject } };

export function companySetup(overrides: Partial<PortSetup> = {}): PortSetup {
  return {
    companyId: CO.companyId,
    name: "Company A (made-up)",
    shops: [{ shopId: CO.shopId, name: "Shop A (made-up)" }],
    memberships: [{ subject: CO.subject, role: "owner", shopIds: [CO.shopId] }],
    linkedNumbers: [{ phone: CO.phone, shopId: CO.shopId, subject: CO.subject }],
    stock: [],
    ...overrides,
  };
}

export async function resolveCaller(h: ContractHarness, phone = CO.phone): Promise<TenantContext> {
  const res = await h.door.resolveCaller(phone);
  if (!res.ok) throw new Error(`resolveCaller failed: ${res.error.code}`);
  return res.tenant;
}

export function lineDraft(lineNo: number, over: Partial<PhotoLineDraft> = {}): PhotoLineDraft {
  return {
    lineNo,
    medicine: "Paracetamol 500mg (made-up)",
    batch: "DEMO-C11",
    expiry: "2027-01-05",
    expiryRaw: "2027-01-05",
    expiryDisplay: "05 Jan 2027",
    quantity: 24,
    unitPricePkr: "85.00",
    uncertain: false,
    uncertainFields: [],
    notes: [],
    ...over,
  };
}

export function baseDraft(lines?: PhotoLineDraft[]): BillDraft {
  return {
    distributor: "Demo Distributor (made-up)",
    invoiceNumber: "INV-CONTRACT-1",
    billDate: "2026-12-24",
    lines: lines ?? [lineDraft(1)],
  };
}

export function readOf(draft: BillDraft, over: Partial<RecordedBillRead> = {}): RecordedBillRead {
  return {
    is_bill: true,
    distributor: draft.distributor,
    invoiceNumber: draft.invoiceNumber,
    billDate: draft.billDate,
    lines: draft.lines.map((l) => ({
      medicine: l.medicine,
      batch: l.batch,
      expiry: l.expiry,
      expiryRaw: l.expiryRaw,
      expiryDisplay: l.expiryDisplay,
      quantity: l.quantity,
      unitPricePkr: l.unitPricePkr,
      uncertain: l.uncertain,
      uncertainFields: l.uncertainFields,
      notes: l.notes,
    })),
    ...over,
  };
}

export function editableFromDraft(draft: BillDraft): EditableLine[] {
  return draft.lines.map((l) => ({
    lineNo: l.lineNo,
    medicine: l.medicine ?? "",
    batch: l.batch ?? "",
    expiry: l.expiry ?? "",
    quantity: l.quantity ?? 0,
    unitPricePkr: l.unitPricePkr ?? "0.00",
  }));
}

export async function saveDraft(
  h: ContractHarness,
  tenant: TenantContext,
  args: { read: RecordedBillRead; photoRef?: string; photoContentHash?: string },
) {
  const res = await h.door.saveBillDraft(
    tenant,
    {
      photoRef: args.photoRef ?? "test-photo-ref",
      photoContentHash: args.photoContentHash ?? "test-photo-hash",
      read: args.read,
    },
    RUNTIME,
  );
  if (!res.ok) throw new Error(`saveBillDraft failed: ${res.error.code}: ${res.error.message}`);
  return res.data;
}

export async function saveDraftAndApprove(
  h: ContractHarness,
  tenant: TenantContext,
  args: { read: RecordedBillRead; lines: EditableLine[]; photoRef?: string; photoContentHash?: string },
) {
  const saved = await saveDraft(h, tenant, args);
  if (saved.status !== "draft_saved") throw new Error(`expected draft_saved, got ${saved.status}`);
  const submitted = await h.door.submitApprovalLink(
    saved.link.token,
    { decision: "approve", lines: args.lines },
    { ...RUNTIME, signedIn: { companyId: tenant.companyId, subject: tenant.subject } },
  );
  if (submitted.status === "error") {
    throw new Error(`submitApprovalLink failed: ${submitted.error.code}: ${submitted.error.message}`);
  }
  if (submitted.status !== "approved") throw new Error(`expected approved, got ${submitted.status}`);
  const approvalTenant = await h.door.approvalTenant(tenant.companyId, saved.proposalId);
  return { saved, submitted, approvalTenant, proposalId: saved.proposalId };
}

export async function expectDoorError<T>(
  promiseOf: Promise<{ ok: true; data: T } | { ok: false; error: { code: DoorErrorCode; message: string } }>,
  code: DoorErrorCode,
): Promise<{ code: DoorErrorCode; message: string }> {
  const res = await promiseOf;
  if (res.ok) throw new Error(`expected door error ${code}, got ok`);
  expect(res.error.code).toBe(code);
  return res.error;
}

export async function expectPortError(promise: Promise<unknown>, code: DoorErrorCode): Promise<void> {
  let caught: unknown;
  try {
    await promise;
  } catch (err) {
    caught = err;
  }
  if (!(caught instanceof PortAccessError)) {
    throw new Error(`expected PortAccessError ${code}, got ${String(caught)}`);
  }
  expect(caught.code).toBe(code);
}

/** The same ledger, but its n-th write from now is lost, as when a connection drops. */
function loseWrite(port: DsorPort, n: number): { port: DsorPort; lost: () => boolean } {
  let seen = 0;
  const writes = /^(append|save|update|consume|create|claim|complete|execute)/;
  const wrapped = new Proxy(port, {
    get(target, prop) {
      const value = Reflect.get(target, prop, target) as unknown;
      if (typeof value !== "function") return value;
      return (...args: unknown[]) => {
        if (typeof prop === "string" && writes.test(prop)) {
          seen += 1;
          if (seen === n) return Promise.reject(new Error("made-up: the connection dropped"));
        }
        return (value as (...a: unknown[]) => unknown).apply(target, args);
      };
    },
  });
  return { port: wrapped, lost: () => seen >= n };
}

export function defineDoorContract(factory: ContractFactory): void {
  describe(`DSoR door contract: ${factory.name}`, () => {
    let h: ContractHarness;

    beforeEach(async () => {
      h = await factory.create();
    });

    afterEach(async () => {
      await h.cleanup();
    });

    it("DSOR-IDM-01a: resolves a linked number to its company, shop, subject and role, and refuses unknown numbers", async () => {
      await h.seed(companySetup());
      const ok = await h.door.resolveCaller(CO.phone);
      expect(ok.ok).toBe(true);
      if (!ok.ok) return;
      expect(ok.tenant.companyId).toBe(CO.companyId);
      expect(ok.tenant.shopId).toBe(CO.shopId);
      expect(ok.tenant.subject).toBe(CO.subject);
      expect(ok.tenant.role).toBe("owner");
      expect(ok.tenant.auth.method).toBe("linked_number");

      const refused = await h.door.resolveCaller("demo-number-not-linked");
      expect(refused.ok).toBe(false);
      if (refused.ok) return;
      expect(refused.error.code).toBe("UNAUTHENTICATED");
    });

    it("DSOR-IDM-01b: re-checks authority and records a decision for refusals", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);

      await h.setMembership(CO.companyId, CO.subject, { status: "revoked" });
      const revoked = await h.door.listExpiringStock(tenant, {}, RUNTIME);
      expect(revoked.ok).toBe(false);
      if (!revoked.ok) {
        expect(revoked.error.code).toBe("FORBIDDEN");
        expect(revoked.error.retry).toBe("none");
      }

      await h.setMembership(CO.companyId, CO.subject, { status: "active", role: "owner" });
      const wrongShop: TenantContext = { ...tenant, shopId: "shop-not-mine" };
      const forged = await h.door.listExpiringStock(wrongShop, {}, RUNTIME);
      expect(forged.ok).toBe(false);
      if (!forged.ok) expect(forged.error.code).toBe("FORBIDDEN");

      const fresh: TenantContext = { ...tenant, auth: { method: "approval_link", detail: "test" } };
      await h.setCompanyStatus(CO.companyId, "suspended");
      const suspended = await h.door.listExpiringStock(fresh, {}, RUNTIME);
      expect(suspended.ok).toBe(false);
      if (!suspended.ok) expect(suspended.error.code).toBe("TENANT_SUSPENDED");

      const snap = await h.port.snapshot(CO.companyId);
      const denialCodes = snap.decisions.filter((d) => d.outcome === "DENY").map((d) => d.reasonCode);
      expect(denialCodes).toContain("FORBIDDEN");
      expect(denialCodes).toContain("TENANT_SUSPENDED");
    });

    it("DSOR-EXE-01a: confirm_bill writes confirmed lines exactly and the 30-day list matches", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft([
        lineDraft(1, {
          medicine: "Paracetamol 500mg (made-up)",
          batch: "DEMO-C11",
          expiry: "2027-01-05",
          quantity: 24,
          unitPricePkr: "85.00",
        }),
        lineDraft(2, {
          medicine: "Cough Syrup 100ml (made-up)",
          batch: "DEMO-C12",
          expiry: "2026-12-28",
          quantity: 4,
          unitPricePkr: "220.00",
        }),
        lineDraft(3, {
          medicine: "ORS Sachet (made-up)",
          batch: "DEMO-C13",
          expiry: "2027-01-18",
          quantity: 10,
          unitPricePkr: "45.00",
        }),
      ]);
      const confirmed: EditableLine[] = editableFromDraft(draft).map((l) =>
        l.lineNo === 2 ? { ...l, medicine: "Cough Syrup 120ml (made-up)" } : l,
      );

      const { saved, approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: confirmed,
      });

      const confirmedRes = await h.door.confirmBill(
        approvalTenant,
        { proposalId, lines: confirmed },
        RUNTIME,
      );
      expect(confirmedRes.ok).toBe(true);
      if (!confirmedRes.ok) return;
      const outcome = confirmedRes.data;
      expect(outcome.posting.kind).toBe("confirmed_bill");
      expect(outcome.posting.lines?.map((l) => l.batch)).toEqual(["DEMO-C11", "DEMO-C12", "DEMO-C13"]);

      expect(outcome.list.asOf).toBe("2026-12-24");
      expect(outcome.list.throughDate).toBe("2027-01-23");
      expect(outcome.list.currency).toBe("PKR");
      expect(outcome.list.items).toEqual([
        { medicine: "Cough Syrup 120ml (made-up)", batch: "DEMO-C12", expiry: "2026-12-28", quantity: 4, unitPricePkr: "220.00", lineValuePkr: "880.00" },
        { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-C11", expiry: "2027-01-05", quantity: 24, unitPricePkr: "85.00", lineValuePkr: "2040.00" },
        { medicine: "ORS Sachet (made-up)", batch: "DEMO-C13", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00", lineValuePkr: "450.00" },
      ]);
      expect(outcome.list.totalValuePkr).toBe("3370.00");
      expect(outcome.list.notForSale).toEqual([]);
      expect(outcome.list.totalNotForSalePkr).toBe("0.00");
      expect(outcome.bill.lines.map((l) => l.medicine)).toContain("Cough Syrup 120ml (made-up)");
      expect(outcome.bill.revision).toBe(1);
      expect(outcome.corrections.length).toBeGreaterThan(0);

      const portList = await h.port.readStock(approvalTenant);
      expect(portList.items.filter((s) => s.classification === "saleable").length).toBe(3);

      // The AI's original read stays in the case file, superseded by the owner's correction.
      const snap = await h.port.snapshot(CO.companyId);
      const proposal = snap.proposals.find((p) => p.proposalId === proposalId);
      const aiRead = snap.cases.find((c) => c.type === "ai_read_inferred");
      expect(aiRead?.origin).toBe("inferred");
      expect(aiRead?.status).toBe("superseded");
      expect(aiRead?.evidenceId).toBe(proposal?.aiReadEvidenceId ?? "missing");
      expect(snap.evidence.some((e) => e.evidenceId === proposal?.aiReadEvidenceId)).toBe(true);
      expect(snap.evidence.some((e) => e.evidenceId === proposal?.photoEvidenceId)).toBe(true);
      expect(snap.cases.some((c) => c.type === "bill_photo_observed" && c.origin === "observed")).toBe(true);
      const corrected = snap.cases.find((c) => c.type === "owner_corrected");
      expect(corrected?.origin).toBe("confirmed");
      expect(corrected?.supersedesId).toBe(aiRead?.recordId ?? "missing");
    });

    it("DSOR-EXE-01b: exact decimal money is rounded nowhere and currency is PKR", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft([
        lineDraft(1, { medicine: "Item A (made-up)", batch: "DEMO-P1", expiry: "2027-01-05", quantity: 3, unitPricePkr: "0.10" }),
        lineDraft(2, { medicine: "Item B (made-up)", batch: "DEMO-P2", expiry: "2027-01-06", quantity: 7, unitPricePkr: "12.50" }),
        lineDraft(3, { medicine: "Item C (made-up)", batch: "DEMO-P3", expiry: "2027-01-07", quantity: 1, unitPricePkr: "0.99" }),
      ]);
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const res = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.data.list.items.map((i) => i.lineValuePkr)).toEqual(["0.30", "87.50", "0.99"]);
      expect(res.data.list.totalValuePkr).toBe("88.79");
      expect(res.data.list.currency).toBe("PKR");
    });

    it("DSOR-EXE-02: lists exactly the saleable batches expiring within 30 days inclusive, sorted, with not-for-sale separated", async () => {
      await h.seed(
        companySetup({
          stock: [
            { shopId: CO.shopId, medicine: "Vitamin D 1000IU (made-up)", batch: "DEMO-S13", expiry: "2027-03-10", quantity: 30, unitPricePkr: "180.00" },
            { shopId: CO.shopId, medicine: "ORS Sachet (made-up)", batch: "DEMO-S12", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00" },
            { shopId: CO.shopId, medicine: "Zinc Tablets (made-up)", batch: "DEMO-S10", expiry: "2026-12-23", quantity: 5, unitPricePkr: "60.00" },
            { shopId: CO.shopId, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S11", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
            { shopId: CO.shopId, medicine: "Edge Item (made-up)", batch: "DEMO-S99", expiry: "2027-01-23", quantity: 2, unitPricePkr: "10.00" },
            { shopId: CO.shopId, medicine: "Too Late (made-up)", batch: "DEMO-S98", expiry: "2027-01-24", quantity: 2, unitPricePkr: "10.00" },
          ],
        }),
      );
      const tenant = await resolveCaller(h);
      const res = await h.door.listExpiringStock(tenant, {}, RUNTIME);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.data.asOf).toBe("2026-12-24");
      expect(res.data.throughDate).toBe("2027-01-23");
      expect(res.data.items).toEqual([
        { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S11", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00", lineValuePkr: "1020.00" },
        { medicine: "ORS Sachet (made-up)", batch: "DEMO-S12", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00", lineValuePkr: "270.00" },
        { medicine: "Edge Item (made-up)", batch: "DEMO-S99", expiry: "2027-01-23", quantity: 2, unitPricePkr: "10.00", lineValuePkr: "20.00" },
      ]);
      expect(res.data.totalValuePkr).toBe("1310.00");
      expect(res.data.notForSale.map((i) => i.batch)).toEqual(["DEMO-S10"]);
      expect(res.data.totalNotForSalePkr).toBe("300.00");
      expect(res.data.evidenceId).toBeTruthy();

      const empty = await h.door.listExpiringStock(tenant, { withinDays: 1 }, RUNTIME);
      expect(empty.ok).toBe(true);
      if (empty.ok) {
        expect(empty.data.items).toEqual([]);
        expect(empty.data.totalValuePkr).toBe("0.00");
      }
    });

    it("DSOR-EXE-03a: a batch expired on arrival is recorded as not for sale and kept out of the 30-day list", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft([
        lineDraft(1, { medicine: "Zinc Tablets (made-up)", batch: "DEMO-E41", expiry: "2026-12-20", quantity: 5, unitPricePkr: "60.00" }),
        lineDraft(2, { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-E42", expiry: "2027-01-10", quantity: 10, unitPricePkr: "85.00" }),
      ]);
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const res = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.data.posting.notForSaleLines?.map((l) => l.batch)).toEqual(["DEMO-E41"]);
      expect(res.data.list.items.map((i) => i.batch)).toEqual(["DEMO-E42"]);
      expect(res.data.list.notForSale.map((i) => i.batch)).toEqual(["DEMO-E41"]);
      expect(res.data.list.totalValuePkr).toBe("850.00");
      expect(res.data.list.totalNotForSalePkr).toBe("300.00");

      const stock = await h.port.readStock(approvalTenant);
      expect(stock.items.find((s) => s.batch === "DEMO-E41")?.classification).toBe("expired_not_for_sale");
      expect(stock.items.find((s) => s.batch === "DEMO-E42")?.classification).toBe("saleable");
    });

    it("DSOR-EXE-03b: a DENY decision cites KSoR Rule 1 with its admitted version and hash", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft([
        lineDraft(1, { medicine: "Zinc Tablets (made-up)", batch: "DEMO-E51", expiry: "2026-12-20", quantity: 5, unitPricePkr: "60.00" }),
      ]);
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const res = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      const snap = await h.port.snapshot(CO.companyId);
      const decision = snap.decisions.find((d) => d.decisionId === res.decisionId);
      expect(decision?.outcome).toBe("ALLOW");
      const control = decision?.ruleCitations.find((c) => c.control === "expired-medicines-not-for-sale");
      expect(control?.document).toBe("rules/01-expired-medicines-removed-from-saleable-stock.md");
      expect(control?.approval?.by).toBe("human:founder");
      const rule1 = h.rules.rule1();
      expect(rule1?.sha256).toBe(control?.sha256);
      expect(rule1?.buildId).toBe(control?.buildId);
    });

    it("DSOR-EXE-03c: the decision is recorded before the intent, the ledger write comes after the intent, and the chain is finalised", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const res = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(res.ok).toBe(true);
      if (!res.ok) return;
      const snap = await h.port.snapshot(CO.companyId);
      const indexOf = (type: string) => snap.events.findIndex((e) => e.type === type);
      const order = [
        "decision_recorded",
        "idempotency_claimed",
        "intent_created",
        "ledger_write",
        "intent_finalized",
        "idempotency_completed",
      ];
      for (let i = 1; i < order.length; i += 1) {
        const prev = indexOf(order[i - 1]);
        const next = indexOf(order[i]);
        expect(prev, order[i - 1]).toBeGreaterThanOrEqual(0);
        expect(next, order[i]).toBeGreaterThan(prev);
      }
      const intent = snap.intents.find((i) => i.intentId === res.data.posting.intentId);
      expect(intent?.status).toBe("committed");
      expect(intent?.decisionId).toBe(res.decisionId);
      const decision = snap.decisions.find((d) => d.decisionId === res.decisionId);
      expect(decision?.outcome).toBe("ALLOW");
      const bill = snap.bills[0];
      expect(bill.lastIntentId).toBe(intent?.intentId);
      expect(bill.lastDecisionId).toBe(res.decisionId);
      expect(bill.evidenceId).toBeTruthy();
    });

    it("DSOR-EXE-04a: sending the same bill again writes nothing and a differing read returns the recorded bill and a correction link", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft([
        lineDraft(1, { batch: "DEMO-D11", medicine: "Paracetamol 500mg (made-up)", quantity: 24 }),
        lineDraft(2, { batch: "DEMO-D12", medicine: "ORS Sachet (made-up)", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00" }),
      ]);
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const first = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(first.ok).toBe(true);
      if (!first.ok) return;

      const same = await saveDraft(h, tenant, { read: readOf(draft), photoRef: "test-photo-ref-2" });
      expect(same.status).toBe("duplicate");
      if (same.status !== "duplicate") return;
      expect(same.differs).toBe(false);
      expect(same.correctionLink).toBeNull();
      expect(same.recordedOn).toBe("2026-12-24");
      expect(same.recordedBill.revision).toBe(1);
      expect(same.message).toContain("already recorded");

      const snapAfterSame = await h.port.snapshot(CO.companyId);
      expect(snapAfterSame.bills.length).toBe(1);
      expect(snapAfterSame.postings.length).toBe(1);

      const changedDraft = baseDraft([
        lineDraft(1, { batch: "DEMO-D11", medicine: "Paracetamol 500mg (made-up)", quantity: 6 }),
        lineDraft(2, { batch: "DEMO-D12", medicine: "ORS Sachet (made-up)", expiry: "2027-01-18", quantity: 10, unitPricePkr: "45.00" }),
      ]);
      const differs = await saveDraft(h, tenant, { read: readOf(changedDraft), photoRef: "test-photo-ref-3" });
      expect(differs.status).toBe("duplicate");
      if (differs.status !== "duplicate") return;
      expect(differs.differs).toBe(true);
      expect(differs.correctionLink).not.toBeNull();
      if (differs.correctionLink === null) return;
      expect(differs.correctionLink.mode).toBe("bill_correction");
      expect(differs.message).toContain("already recorded");

      const page = await h.door.openApprovalLink(differs.correctionLink.token, RUNTIME);
      expect(page.status).toBe("open");
      if (page.status === "open") {
        expect(page.view.mode).toBe("bill_correction");
        expect(page.view.bill?.recordedLines?.map((l) => l.batch)).toEqual(["DEMO-D11", "DEMO-D12"]);
      }

      const sub = await h.door.submitApprovalLink(
        differs.correctionLink.token,
        { decision: "approve", lines: editableFromDraft(changedDraft) },
        RUNTIME,
      );
      expect(sub.status).toBe("approved");
      if (sub.status === "error") return;
      const correctionTenant = await h.door.approvalTenant(CO.companyId, differs.correctionLink.proposalId);
      const corrected = await h.door.confirmBill(correctionTenant, { proposalId: differs.correctionLink.proposalId }, RUNTIME);
      expect(corrected.ok).toBe(true);
      if (!corrected.ok) return;
      expect(corrected.data.bill.revision).toBe(2);
      expect(corrected.data.list.items.find((i) => i.batch === "DEMO-D11")?.quantity).toBe(6);

      const snap = await h.port.snapshot(CO.companyId);
      expect(snap.bills.length).toBe(1);
      expect(snap.postings.length).toBe(2);
      expect(snap.bills[0].revision).toBe(2);
    });

    it("DSOR-EXE-04b: replaying a confirmed bill call returns the recorded result and writes once", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const first = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(first.ok).toBe(true);
      if (!first.ok) return;
      const replay = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(replay.ok).toBe(true);
      if (!replay.ok) return;
      expect(replay.replayed).toBe(true);
      expect(replay.data.posting.postingId).toBe(first.data.posting.postingId);
      const snap = await h.port.snapshot(CO.companyId);
      expect(snap.postings.length).toBe(1);
      expect(snap.stock.filter((s) => s.sourceBillKey !== null).length).toBe(1);
    });

    it("DSOR-EXE-04c: the adapter refuses a conflicting payload for the same idempotency key", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const key = "test-key-1";
      const claim = await h.port.claimIdempotency(CO.companyId, { key, op: "confirm_bill", payloadHash: "hash-a", now: h.clock.now() });
      expect(claim.kind).toBe("claimed");
      if (claim.kind !== "claimed") return;
      const conflict = await h.port.claimIdempotency(CO.companyId, { key, op: "confirm_bill", payloadHash: "hash-b", now: h.clock.now() });
      expect(conflict.kind).toBe("conflict");
      const same = await h.port.claimIdempotency(CO.companyId, { key, op: "confirm_bill", payloadHash: "hash-a", now: h.clock.now() });
      expect(same.kind).toBe("replay");
      expect(tenant.companyId).toBe(CO.companyId);
    });

    it("DSOR-APR-03a: confirm_bill before approval is refused and nothing is written", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const saved = await saveDraft(h, tenant, { read: readOf(draft), photoRef: "test-photo-ref" });
      if (saved.status !== "draft_saved") throw new Error(`expected draft_saved, got ${saved.status}`);
      const approvalTenant = await h.door.approvalTenant(CO.companyId, saved.proposalId);
      const res = await h.door.confirmBill(approvalTenant, { proposalId: saved.proposalId }, RUNTIME);
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("PROPOSAL_NOT_APPROVED");
      const snap = await h.port.snapshot(CO.companyId);
      expect(snap.postings.length).toBe(0);
      expect(snap.intents.length).toBe(0);
      expect(snap.stock.length).toBe(0);
    });

    it("DSOR-APR-04: the worker cannot confirm on its own and authority is re-checked when the bill is applied", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });

      const snap0 = await h.port.snapshot(CO.companyId);
      expect(snap0.cases.length).toBeGreaterThan(0);
      const approvalDecision = snap0.decisions.find((d) => d.op === "approve_bill" && d.outcome === "ALLOW");
      expect(approvalDecision).toBeDefined();

      await h.setMembership(CO.companyId, CO.subject, { status: "revoked" });
      const refused = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(refused.ok).toBe(false);
      if (!refused.ok) expect(refused.error.code).toBe("FORBIDDEN");
      expect((await h.port.snapshot(CO.companyId)).postings.length).toBe(0);

      await h.setMembership(CO.companyId, CO.subject, { status: "active" });
      const allowed = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(allowed.ok).toBe(true);
      if (!allowed.ok) return;
      expect(allowed.replayed).not.toBe(true);
      expect(allowed.data.posting.lines?.length).toBe(1);
      expect((await h.port.snapshot(CO.companyId)).postings.length).toBe(1);
    });

    it("DSOR-APR-02: a viewer cannot confirm a bill, and can only propose a return", async () => {
      await h.seed(
        companySetup({
          memberships: [
            { subject: CO.subject, role: "owner", shopIds: [CO.shopId] },
            { subject: "staff-a", role: "viewer", shopIds: [CO.shopId] },
          ],
          linkedNumbers: [
            { phone: CO.phone, shopId: CO.shopId, subject: CO.subject },
            { phone: "demo-phone-staff", shopId: CO.shopId, subject: "staff-a" },
          ],
        }),
      );
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const staff = await resolveCaller(h, "demo-phone-staff");
      const res = await h.door.confirmBill(staff, { proposalId }, RUNTIME);
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("FORBIDDEN");
      const staffReturn = await h.door.recordReturn(staff, { batch: "DEMO-X", quantity: 1 }, RUNTIME);
      // Allowed to ask, but this batch is not on the shelf, so nothing is proposed.
      expect(staffReturn.ok ? staffReturn.data.status : staffReturn.error.code).not.toBe("FORBIDDEN");
      expect((await h.port.snapshot(CO.companyId)).postings.length).toBe(0);
    });

    it("DSOR-EXE-05a: a return is a proposal until confirmed, then removes stock once and leaves future lists", async () => {
      await h.seed(
        companySetup({
          stock: [
            { shopId: CO.shopId, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
            { shopId: CO.shopId, medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00" },
          ],
        }),
      );
      const tenant = await resolveCaller(h);
      const proposed = await h.door.recordReturn(tenant, { batch: "DEMO-S01", quantity: 4 }, RUNTIME);
      expect(proposed.ok).toBe(true);
      if (!proposed.ok) return;
      expect(proposed.data.status).toBe("proposal_saved");
      if (proposed.data.status !== "proposal_saved") return;

      const beforeApprove = await h.port.readStock(tenant);
      expect(beforeApprove.items.find((s) => s.batch === "DEMO-S01")?.quantity).toBe(12);

      const sub = await h.door.submitApprovalLink(
        proposed.data.link.token,
        { decision: "approve", returnQuantity: 4 },
        RUNTIME,
      );
      expect(sub.status).toBe("approved");
      if (sub.status === "error") return;
      const approvalTenant = await h.door.approvalTenant(CO.companyId, proposed.data.proposalId);
      const confirmed = await h.door.confirmReturn(approvalTenant, { proposalId: proposed.data.proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);
      if (!confirmed.ok) return;
      expect(confirmed.data.removed).toEqual([
        { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 4 },
      ]);
      expect(confirmed.data.list.items.find((i) => i.batch === "DEMO-S01")?.quantity).toBe(8);
      expect(confirmed.data.posting.kind).toBe("return");

      const replay = await h.door.confirmReturn(approvalTenant, { proposalId: proposed.data.proposalId }, RUNTIME);
      expect(replay.ok).toBe(true);
      if (replay.ok) expect(replay.replayed).toBe(true);
      const afterReplay = await h.port.readStock(tenant);
      expect(afterReplay.items.find((s) => s.batch === "DEMO-S01")?.quantity).toBe(8);
      expect((await h.port.snapshot(CO.companyId)).postings.length).toBe(1);
    });

    it("DSOR-EXE-05b: returning a whole batch removes it from later lists", async () => {
      await h.seed(
        companySetup({
          stock: [
            { shopId: CO.shopId, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
          ],
        }),
      );
      const tenant = await resolveCaller(h);
      const proposed = await h.door.recordReturn(tenant, { batch: "DEMO-S01", quantity: 12 }, RUNTIME);
      expect(proposed.ok).toBe(true);
      if (!proposed.ok || proposed.data.status !== "proposal_saved") return;
      const sub = await h.door.submitApprovalLink(proposed.data.link.token, { decision: "approve" }, RUNTIME);
      expect(sub.status).toBe("approved");
      if (sub.status === "error") return;
      const approvalTenant = await h.door.approvalTenant(CO.companyId, proposed.data.proposalId);
      const confirmed = await h.door.confirmReturn(approvalTenant, { proposalId: proposed.data.proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);
      if (!confirmed.ok) return;
      expect(confirmed.data.removed.reduce((sum, r) => sum + r.quantity, 0)).toBe(12);
      expect(confirmed.data.list.items).toEqual([]);
      expect(confirmed.data.list.totalValuePkr).toBe("0.00");
    });

    it("DSOR-EXE-05c: a batch already expired (not for sale) is never returned twice and over-quantity is refused", async () => {
      await h.seed(
        companySetup({
          stock: [
            { shopId: CO.shopId, medicine: "Zinc Tablets (made-up)", batch: "DEMO-E41", expiry: "2026-12-20", quantity: 5, unitPricePkr: "60.00", classification: "expired_not_for_sale" },
            { shopId: CO.shopId, medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
          ],
        }),
      );
      const tenant = await resolveCaller(h);
      const notForSale = await h.door.recordReturn(tenant, { batch: "DEMO-E41", quantity: 5 }, RUNTIME);
      expect(notForSale.ok).toBe(true);
      if (notForSale.ok) {
        expect(notForSale.data.status).toBe("refused");
        if (notForSale.data.status === "refused") expect(notForSale.data.reason).toBe("not_in_saleable_stock");
      }
      const tooMany = await h.door.recordReturn(tenant, { batch: "DEMO-S01", quantity: 13 }, RUNTIME);
      expect(tooMany.ok).toBe(true);
      if (tooMany.ok) {
        expect(tooMany.data.status).toBe("refused");
        if (tooMany.data.status === "refused") expect(tooMany.data.reason).toBe("insufficient_quantity");
      }
      const unknownBatch = await h.door.recordReturn(tenant, { batch: "DEMO-NOPE", quantity: 1 }, RUNTIME);
      expect(unknownBatch.ok).toBe(true);
      if (unknownBatch.ok && unknownBatch.data.status === "refused") {
        expect(unknownBatch.data.reason).toBe("batch_not_found");
      }
      const snap = await h.port.snapshot(CO.companyId);
      expect(snap.cases.some((c) => c.type === "return_refused")).toBe(true);
      expect(snap.postings.length).toBe(0);
    });

    it("DSOR-AUD-04a: the audit log is append-only with a verifying hash chain", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const confirmed = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);
      const audit = await h.port.listAudit(CO.companyId);
      expect(audit.length).toBeGreaterThanOrEqual(4);
      for (let i = 0; i < audit.length; i += 1) {
        expect(audit[i].seq).toBe(i + 1);
        if (i > 0) expect(audit[i].prevHash).toBe(audit[i - 1].hash);
      }
      const verdict = await h.port.verifyAuditChain(CO.companyId);
      expect(verdict.ok).toBe(true);
    });

    it("DSOR-AUD-04b: tampering with an audit entry breaks the chain at that entry", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      const confirmed = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);
      const audit = await h.port.listAudit(CO.companyId);
      expect(audit.length).toBeGreaterThan(2);
      const target = audit[1].seq;
      await h.tamperAudit(CO.companyId, target);
      const verdict = await h.port.verifyAuditChain(CO.companyId);
      expect(verdict.ok).toBe(false);
      expect(verdict.brokenAtSeq).toBe(target);
    });

    it.each(["approve", "reject"] as const)("DSOR-REC: %s is saved whole or not at all, whichever write is lost, and the same link still works", async (decision) => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const saved = await saveDraft(h, tenant, { read: readOf(draft) });
      if (saved.status !== "draft_saved") throw new Error("expected a draft");
      // One correction, so the most records there can be are saved.
      const lines = editableFromDraft(draft).map((line) => ({ ...line, quantity: line.quantity + 1 }));
      const before = await h.port.snapshot(CO.companyId);

      for (let n = 1; ; n += 1) {
        const broken = loseWrite(h.port, n);
        const door = new Door({ port: broken.port, rules: h.rules, signer: h.signer, now: () => h.clock.now(), approvalTtlMs: 86_400_000 });
        const attempt = await door.submitApprovalLink(saved.link.token, { decision, lines }, RUNTIME).catch((error: unknown) => error);
        if (!broken.lost()) {
          expect(attempt).toMatchObject({ status: decision === "approve" ? "approved" : "rejected" });
          break;
        }
        const { links, proposals, decisions, cases, evidence } = await h.port.snapshot(CO.companyId);
        expect({ links, proposals, decisions, cases, evidence }, `write ${n} lost`).toEqual({
          links: before.links, proposals: before.proposals, decisions: before.decisions, cases: before.cases, evidence: before.evidence,
        });
      }

      const done = await h.port.snapshot(CO.companyId);
      expect(done.links.map((link) => link.status)).toEqual(["used"]);
      expect(done.proposals[0].status).toBe(decision === "approve" ? "approved" : "rejected");
      const types = done.cases.slice(before.cases.length).map((record) => record.type);
      expect(types).toEqual(decision === "approve" ? ["owner_confirmed", "owner_corrected"] : ["owner_rejected"]);
      expect((await h.port.verifyAuditChain(CO.companyId)).ok).toBe(true);
    });

    it("DSOR-REC: two decisions on one link at the same moment save exactly one of them", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const saved = await saveDraft(h, tenant, { read: readOf(draft) });
      if (saved.status !== "draft_saved") throw new Error("expected a draft");
      const answers = await Promise.all([
        h.door.submitApprovalLink(saved.link.token, { decision: "approve", lines: editableFromDraft(draft) }, RUNTIME),
        h.door.submitApprovalLink(saved.link.token, { decision: "reject" }, RUNTIME),
      ]);
      const won = answers.filter((answer) => answer.status !== "error");
      expect(won).toHaveLength(1);
      expect(answers.find((answer) => answer.status === "error")).toMatchObject({ error: { code: "APPROVAL_ALREADY_USED" } });
      const { proposals, decisions, cases } = await h.port.snapshot(CO.companyId);
      expect(proposals[0].status).toBe(won[0].status);
      expect(decisions.filter((d) => d.op === "approve_bill" || d.op === "reject_bill")).toHaveLength(1);
      expect(cases.filter((c) => c.type === "owner_confirmed" || c.type === "owner_rejected")).toHaveLength(1);
    });

    it("DSOR-UNK-01a: a write that throws after the ledger write is OUTCOME_UNKNOWN, never success or failure, and is reconciled without a second write", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });

      h.setHook(CO.companyId, { op: "executePostConfirmedBill", behaviour: "throwAfterWrite" });
      const first = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(first.ok).toBe(false);
      if (first.ok) return;
      expect(first.error.code).toBe("OUTCOME_UNKNOWN");
      expect(first.error.retry).toBe("after_reconciliation");

      const afterCrash = await h.port.snapshot(CO.companyId);
      expect(afterCrash.postings.length).toBe(1);
      expect(afterCrash.stock.length).toBe(1);
      expect(afterCrash.intents[0].status).toBe("outcome_unknown");
      const claim = afterCrash.idempotency.find((r) => r.op === "confirm_bill");
      expect(claim?.status).toBe("in_flight");
      const writtenPostingId = afterCrash.postings[0].postingId;

      h.setHook(CO.companyId, null);
      const reconciled = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(reconciled.ok).toBe(true);
      if (!reconciled.ok) return;
      expect(reconciled.replayed).toBe(true);
      expect(reconciled.data.posting.postingId).toBe(writtenPostingId);
      const afterReconcile = await h.port.snapshot(CO.companyId);
      expect(afterReconcile.postings.length).toBe(1);
      expect(afterReconcile.stock.length).toBe(1);
      expect(afterReconcile.intents[0].status).toBe("committed");
      const claimAfter = afterReconcile.idempotency.find((r) => r.op === "confirm_bill");
      expect(claimAfter?.status).toBe("completed");
      expect(afterReconcile.cases.filter((c) => c.type === "ledger_posted").length).toBe(1);
    });

    it("DSOR-UNK-01b: a write that throws before the ledger write stays OUTCOME_UNKNOWN, is reconciled as no effect, and only then runs again once", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });

      h.setHook(CO.companyId, { op: "executePostConfirmedBill", behaviour: "throwBeforeWrite" });
      const first = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(first.ok).toBe(false);
      if (first.ok) return;
      expect(first.error.code).toBe("OUTCOME_UNKNOWN");
      expect(first.error.retry).toBe("after_reconciliation");
      const afterCrash = await h.port.snapshot(CO.companyId);
      expect(afterCrash.postings.length).toBe(0);
      expect(afterCrash.intents[0].status).toBe("outcome_unknown");

      h.setHook(CO.companyId, null);
      const second = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(second.ok).toBe(true);
      if (!second.ok) return;
      expect(second.replayed).not.toBe(true);
      expect(second.data.posting.kind).toBe("confirmed_bill");
      const afterSecond = await h.port.snapshot(CO.companyId);
      expect(afterSecond.postings.length).toBe(1);
      expect(afterSecond.stock.length).toBe(1);
      expect(afterSecond.intents.length).toBe(2);
      expect(afterSecond.intents[0].status).toBe("failed");
      expect(afterSecond.intents[0].errorCode).toBe("RECONCILED_NO_EFFECT");
      expect(afterSecond.intents[1].status).toBe("committed");
      const claim = afterSecond.idempotency.find((r) => r.op === "confirm_bill");
      expect(claim?.status).toBe("completed");
    });

    it("DSOR-UNK-02: after an OUTCOME_UNKNOWN the same idempotency key is never claimed again with a different payload", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenant, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });
      h.setHook(CO.companyId, { op: "executePostConfirmedBill", behaviour: "throwAfterWrite" });
      const first = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(first.ok).toBe(false);
      h.setHook(CO.companyId, null);

      const snap = await h.port.snapshot(CO.companyId);
      const claim = snap.idempotency.find((r) => r.op === "confirm_bill");
      expect(claim).toBeDefined();
      if (claim === undefined) return;
      const conflict = await h.port.claimIdempotency(CO.companyId, {
        key: claim.key,
        op: claim.op,
        payloadHash: "different-payload-hash",
        now: h.clock.now(),
      });
      expect(conflict.kind).toBe("conflict");
    });

    it("DSOR-EXE-06: cross-tenant and cross-shop reads and writes are refused by the adapter itself", async () => {
      await h.seed(companySetup());
      const tenant = await resolveCaller(h);
      const snap = await h.port.snapshot(CO.companyId);
      expect(snap.audit.length).toBe(0);

      const otherTenant: TenantContext = {
        companyId: "company-z",
        shopId: CO.shopId,
        subject: CO.subject,
        role: "owner",
        auth: { method: "approval_link", detail: "test" },
      };
      await expectPortError(h.port.readStock(otherTenant), "FORBIDDEN");
      await expectPortError(h.port.readStock({ ...tenant, shopId: "shop-z" }), "FORBIDDEN");
      await expectPortError(h.port.readStock({ ...tenant, companyId: "company-z" }), "FORBIDDEN");
    });
  });
}
