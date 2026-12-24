import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { ContractFactory, ContractHarness } from "./harness-types.ts";
import type { PortSetup } from "../../src/dsor/port.ts";
import type { TenantContext } from "../../src/dsor/types.ts";
import {
  baseDraft,
  editableFromDraft,
  expectPortError,
  readOf,
  resolveCaller,
  RUNTIME,
  saveDraftAndApprove,
} from "./dsor-contract.ts";

const A = { companyId: "company-a", shopId: "shop-a", subject: "owner-a", phone: "demo-phone-a" } as const;
const B = { companyId: "company-b", shopId: "shop-b", subject: "owner-b", phone: "demo-phone-b" } as const;

function seedA(): PortSetup {
  return {
    companyId: A.companyId,
    name: "Company A (made-up)",
    shops: [{ shopId: A.shopId, name: "Shop A (made-up)" }],
    memberships: [{ subject: A.subject, role: "owner", shopIds: [A.shopId] }],
    linkedNumbers: [{ phone: A.phone, shopId: A.shopId, subject: A.subject, role: "owner" }],
    stock: [
      { shopId: A.shopId, medicine: "Shared Name (made-up)", batch: "SHARED-BATCH", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
    ],
  };
}

function seedB(): PortSetup {
  return {
    companyId: B.companyId,
    name: "Company B (made-up)",
    shops: [{ shopId: B.shopId, name: "Shop B (made-up)" }],
    memberships: [{ subject: B.subject, role: "owner", shopIds: [B.shopId] }],
    linkedNumbers: [{ phone: B.phone, shopId: B.shopId, subject: B.subject, role: "owner" }],
    stock: [
      { shopId: B.shopId, medicine: "Shared Name (made-up)", batch: "SHARED-BATCH", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00" },
    ],
  };
}

export function defineCrossTenantSuite(factory: ContractFactory): void {
  describe(`tenant isolation contract: ${factory.name}`, () => {
    let h: ContractHarness;

    beforeEach(async () => {
      h = await factory.create();
      await h.seed(seedA());
      await h.seed(seedB());
    });

    afterEach(async () => {
      await h.cleanup();
    });

    it("TENANT-01: each company's expiring list reads only its own stock even with shared names", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const tenantB = await resolveCaller(h, B.phone);

      const draftA = baseDraft([
        {
          lineNo: 1,
          medicine: "Company A Item (made-up)",
          batch: "A-ONLY",
          expiry: "2027-01-10",
          expiryRaw: "2027-01-10",
          expiryDisplay: "10 Jan 2027",
          quantity: 2,
          unitPricePkr: "100.00",
          uncertain: false,
          uncertainFields: [],
          notes: [],
        },
      ]);
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenantA, {
        read: readOf(draftA),
        lines: editableFromDraft(draftA),
      });
      const confirmed = await h.door.confirmBill(approvalTenant, { proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);

      const listA = await h.door.listExpiringStock(tenantA, {}, RUNTIME);
      const listB = await h.door.listExpiringStock(tenantB, {}, RUNTIME);
      expect(listA.ok && listA.data.items.map((i) => i.batch).sort()).toEqual(["A-ONLY", "SHARED-BATCH"]);
      expect(listB.ok && listB.data.items.map((i) => i.batch)).toEqual(["SHARED-BATCH"]);
      if (listA.ok) expect(listA.data.totalValuePkr).toBe("1220.00");
      if (listB.ok) expect(listB.data.totalValuePkr).toBe("1020.00");
    });

    it("TENANT-02: a tenant context carrying another company or shop cannot read or write", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const tenantB = await resolveCaller(h, B.phone);

      await expectPortError(h.port.readStock({ ...tenantA, companyId: B.companyId }), "FORBIDDEN");
      await expectPortError(h.port.readStock({ ...tenantA, shopId: B.shopId }), "FORBIDDEN");
      await expectPortError(h.port.readStock({ ...tenantA, companyId: B.companyId, shopId: B.shopId }), "FORBIDDEN");

      const forged: TenantContext = {
        companyId: B.companyId,
        shopId: B.shopId,
        subject: A.subject,
        role: "owner",
        auth: { method: "approval_link", detail: "test" },
      };
      const res = await h.door.listExpiringStock(forged, {}, RUNTIME);
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("FORBIDDEN");

      const readB = await h.port.readStock(tenantB);
      expect(readB.items.length).toBeGreaterThan(0);
    });

    it("TENANT-03: returns and bills in one company never touch the other company's same-named stock", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const tenantB = await resolveCaller(h, B.phone);

      const proposed = await h.door.recordReturn(tenantA, { batch: "SHARED-BATCH", quantity: 5 }, RUNTIME);
      expect(proposed.ok).toBe(true);
      if (!proposed.ok || proposed.data.status !== "proposal_saved") return;
      const sub = await h.door.submitApprovalLink(proposed.data.link.token, { decision: "approve", returnQuantity: 5 }, RUNTIME);
      expect(sub.status).toBe("approved");
      if (sub.status === "error") return;
      const approvalA = await h.door.approvalTenant(A.companyId, proposed.data.proposalId);
      const confirmed = await h.door.confirmReturn(approvalA, { proposalId: proposed.data.proposalId }, RUNTIME);
      expect(confirmed.ok).toBe(true);

      const stockA = await h.port.readStock(tenantA);
      const stockB = await h.port.readStock(tenantB);
      expect(stockA.items.find((s) => s.batch === "SHARED-BATCH")?.quantity).toBe(7);
      expect(stockB.items.find((s) => s.batch === "SHARED-BATCH")?.quantity).toBe(12);
    });

    it("TENANT-04: the same bill key and the same idempotency key are independent per company", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const tenantB = await resolveCaller(h, B.phone);
      const draft = baseDraft([
        {
          lineNo: 1,
          medicine: "Widget (made-up)",
          batch: "SAME-KEY-1",
          expiry: "2027-01-12",
          expiryRaw: "2027-01-12",
          expiryDisplay: "12 Jan 2027",
          quantity: 1,
          unitPricePkr: "10.00",
          uncertain: false,
          uncertainFields: [],
          notes: [],
        },
      ]);
      const a = await saveDraftAndApprove(h, tenantA, { read: readOf(draft), lines: editableFromDraft(draft) });
      const aDone = await h.door.confirmBill(a.approvalTenant, { proposalId: a.proposalId }, RUNTIME);
      expect(aDone.ok).toBe(true);

      const b = await saveDraftAndApprove(h, tenantB, { read: readOf(draft), lines: editableFromDraft(draft) });
      expect(b.saved.status).toBe("draft_saved");
      const bDone = await h.door.confirmBill(b.approvalTenant, { proposalId: b.proposalId }, RUNTIME);
      expect(bDone.ok).toBe(true);
      if (!bDone.ok) return;
      expect(bDone.data.bill.revision).toBe(1);

      const key = "same-idempotency-key";
      const claimA = await h.port.claimIdempotency(A.companyId, { key, op: "confirm_bill", payloadHash: "hash-a", now: h.clock.now() });
      const claimB = await h.port.claimIdempotency(B.companyId, { key, op: "confirm_bill", payloadHash: "hash-b", now: h.clock.now() });
      expect(claimA.kind).toBe("claimed");
      expect(claimB.kind).toBe("claimed");

      const snapA = await h.port.snapshot(A.companyId);
      const snapB = await h.port.snapshot(B.companyId);
      expect(snapA.bills.length).toBe(1);
      expect(snapB.bills.length).toBe(1);
      expect(snapA.bills[0].companyId).toBe(A.companyId);
      expect(snapB.bills[0].companyId).toBe(B.companyId);
      expect(snapA.bills[0].billId).not.toBe(snapB.bills[0].billId);
    });

    it("TENANT-05: an approval from company A cannot be applied to company B", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const draft = baseDraft();
      const { approvalTenant, proposalId } = await saveDraftAndApprove(h, tenantA, {
        read: readOf(draft),
        lines: editableFromDraft(draft),
      });

      await expect(h.door.approvalTenant(B.companyId, proposalId)).rejects.toThrow();

      const tenantB = await resolveCaller(h, B.phone);
      const stolen: TenantContext = { ...approvalTenant, companyId: B.companyId, shopId: B.shopId, subject: B.subject };
      const res = await h.door.confirmBill(stolen, { proposalId }, RUNTIME);
      expect(res.ok).toBe(false);
      if (!res.ok) expect(res.error.code).toBe("PROPOSAL_NOT_FOUND");

      const snapB = await h.port.snapshot(B.companyId);
      expect(snapB.postings.length).toBe(0);
      expect(snapB.bills.length).toBe(0);
      const snapA = await h.port.snapshot(A.companyId);
      expect(snapA.postings.length).toBe(0);
      expect(tenantB.companyId).toBe(B.companyId);
    });

    it("TENANT-06: audit, decisions and case files are separate per company", async () => {
      const tenantA = await resolveCaller(h, A.phone);
      const tenantB = await resolveCaller(h, B.phone);
      const draft = baseDraft();
      const a = await saveDraftAndApprove(h, tenantA, { read: readOf(draft), lines: editableFromDraft(draft) });
      const aDone = await h.door.confirmBill(a.approvalTenant, { proposalId: a.proposalId }, RUNTIME);
      expect(aDone.ok).toBe(true);

      const listB = await h.door.listExpiringStock(tenantB, {}, RUNTIME);
      expect(listB.ok).toBe(true);

      const snapA = await h.port.snapshot(A.companyId);
      const snapB = await h.port.snapshot(B.companyId);
      expect(snapA.decisions.length).toBeGreaterThan(0);
      expect(snapA.decisions.every((d) => d.companyId === A.companyId)).toBe(true);
      const bListDecision = snapB.decisions.find((d) => d.op === "list_expiring_stock" && d.outcome === "ALLOW");
      expect(bListDecision).toBeDefined();
      expect(snapB.decisions.every((d) => d.companyId === B.companyId)).toBe(true);
      expect(snapB.cases.every((c) => c.companyId === B.companyId)).toBe(true);
      expect(snapB.bills.length).toBe(0);
      expect(snapA.audit.every((e) => e.companyId === A.companyId)).toBe(true);
      expect(snapB.audit.every((e) => e.companyId === B.companyId)).toBe(true);
      expect(await h.port.verifyAuditChain(A.companyId)).toEqual({ ok: true });
      expect(await h.port.verifyAuditChain(B.companyId)).toEqual({ ok: true });

      const auditA = await h.port.listAudit(A.companyId);
      const auditB = await h.port.listAudit(B.companyId);
      expect(auditA.some((e) => e.companyId === B.companyId)).toBe(false);
      expect(auditB.some((e) => e.companyId === A.companyId)).toBe(false);
    });
  });
}
