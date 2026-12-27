/**
 * The DSoR door for slice A. Every command runs the pipeline in order:
 * caller/tenant resolution, authority re-checked from stored records, recorded
 * decision before any answer (refusals included), idempotency claim, intent
 * before any side effect, and a port call for the ledger write. The door never
 * touches a database or vendor API directly; it only calls DsorPort.
 */
import type { DsorPort } from "./port.ts";
import type { AdmittedRules } from "../ksor/rules.ts";
import { mayApprove, mayDo, type Operation } from "../tenant/roles.ts";
import {
  buildApprovalUrl,
  type ApprovalSigner,
  type ApprovalTokenPayload,
} from "../approvals/link.ts";
import {
  addDays,
  expiryDoubt,
  formatDisplayDate,
  isValidIsoDate,
  isoDateOf,
  normalizeExpiry,
  type ParsedExpiry,
} from "../dates.ts";
import { isValidMoney, multiplyMoney, normalizeMoney, sumMoney } from "../money.ts";
import { sha256Hex, sha256HexOf } from "./canonical.ts";
import type {
  ApprovalLinkInfo,
  ApprovalLinkRecord,
  ApprovalPageView,
  BillDraft,
  BillRecord,
  CaseRecordType,
  ConfirmedBill,
  ConfirmedBillLine,
  ConfirmBillOutcome,
  ConfirmReturnOutcome,
  DoorError,
  DoorErrorCode,
  DoorResult,
  EditableLine,
  ExpireApprovalOutcome,
  IntentRecord,
  ListExpiringStockView,
  OpenApprovalResult,
  PhotoLineDraft,
  PostingRecord,
  PostingResult,
  ProposalMode,
  ProposalRecord,
  RecordedBillRead,
  RecordReturnOutcome,
  RetryClass,
  ReturnCandidatesView,
  ReturnDraft,
  ReturnExecutionResult,
  Role,
  SignedIn,
  SaveBillDraftOutcome,
  StockRecord,
  SubmitApprovalInput,
  SubmitApprovalResult,
  TenantContext,
} from "./types.ts";

export type DoorRuntime = { asOf: string };
/** A link works only for the person it names, signed in to that company. */
export type ApprovalRuntime = DoorRuntime & { signedIn: SignedIn };

export type DoorOptions = {
  port: DsorPort;
  rules: AdmittedRules;
  signer: ApprovalSigner;
  now: () => number;
  approvalTtlMs: number;
};

const UNCERTAIN_FIELDS_ORDER = ["medicine", "batch", "expiry", "quantity", "price"] as const;
const EDITABLE_BILL_FIELDS = ["medicine", "batch", "expiry", "quantity", "price"];
const DEFAULT_WITHIN_DAYS = 30;

type NeedOwnerInfo = { status: "needs_owner_info"; missing: string[]; message: string };

type Approver = { subject: string; role: Role };

type AuthOutcome =
  | { ok: true }
  | { ok: false; result: { ok: false; error: DoorError; decisionId?: string } };

type ValidatedLines =
  | { ok: true; lines: ConfirmedBillLine[] }
  | { ok: false; message: string };

function trimOrNull(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function billKeyOf(distributor: string, invoiceNumber: string): string {
  return `${distributor.trim().toLowerCase()}/${invoiceNumber.trim().toLowerCase()}`;
}

function joinLabels(labels: string[]): string {
  if (labels.length <= 1) return labels[0] ?? "";
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
}

function normalizeDraftPrice(value: string | null): string | null {
  if (value === null) return null;
  const text = value.trim();
  if (text === "" || !isValidMoney(text)) return value;
  return normalizeMoney(text);
}

function readLineNo(rawLine: unknown, index: number): number {
  const candidate = (rawLine as { lineNo?: unknown }).lineNo;
  if (typeof candidate === "number" && Number.isInteger(candidate) && candidate >= 1) return candidate;
  return index + 1;
}

/** today is the shop's date: a date that has passed, or is far ahead, is marked for checking. */
export function normalizeBillRead(read: RecordedBillRead, today: string): BillDraft {
  const billDateText = trimOrNull(read.billDate);
  const billDate =
    billDateText !== null && isValidIsoDate(billDateText) ? billDateText : null;

  const rawLines = Array.isArray(read.lines) ? read.lines : [];
  const lines: PhotoLineDraft[] = rawLines.map((raw, index) => {
    const lineNo = readLineNo(raw, index);
    const medicine = trimOrNull(raw.medicine);
    const batch = trimOrNull(raw.batch);
    const expiryRaw = trimOrNull(raw.expiryRaw);
    const expiryGiven = trimOrNull(raw.expiry);

    let parsed: ParsedExpiry;
    if (expiryGiven !== null && isValidIsoDate(expiryGiven)) {
      parsed = {
        expiry: expiryGiven,
        expiryDisplay: formatDisplayDate(expiryGiven),
        uncertainFromMonthYear: false,
        note: expiryDoubt(expiryGiven, expiryRaw, billDate, today),
      };
    } else {
      parsed = normalizeExpiry(expiryRaw ?? expiryGiven);
    }

    const expiry = parsed.expiry;
    const expiryDisplay = trimOrNull(raw.expiryDisplay) ?? parsed.expiryDisplay;
    const quantity =
      typeof raw.quantity === "number" && Number.isInteger(raw.quantity) && raw.quantity >= 1
        ? raw.quantity
        : null;
    const priceText = typeof raw.unitPricePkr === "string" ? raw.unitPricePkr.trim() : "";
    const unitPricePkr =
      priceText !== "" && isValidMoney(priceText) ? normalizeMoney(priceText) : null;

    const fieldSet = new Set<string>();
    for (const field of raw.uncertainFields ?? []) {
      if ((UNCERTAIN_FIELDS_ORDER as readonly string[]).includes(field)) fieldSet.add(field);
    }
    if (parsed.uncertainFromMonthYear || parsed.note !== null) fieldSet.add("expiry");
    const uncertainFields = UNCERTAIN_FIELDS_ORDER.filter((field) => fieldSet.has(field));

    const notes = [...(raw.notes ?? [])];
    if (parsed.note !== null && !notes.includes(parsed.note)) notes.push(parsed.note);

    const uncertain = raw.uncertain === true || uncertainFields.length > 0;

    return {
      lineNo,
      medicine,
      batch,
      expiry,
      expiryRaw: expiryRaw ?? expiryGiven,
      expiryDisplay,
      quantity,
      unitPricePkr,
      uncertain,
      uncertainFields,
      notes,
    };
  });

  return {
    distributor: trimOrNull(read.distributor),
    invoiceNumber: trimOrNull(read.invoiceNumber),
    billDate,
    lines,
  };
}

function isCompleteLine(line: PhotoLineDraft): boolean {
  return (
    line.medicine !== null &&
    line.batch !== null &&
    line.expiry !== null &&
    line.quantity !== null &&
    line.unitPricePkr !== null
  );
}

function validateEditableLines(
  input: readonly EditableLine[],
  allowedLineNos: Set<number> | null,
): ValidatedLines {
  if (!Array.isArray(input) || input.length === 0) {
    return { ok: false, message: "At least one complete bill line is needed." };
  }
  const seen = new Set<number>();
  const out: ConfirmedBillLine[] = [];
  for (let i = 0; i < input.length; i += 1) {
    const raw = input[i] as Partial<EditableLine>;
    const lineNo = raw.lineNo === undefined ? i + 1 : raw.lineNo;
    if (typeof lineNo !== "number" || !Number.isInteger(lineNo) || lineNo < 1) {
      return { ok: false, message: `Line ${i + 1} has an invalid line number.` };
    }
    if (allowedLineNos !== null && !allowedLineNos.has(lineNo)) {
      return { ok: false, message: `Line ${lineNo} is not on this bill photo.` };
    }
    if (seen.has(lineNo)) {
      return { ok: false, message: `Line ${lineNo} appears more than once.` };
    }
    seen.add(lineNo);

    const medicine = typeof raw.medicine === "string" ? raw.medicine.trim() : "";
    if (medicine === "") {
      return { ok: false, message: `Line ${lineNo} needs a medicine name.` };
    }
    const batch = typeof raw.batch === "string" ? raw.batch.trim() : "";
    if (batch === "") {
      return { ok: false, message: `Line ${lineNo} needs a batch number.` };
    }
    const expiry = typeof raw.expiry === "string" ? raw.expiry.trim() : "";
    if (!isValidIsoDate(expiry)) {
      return { ok: false, message: `Line ${lineNo} needs an expiry date as a real date YYYY-MM-DD.` };
    }
    const quantity = raw.quantity;
    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) {
      return { ok: false, message: `Line ${lineNo} needs a whole quantity of at least 1.` };
    }
    const priceText = typeof raw.unitPricePkr === "string" ? raw.unitPricePkr.trim() : "";
    if (!isValidMoney(priceText)) {
      return { ok: false, message: `Line ${lineNo} needs a price with at most two decimal places.` };
    }
    out.push({
      lineNo,
      medicine,
      batch,
      expiry,
      quantity,
      unitPricePkr: normalizeMoney(priceText),
    });
  }
  return { ok: true, lines: out };
}

function sameConfirmedLines(a: ConfirmedBillLine[], b: ConfirmedBillLine[]): boolean {
  if (a.length !== b.length) return false;
  const sortLines = (lines: ConfirmedBillLine[]) =>
    [...lines].sort((x, y) => x.lineNo - y.lineNo);
  const sa = sortLines(a);
  const sb = sortLines(b);
  for (let i = 0; i < sa.length; i += 1) {
    const x = sa[i];
    const y = sb[i];
    if (x.lineNo !== y.lineNo) return false;
    if (x.medicine.trim() !== y.medicine.trim()) return false;
    if (x.batch.trim() !== y.batch.trim()) return false;
    if (x.expiry !== y.expiry) return false;
    if (x.quantity !== y.quantity) return false;
    if (normalizeMoney(x.unitPricePkr) !== normalizeMoney(y.unitPricePkr)) return false;
  }
  return true;
}

function billMatchesDraft(bill: BillRecord, draft: BillDraft): boolean {
  if (bill.lines.length !== draft.lines.length) return false;
  const billLines = [...bill.lines].sort((x, y) => x.lineNo - y.lineNo);
  const draftLines = [...draft.lines].sort((x, y) => x.lineNo - y.lineNo);
  for (let i = 0; i < billLines.length; i += 1) {
    const b = billLines[i];
    const d = draftLines[i];
    if (b.lineNo !== d.lineNo) return false;
    if ((d.medicine ?? "").trim() !== b.medicine.trim()) return false;
    if ((d.batch ?? "").trim() !== b.batch.trim()) return false;
    if ((d.expiry ?? null) !== b.expiry) return false;
    if ((d.quantity ?? null) !== b.quantity) return false;
    if (normalizeDraftPrice(d.unitPricePkr) !== b.unitPricePkr) return false;
  }
  return true;
}

function computeCorrections(
  draftLines: PhotoLineDraft[],
  confirmed: ConfirmedBillLine[],
): Array<{ lineNo: number; field: string; from: unknown; to: unknown }> {
  const byNo = new Map<number, PhotoLineDraft>();
  for (const line of draftLines) byNo.set(line.lineNo, line);
  const out: Array<{ lineNo: number; field: string; from: unknown; to: unknown }> = [];
  const ordered = [...confirmed].sort((a, b) => a.lineNo - b.lineNo);
  for (const line of ordered) {
    const d = byNo.get(line.lineNo);
    if (d === undefined) continue;
    if ((d.medicine ?? "").trim() !== line.medicine) {
      out.push({ lineNo: line.lineNo, field: "medicine", from: d.medicine, to: line.medicine });
    }
    if ((d.batch ?? "").trim() !== line.batch) {
      out.push({ lineNo: line.lineNo, field: "batch", from: d.batch, to: line.batch });
    }
    if ((d.expiry ?? null) !== line.expiry) {
      out.push({ lineNo: line.lineNo, field: "expiry", from: d.expiry, to: line.expiry });
    }
    if ((d.quantity ?? null) !== line.quantity) {
      out.push({ lineNo: line.lineNo, field: "quantity", from: d.quantity, to: line.quantity });
    }
    if (normalizeDraftPrice(d.unitPricePkr) !== line.unitPricePkr) {
      out.push({ lineNo: line.lineNo, field: "price", from: d.unitPricePkr, to: line.unitPricePkr });
    }
  }
  return out;
}

function compareStockRows(a: StockRecord, b: StockRecord): number {
  if (a.expiry !== b.expiry) return a.expiry < b.expiry ? -1 : 1;
  const byMedicine = a.medicine.localeCompare(b.medicine);
  if (byMedicine !== 0) return byMedicine;
  return a.batch.localeCompare(b.batch);
}

function editableFromDraftLines(lines: PhotoLineDraft[]): EditableLine[] {
  return lines.map((line, index) => ({
    lineNo: line.lineNo ?? index + 1,
    medicine: line.medicine ?? "",
    batch: line.batch ?? "",
    expiry: line.expiry ?? "",
    quantity: line.quantity ?? 0,
    unitPricePkr: line.unitPricePkr ?? "0.00",
  }));
}

function recordedBillView(bill: BillRecord): ConfirmedBill & { revision: number; recordedOn: string } {
  return {
    distributor: bill.distributor,
    invoiceNumber: bill.invoiceNumber,
    billDate: bill.billDate,
    lines: structuredClone(bill.lines),
    revision: bill.revision,
    recordedOn: bill.recordedOn,
  };
}

function linesShownFromDraft(draft: BillDraft): PhotoLineDraft[] {
  return structuredClone(draft.lines);
}

type ReturnRefusal = Extract<RecordReturnOutcome, { status: "refused" }>["reason"];
type ReturnCheck = { ok: true; row: StockRecord } | { ok: false; reason: ReturnRefusal; message: string; extra: Record<string, unknown> };

export class Door {
  readonly #port: DsorPort;
  readonly #rules: AdmittedRules;
  readonly #signer: ApprovalSigner;
  readonly #now: () => number;
  readonly #approvalTtlMs: number;

  constructor(options: DoorOptions) {
    this.#port = options.port;
    this.#rules = options.rules;
    this.#signer = options.signer;
    this.#now = options.now;
    this.#approvalTtlMs = options.approvalTtlMs;
  }

  // ---------- identity and authority ----------

  async resolveCaller(
    phoneNumber: string,
  ): Promise<{ ok: true; tenant: TenantContext } | { ok: false; error: DoorError }> {
    const linked = await this.#port.resolveLinkedNumber(phoneNumber);
    if (linked === undefined) {
      return {
        ok: false,
        error: {
          code: "UNAUTHENTICATED",
          message: "This number is not linked to a shop. Nothing was recorded.",
          retry: "none",
        },
      };
    }
    const company = await this.#port.getCompany(linked.companyId);
    const membership = await this.#port.getMembership(linked.companyId, linked.subject);
    if (
      company === undefined ||
      company.status !== "active" ||
      membership === undefined ||
      membership.status !== "active" ||
      !membership.shopIds.includes(linked.shopId) ||
      !company.shops.some((shop) => shop.shopId === linked.shopId)
    ) {
      return {
        ok: false,
        error: {
          code: "FORBIDDEN",
          message: "This number is not allowed to act for this shop. Nothing was recorded.",
          retry: "none",
        },
      };
    }
    return {
      ok: true,
      tenant: {
        companyId: linked.companyId,
        shopId: linked.shopId,
        subject: linked.subject,
        role: membership.role,
        auth: { method: "linked_number", detail: `linked number for ${linked.subject}` },
      },
    };
  }

  async approvalTenant(companyId: string, proposalId: string): Promise<TenantContext> {
    const proposal = await this.#port.getProposal(companyId, proposalId);
    if (proposal === undefined) {
      throw new Error(`Proposal ${proposalId} was not found for company ${companyId}`);
    }
    const approver = proposal.approver ?? proposal.subject;
    const membership = await this.#port.getMembership(companyId, approver);
    return {
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      subject: approver,
      // Someone who is no longer a member gets the least role, and is refused by the next check.
      role: membership?.role ?? "viewer",
      auth: { method: "approval_link", detail: `approval link for ${approver}` },
    };
  }

  async logRefusal(phoneNumber: string, reason: string, detail?: string): Promise<void> {
    const subjectRef = await sha256Hex(phoneNumber);
    const entry: { at: number; reason: string; subjectRef: string; detail?: string } = {
      at: this.#now(),
      reason,
      subjectRef,
    };
    if (detail !== undefined) entry.detail = detail;
    await this.#port.appendRefusal(entry);
  }

  async #authorize(
    tenant: TenantContext,
    op: Operation,
  ): Promise<AuthOutcome> {
    const now = this.#now();
    const deny = async (
      code: DoorErrorCode,
      reason: string,
      message: string,
    ): Promise<AuthOutcome> => {
      const result: { ok: false; error: DoorError; decisionId?: string } = {
        ok: false,
        error: { code, message, retry: "none" },
      };
      try {
        const decision = await this.#port.appendDecision({
          companyId: tenant.companyId,
          shopId: tenant.shopId,
          subject: tenant.subject,
          role: tenant.role,
          op,
          outcome: "DENY",
          reasonCode: code,
          reason,
          ruleCitations: [],
          proposalId: null,
          idempotencyKey: null,
          inputHash: null,
          at: now,
        });
        result.decisionId = decision.decisionId;
      } catch {
        // An unknown tenant cannot be written to; the refusal still stands.
      }
      return { ok: false, result };
    };

    const company = await this.#port.getCompany(tenant.companyId);
    if (company === undefined) {
      return deny("TENANT_NOT_RESOLVED", "Company was not found", "This company could not be resolved.");
    }
    const membership = await this.#port.getMembership(tenant.companyId, tenant.subject);
    if (membership === undefined || membership.status !== "active") {
      return deny(
        "FORBIDDEN",
        "No active membership for this subject",
        "You are not allowed to act for this shop.",
      );
    }
    if (membership.role !== tenant.role) {
      return deny(
        "FORBIDDEN",
        "Role does not match the stored membership",
        "You are not allowed to act with this role.",
      );
    }
    if (
      !membership.shopIds.includes(tenant.shopId) ||
      !company.shops.some((shop) => shop.shopId === tenant.shopId)
    ) {
      return deny("FORBIDDEN", "Shop is not assigned to this membership", "You are not allowed to act for this shop.");
    }
    if (!mayDo(tenant.role, op)) {
      return deny(
        "FORBIDDEN",
        `Role ${tenant.role} lacks authority for ${op}`,
        "Your role cannot do this. Ask the owner.",
      );
    }
    if (company.status !== "active") {
      return deny(
        "TENANT_SUSPENDED",
        `Company status is ${company.status}`,
        "This company is not active. Nothing was recorded.",
      );
    }
    return { ok: true };
  }

  /** Whether this person may do this now, checked in the database and recorded if refused. */
  async may(tenant: TenantContext, op: Operation): Promise<boolean> {
    return (await this.#authorize(tenant, op)).ok;
  }

  /** The owner approves their own; everyone else's goes to the shop's owner. */
  async #defaultApprover(tenant: TenantContext): Promise<Approver> {
    if (tenant.role === "owner") return { subject: tenant.subject, role: "owner" };
    const owner = (await this.#port.listMemberships(tenant.companyId)).find(
      (m) => m.role === "owner" && m.status === "active" && m.shopIds.includes(tenant.shopId),
    );
    if (owner === undefined) throw new Error("this shop has no active owner to approve");
    return { subject: owner.subject, role: "owner" };
  }

  async #deny(
    tenant: TenantContext,
    op: string,
    code: DoorErrorCode,
    reason: string,
    message: string,
    options: { proposalId?: string | null; retry?: RetryClass } = {},
  ): Promise<{ ok: false; error: DoorError; decisionId?: string }> {
    const now = this.#now();
    const result: { ok: false; error: DoorError; decisionId?: string } = {
      ok: false,
      error: { code, message, retry: options.retry ?? "none" },
    };
    try {
      const decision = await this.#port.appendDecision({
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        subject: tenant.subject,
        role: tenant.role,
        op,
        outcome: "DENY",
        reasonCode: code,
        reason,
        ruleCitations: [],
        proposalId: options.proposalId ?? null,
        idempotencyKey: null,
        inputHash: null,
        at: now,
      });
      result.decisionId = decision.decisionId;
    } catch {
      // Keep the refusal even if the decision cannot be stored.
    }
    return result;
  }

  #ruleCitations(): [] | [NonNullable<ReturnType<AdmittedRules["rule1"]>>] {
    const rule1 = this.#rules.rule1();
    return rule1 === null ? [] : [rule1];
  }

  async #rule1Gate(
    tenant: TenantContext,
    op: string,
    proposalId: string | null,
  ): Promise<{ ok: true } | { ok: false; result: { ok: false; error: DoorError; decisionId?: string } }> {
    const rule1 = this.#rules.rule1();
    if (rule1 !== null) return { ok: true };
    const denied = await this.#deny(
      tenant,
      op,
      "RULE_NOT_ADMITTED",
      "KSoR Rule 1 is not admitted",
      "KSoR Rule 1 (expired medicines are not for sale) is not admitted, so this action is refused.",
      { proposalId },
    );
    return { ok: false, result: denied };
  }

  // ---------- lists ----------

  async #buildList(
    tenant: TenantContext,
    asOf: string,
    withinDays: number,
    now: number,
  ): Promise<ListExpiringStockView> {
    const stock = await this.#port.readStock(tenant);
    const throughDate = addDays(asOf, withinDays);

    const items = stock.items
      .filter(
        (row) =>
          row.quantity > 0 &&
          row.classification === "saleable" &&
          row.expiry >= asOf &&
          row.expiry <= throughDate,
      )
      .sort(compareStockRows)
      .map((row) => ({
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: row.quantity,
        unitPricePkr: row.unitPricePkr,
        lineValuePkr: multiplyMoney(row.unitPricePkr, row.quantity),
      }));

    const notForSale = stock.items
      .filter(
        (row) =>
          row.quantity > 0 &&
          (row.classification === "expired_not_for_sale" || row.expiry < asOf),
      )
      .sort(compareStockRows)
      .map((row) => ({
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: row.quantity,
        unitPricePkr: row.unitPricePkr,
        lineValuePkr: multiplyMoney(row.unitPricePkr, row.quantity),
      }));

    const totalValuePkr = sumMoney(items.map((item) => item.lineValuePkr));
    const totalNotForSalePkr = sumMoney(notForSale.map((item) => item.lineValuePkr));

    const evidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId: null,
      kind: "stock_list",
      ref: `stock-list:${asOf}:${withinDays}`,
      contentHash: await sha256HexOf({ asOf, throughDate, withinDays, items, notForSale }),
      summary: {
        asOf,
        throughDate,
        withinDays,
        totalValuePkr,
        totalNotForSalePkr,
        itemCount: items.length,
        notForSaleCount: notForSale.length,
      },
      createdAt: now,
    });

    return {
      asOf,
      throughDate,
      withinDays,
      currency: "PKR",
      items,
      totalValuePkr,
      notForSale,
      totalNotForSalePkr,
      generatedAt: now,
      evidenceId: evidence.evidenceId,
    };
  }

  async listExpiringStock(
    tenant: TenantContext,
    input: { withinDays?: number },
    runtime: DoorRuntime,
  ): Promise<DoorResult<ListExpiringStockView>> {
    const auth = await this.#authorize(tenant, "list_expiring_stock");
    if (!auth.ok) return auth.result;

    if (!isValidIsoDate(runtime.asOf)) {
      return this.#deny(
        tenant,
        "list_expiring_stock",
        "VALIDATION_ERROR",
        "Invalid runtime as-of date",
        `The as-of date must be YYYY-MM-DD, got: ${runtime.asOf}`,
      );
    }
    const withinDays = input.withinDays ?? DEFAULT_WITHIN_DAYS;
    if (typeof withinDays !== "number" || !Number.isInteger(withinDays) || withinDays < 1 || withinDays > 90) {
      return this.#deny(
        tenant,
        "list_expiring_stock",
        "VALIDATION_ERROR",
        "Invalid withinDays window",
        "The window must be a whole number of days from 1 to 90.",
      );
    }

    const gate = await this.#rule1Gate(tenant, "list_expiring_stock", null);
    if (!gate.ok) return gate.result;

    const now = this.#now();
    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "list_expiring_stock",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: this.#ruleCitations(),
      proposalId: null,
      idempotencyKey: null,
      inputHash: await sha256HexOf({ asOf: runtime.asOf, withinDays }),
      at: now,
    });

    const view = await this.#buildList(tenant, runtime.asOf, withinDays, now);
    return { ok: true, data: view, decisionId: decision.decisionId };
  }

  /** Fresh stock for a return draft: expired, or expiring in the window. Reads only. */
  async listReturnCandidates(tenant: TenantContext, runtime: DoorRuntime): Promise<DoorResult<ReturnCandidatesView>> {
    const op = "list_return_candidates";
    const auth = await this.#authorize(tenant, op);
    if (!auth.ok) return auth.result;
    if (!isValidIsoDate(runtime.asOf)) {
      return this.#deny(tenant, op, "VALIDATION_ERROR", "Invalid runtime as-of date", "The as-of date must be YYYY-MM-DD.");
    }
    const gate = await this.#rule1Gate(tenant, op, null);
    if (!gate.ok) return gate.result;

    const now = this.#now();
    const ruleCitations = this.#ruleCitations();
    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op,
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations,
      proposalId: null,
      idempotencyKey: null,
      inputHash: await sha256HexOf({ asOf: runtime.asOf, withinDays: DEFAULT_WITHIN_DAYS }),
      at: now,
    });

    const throughDate = addDays(runtime.asOf, DEFAULT_WITHIN_DAYS);
    const stock = await this.#port.readStock(tenant);
    const distributors = new Map<string, string | null>();
    const items: ReturnCandidatesView["items"] = [];
    for (const row of [...stock.items].sort(compareStockRows)) {
      const expired = row.classification === "expired_not_for_sale" || row.expiry < runtime.asOf;
      if (row.quantity <= 0 || (!expired && row.expiry > throughDate)) continue;
      const billKey = row.sourceBillKey;
      if (billKey !== null && !distributors.has(billKey)) {
        distributors.set(billKey, (await this.#port.readBillByKey(tenant, billKey))?.distributor ?? null);
      }
      items.push({
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: row.quantity,
        unitPricePkr: row.unitPricePkr,
        distributor: billKey === null ? null : (distributors.get(billKey) ?? null),
        condition: expired ? "expired" : "expiring",
      });
    }
    const evidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId: null,
      kind: "stock_list",
      ref: `return-candidates:${runtime.asOf}`,
      contentHash: await sha256HexOf({ asOf: runtime.asOf, throughDate, items }),
      summary: { asOf: runtime.asOf, throughDate, itemCount: items.length },
      createdAt: now,
    });
    return {
      ok: true,
      data: { asOf: runtime.asOf, throughDate, items, evidenceId: evidence.evidenceId, ruleCitations },
      decisionId: decision.decisionId,
    };
  }

  /** Whether this person may see and decide return drafts for this shop, checked in the database now. */
  async mayReviewReturns(tenant: TenantContext): Promise<boolean> {
    return (await this.#authorize(tenant, "review_return_draft")).ok;
  }

  // ---------- bill drafts and duplicate detection ----------

  async saveBillDraft(
    tenant: TenantContext,
    input: { photoRef: string; photoContentHash: string; read: RecordedBillRead },
    runtime: DoorRuntime,
  ): Promise<DoorResult<SaveBillDraftOutcome>> {
    const auth = await this.#authorize(tenant, "save_bill_draft");
    if (!auth.ok) return auth.result;

    const now = this.#now();
    const asOf = runtime.asOf;
    const draft = normalizeBillRead(input.read, asOf);

    if (input.read.is_bill !== true) {
      const decision = await this.#port.appendDecision({
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        subject: tenant.subject,
        role: tenant.role,
        op: "save_bill_draft",
        outcome: "ALLOW",
        reasonCode: null,
        reason: null,
        ruleCitations: [],
        proposalId: null,
        idempotencyKey: null,
        inputHash: await sha256HexOf(draft),
        at: now,
      });
      const data: SaveBillDraftOutcome = {
        status: "no_readable_lines",
        message: "This photo does not look like a distributor bill, so nothing was recorded.",
      };
      return { ok: true, data, decisionId: decision.decisionId };
    }

    const billedTo = input.read.billedTo ?? null;
    if (billedTo !== null && !(await this.#isThisShop(tenant, billedTo))) {
      const denied = await this.#deny(
        tenant, "save_bill_draft", "FORBIDDEN", "The bill is made out to another shop", "This bill is for another shop.",
      );
      const data: SaveBillDraftOutcome = {
        status: "other_shop",
        message: `This bill is made out to "${billedTo}", not to your shop, so nothing was recorded.`,
      };
      return { ok: true, data, decisionId: denied.decisionId ?? "" };
    }

    if (!draft.lines.some((line) => isCompleteLine(line))) {
      const decision = await this.#port.appendDecision({
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        subject: tenant.subject,
        role: tenant.role,
        op: "save_bill_draft",
        outcome: "ALLOW",
        reasonCode: null,
        reason: null,
        ruleCitations: [],
        proposalId: null,
        idempotencyKey: null,
        inputHash: await sha256HexOf(draft),
        at: now,
      });
      const data: SaveBillDraftOutcome = {
        status: "no_readable_lines",
        message: "I could not read any line on this bill photo clearly, so nothing was recorded.",
      };
      return { ok: true, data, decisionId: decision.decisionId };
    }

    const missing: string[] = [];
    if (draft.distributor === null) missing.push("distributor name");
    if (draft.invoiceNumber === null) missing.push("invoice number");
    if (draft.billDate === null) missing.push("bill date");
    if (missing.length > 0) {
      const decision = await this.#port.appendDecision({
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        subject: tenant.subject,
        role: tenant.role,
        op: "save_bill_draft",
        outcome: "ALLOW",
        reasonCode: null,
        reason: null,
        ruleCitations: [],
        proposalId: null,
        idempotencyKey: null,
        inputHash: await sha256HexOf(draft),
        at: now,
      });
      const data: NeedOwnerInfo = {
        status: "needs_owner_info",
        missing,
        message:
          `This bill photo is missing the ${joinLabels(missing)}. ` +
          "Please check the paper bill and send a clearer photo. Nothing was recorded.",
      };
      return { ok: true, data, decisionId: decision.decisionId };
    }

    const distributor = draft.distributor as string;
    const invoiceNumber = draft.invoiceNumber as string;
    const billKey = billKeyOf(distributor, invoiceNumber);

    const existing = await this.#port.readBillByKey(tenant, billKey);
    if (existing !== undefined) {
      const recordedBill = recordedBillView(existing);
      const matches = billMatchesDraft(existing, draft);
      if (matches) {
        const decision = await this.#port.appendDecision({
          companyId: tenant.companyId,
          shopId: tenant.shopId,
          subject: tenant.subject,
          role: tenant.role,
          op: "save_bill_draft",
          outcome: "ALLOW",
          reasonCode: null,
          reason: null,
          ruleCitations: [],
          proposalId: null,
          idempotencyKey: null,
          inputHash: await sha256HexOf(draft),
          at: now,
        });
        const data: SaveBillDraftOutcome = {
          status: "duplicate",
          differs: false,
          recordedOn: existing.recordedOn,
          recordedBill,
          correctionLink: null,
          message: `This bill was already recorded on ${existing.recordedOn}. Nothing was changed.`,
        };
        return { ok: true, data, decisionId: decision.decisionId };
      }

      const decision = await this.#port.appendDecision({
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        subject: tenant.subject,
        role: tenant.role,
        op: "save_bill_draft",
        outcome: "ALLOW",
        reasonCode: null,
        reason: null,
        ruleCitations: [],
        proposalId: null,
        idempotencyKey: null,
        inputHash: await sha256HexOf(draft),
        at: now,
      });
      const created = await this.#createBillProposal({
        tenant,
        mode: "bill_correction",
        draft,
        billKey,
        photoRef: input.photoRef,
        photoContentHash: input.photoContentHash,
        decisionId: decision.decisionId,
        supersedes: existing,
        now,
        asOf,
      });
      const data: SaveBillDraftOutcome = {
        status: "duplicate",
        differs: true,
        recordedOn: existing.recordedOn,
        recordedBill,
        correctionLink: created.link,
        message:
          `This bill was already recorded on ${existing.recordedOn} with different values. ` +
          "I sent a correction link to the owner; nothing was changed until it is approved.",
      };
      return { ok: true, data, decisionId: decision.decisionId };
    }

    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "save_bill_draft",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: [],
      proposalId: null,
      idempotencyKey: null,
      inputHash: await sha256HexOf(draft),
      at: now,
    });
    const created = await this.#createBillProposal({
      tenant,
      mode: "bill",
      draft,
      billKey,
      photoRef: input.photoRef,
      photoContentHash: input.photoContentHash,
      decisionId: decision.decisionId,
      supersedes: null,
      now,
      asOf,
    });
    const data: SaveBillDraftOutcome = {
      status: "draft_saved",
      proposalId: created.proposal.proposalId,
      mode: "bill",
      link: created.link,
      uncertainCount: created.uncertainCount,
      recordedLines: null,
    };
    return { ok: true, data, decisionId: decision.decisionId };
  }

  /** Spelling on bills varies, so one name may contain the other. */
  async #isThisShop(tenant: TenantContext, billedTo: string): Promise<boolean> {
    const plain = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
    const asked = plain(billedTo);
    if (asked === "") return true;
    const company = await this.#port.getCompany(tenant.companyId);
    const shop = company?.shops.find((s) => s.shopId === tenant.shopId);
    return [company?.name, shop?.name].some((name) => {
      const own = plain(name ?? "");
      return own !== "" && (own === asked || (asked.length >= 5 && own.includes(asked)) || (own.length >= 5 && asked.includes(own)));
    });
  }

  async #createBillProposal(args: {
    tenant: TenantContext;
    mode: "bill" | "bill_correction";
    draft: BillDraft;
    billKey: string;
    photoRef: string;
    photoContentHash: string;
    decisionId: string;
    supersedes: BillRecord | null;
    now: number;
    asOf: string;
  }): Promise<{ proposal: ProposalRecord; link: ApprovalLinkInfo; uncertainCount: number }> {
    const { tenant, draft, now } = args;
    const proposalId = `prop-${crypto.randomUUID()}`;
    const expiresAt = now + this.#approvalTtlMs;
    const signalKey = `${proposalId}:v1`;

    const photoEvidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId,
      kind: "bill_photo",
      ref: args.photoRef,
      contentHash: args.photoContentHash,
      summary: { proposalId, photoRef: args.photoRef },
      createdAt: now,
    });
    const aiReadEvidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId,
      kind: "ai_original_read",
      ref: `ai-read:${proposalId}`,
      contentHash: await sha256HexOf(draft),
      summary: { proposalId, read: draft },
      createdAt: now,
    });

    const appendCase = (
      type: CaseRecordType,
      origin: "observed" | "confirmed" | "reported" | "inferred",
      data: unknown,
      evidenceId: string | null,
    ) =>
      this.#port.appendCaseRecord({
        caseId: proposalId,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type,
        origin,
        data,
        status: "active",
        supersedesId: null,
        occurredAt: args.asOf,
        ksorVersions: [],
        dsorIntentId: null,
        dsorDecisionId: args.decisionId,
        evidenceId,
      });

    await appendCase(
      "bill_photo_observed",
      "observed",
      { proposalId, photoRef: args.photoRef, photoEvidenceId: photoEvidence.evidenceId },
      photoEvidence.evidenceId,
    );
    const aiReadCase = await appendCase(
      "ai_read_inferred",
      "inferred",
      { proposalId, read: draft },
      aiReadEvidence.evidenceId,
    );
    await appendCase(
      "proposal_created",
      "observed",
      {
        proposalId,
        mode: args.mode,
        billKey: args.billKey,
        supersedesBillRevision: args.supersedes === null ? null : args.supersedes.revision,
      },
      null,
    );

    const proposal: ProposalRecord = {
      proposalId,
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      mode: args.mode,
      status: "pending_approval",
      createdAt: now,
      updatedAt: now,
      expiresAt,
      billKey: args.billKey,
      draft,
      originalPhotoRead: draft,
      aiReadCaseRecordId: aiReadCase.recordId,
      aiReadEvidenceId: aiReadEvidence.evidenceId,
      photoEvidenceId: photoEvidence.evidenceId,
      photoRef: args.photoRef,
      approvalVersion: 1,
      taskId: null,
      signalKey,
      linkId: null,
      supersedesBillRevision: args.supersedes === null ? null : args.supersedes.revision,
    };

    const link = await this.#issueApprovalLink(proposal, await this.#defaultApprover(tenant), 1, now);
    proposal.linkId = link.linkId;
    await this.#port.saveProposal(proposal);

    const uncertainCount = draft.lines.filter((line) => line.uncertain).length;
    return { proposal, link, uncertainCount };
  }

  // ---------- approval links ----------

  async #issueApprovalLink(
    proposal: ProposalRecord,
    approver: Approver,
    version: number,
    now: number,
  ): Promise<ApprovalLinkInfo> {
    const { subject, role } = approver;
    proposal.approver = subject;
    const linkId = `link-${crypto.randomUUID()}`;
    const expiresAt = now + this.#approvalTtlMs;
    const signalKey = `${proposal.proposalId}:v${version}`;
    const payload: ApprovalTokenPayload = {
      v: 1,
      lid: linkId,
      pid: proposal.proposalId,
      cid: proposal.companyId,
      sid: proposal.shopId,
      sub: subject,
      role,
      mode: proposal.mode,
      ver: version,
      exp: expiresAt,
    };
    const token = await this.#signer.sign(payload);
    const tokenHash = await this.#signer.hashToken(token);
    const record: ApprovalLinkRecord = {
      linkId,
      proposalId: proposal.proposalId,
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      subject,
      role,
      mode: proposal.mode,
      version,
      tokenHash,
      createdAt: now,
      expiresAt,
      status: "active",
    };
    await this.#port.saveApprovalLink(record);
    return {
      proposalId: proposal.proposalId,
      approver: subject,
      mode: proposal.mode,
      version,
      linkId,
      url: buildApprovalUrl(this.#signer.baseUrl, token),
      token,
      expiresAt,
      signalKey,
    };
  }

  async #approvalAuthority(
    link: ApprovalLinkRecord,
    signedIn: SignedIn,
  ): Promise<{ ok: true; role: Role } | { ok: false }> {
    if (signedIn.companyId !== link.companyId || signedIn.subject !== link.subject) return { ok: false };
    const company = await this.#port.getCompany(link.companyId);
    if (company === undefined || company.status !== "active") return { ok: false };
    if (!company.shops.some((shop) => shop.shopId === link.shopId)) return { ok: false };
    const membership = await this.#port.getMembership(link.companyId, link.subject);
    if (
      membership === undefined ||
      membership.status !== "active" ||
      membership.role !== link.role ||
      !membership.shopIds.includes(link.shopId)
    ) {
      return { ok: false };
    }
    return { ok: true, role: membership.role };
  }

  async openApprovalLink(token: string, runtime: ApprovalRuntime): Promise<OpenApprovalResult> {
    const now = this.#now();
    const verified = await this.#signer.verify(token, now);
    if (!verified.ok) {
      if (verified.reason === "expired") {
        return { status: "expired", message: "This approval link has expired. Ask for a new link." };
      }
      return { status: "invalid", message: "This approval link is not valid." };
    }
    const payload = verified.payload;
    const tokenHash = await this.#signer.hashToken(token);
    const link = await this.#port.getApprovalLinkByHash(tokenHash);
    if (
      link === undefined ||
      link.linkId !== payload.lid ||
      link.proposalId !== payload.pid ||
      link.companyId !== payload.cid ||
      link.shopId !== payload.sid
    ) {
      return { status: "invalid", message: "This approval link is not valid." };
    }

    const authority = await this.#approvalAuthority(link, runtime.signedIn);
    if (!authority.ok) {
      return {
        status: "forbidden",
        message: "You are not allowed to open this approval link.",
      };
    }

    if (link.status === "used") {
      return { status: "already_used", message: "This approval link was already used." };
    }
    if (link.status === "revoked") {
      return { status: "revoked", message: "This approval link was replaced by a newer link." };
    }
    if (link.status === "expired" || now >= link.expiresAt) {
      return { status: "expired", message: "This approval link has expired. Ask for a new link." };
    }

    const proposal = await this.#port.getProposal(link.companyId, link.proposalId);
    if (proposal === undefined) {
      return { status: "invalid", message: "This approval link is not valid." };
    }
    if (!mayApprove({ role: authority.role, subject: link.subject }, proposal.subject)) {
      return { status: "forbidden", message: "You are not allowed to open this approval link." };
    }
    if (proposal.status !== "pending_approval") {
      if (proposal.status === "expired") {
        return { status: "expired", message: "This approval link has expired. Ask for a new link." };
      }
      return { status: "already_used", message: "This approval link was already used." };
    }

    const view = await this.#buildApprovalPageView(proposal, link, authority.role, runtime);
    return { status: "open", view };
  }

  async #buildApprovalPageView(
    proposal: ProposalRecord,
    link: ApprovalLinkRecord,
    role: Role,
    _runtime: DoorRuntime,
  ): Promise<ApprovalPageView> {
    if (proposal.mode === "return") {
      const draft = proposal.draft as ReturnDraft;
      return {
        proposalId: proposal.proposalId,
        mode: proposal.mode,
        status: proposal.status,
        shopId: proposal.shopId,
        subject: proposal.subject,
        expiresAt: link.expiresAt,
        bill: null,
        returnLine: { ...draft },
        editableFields: ["quantity"],
        instructions:
          "Check the batch and quantity to return, change the quantity if needed, then approve or reject.",
      };
    }

    const draft = proposal.draft as BillDraft;
    let recordedLines: ConfirmedBillLine[] | null = null;
    let recordedOn: string | null = null;
    if (proposal.mode === "bill_correction" && proposal.billKey !== null) {
      const tenant: TenantContext = {
        companyId: link.companyId,
        shopId: link.shopId,
        subject: link.subject,
        role,
        auth: { method: "approval_link", detail: `approval link for ${link.subject}` },
      };
      const recorded = await this.#port.readBillByKey(tenant, proposal.billKey);
      if (recorded !== undefined) {
        recordedLines = structuredClone(recorded.lines);
        recordedOn = recorded.recordedOn;
      }
    }

    return {
      proposalId: proposal.proposalId,
      mode: proposal.mode,
      status: proposal.status,
      shopId: proposal.shopId,
      subject: proposal.subject,
      expiresAt: link.expiresAt,
      bill: {
        distributor: draft.distributor,
        invoiceNumber: draft.invoiceNumber,
        billDate: draft.billDate,
        lines: linesShownFromDraft(draft),
        recordedLines,
        recordedOn,
      },
      returnLine: null,
      editableFields: [...EDITABLE_BILL_FIELDS],
      instructions:
        "Check each line against the paper bill and fix anything wrong, then approve to record it, or reject to record nothing.",
    };
  }

  async submitApprovalLink(
    token: string,
    input: SubmitApprovalInput,
    runtime: ApprovalRuntime,
  ): Promise<SubmitApprovalResult> {
    const now = this.#now();
    const verified = await this.#signer.verify(token, now);
    if (!verified.ok) {
      const error: DoorError =
        verified.reason === "expired"
          ? {
              code: "APPROVAL_EXPIRED",
              message: "This approval link has expired. Ask for a new link.",
              retry: "after_owner_action",
            }
          : { code: "APPROVAL_INVALID", message: "This approval link is not valid.", retry: "none" };
      return { status: "error", error };
    }
    const payload = verified.payload;
    const tokenHash = await this.#signer.hashToken(token);
    const link = await this.#port.getApprovalLinkByHash(tokenHash);
    if (
      link === undefined ||
      link.linkId !== payload.lid ||
      link.proposalId !== payload.pid ||
      link.companyId !== payload.cid ||
      link.shopId !== payload.sid
    ) {
      return {
        status: "error",
        error: { code: "APPROVAL_INVALID", message: "This approval link is not valid.", retry: "none" },
      };
    }

    const authority = await this.#approvalAuthority(link, runtime.signedIn);
    if (!authority.ok) {
      const denied = await this.#deny(
        {
          companyId: link.companyId,
          shopId: link.shopId,
          subject: link.subject,
          role: link.role,
          auth: { method: "approval_link", detail: `approval link for ${link.subject}` },
        },
        "submit_approval",
        "FORBIDDEN",
        "Approval link subject has no authority",
        "You are not allowed to use this approval link.",
        { proposalId: link.proposalId },
      );
      return { status: "error", error: denied.error, ...(denied.decisionId ? { decisionId: denied.decisionId } : {}) };
    }

    if (link.status === "used") {
      return {
        status: "error",
        error: { code: "APPROVAL_ALREADY_USED", message: "This approval link was already used.", retry: "none" },
      };
    }
    if (link.status === "revoked") {
      return {
        status: "error",
        error: { code: "APPROVAL_INVALID", message: "This approval link was replaced by a newer link.", retry: "none" },
      };
    }
    if (link.status === "expired" || now >= link.expiresAt) {
      await this.#port.consumeApprovalLink(link.companyId, link.linkId, {
        now,
        usedFor: input.decision === "approve" ? "approved" : "rejected",
      });
      return {
        status: "error",
        error: { code: "APPROVAL_EXPIRED", message: "This approval link has expired. Ask for a new link.", retry: "after_owner_action" },
      };
    }

    const proposal = await this.#port.getProposal(link.companyId, link.proposalId);
    if (proposal === undefined) {
      return {
        status: "error",
        error: { code: "APPROVAL_INVALID", message: "This approval link is not valid.", retry: "none" },
      };
    }
    if (!mayApprove({ role: authority.role, subject: link.subject }, proposal.subject)) {
      const denied = await this.#deny(
        {
          companyId: link.companyId,
          shopId: link.shopId,
          subject: link.subject,
          role: authority.role,
          auth: { method: "approval_link", detail: `approval link for ${link.subject}` },
        },
        "submit_approval",
        "FORBIDDEN",
        "A reviewer cannot approve what they sent",
        "You cannot approve this. Ask the owner.",
        { proposalId: link.proposalId },
      );
      return { status: "error", error: denied.error, ...(denied.decisionId ? { decisionId: denied.decisionId } : {}) };
    }
    if (proposal.status !== "pending_approval") {
      if (proposal.status === "expired") {
        return {
          status: "error",
          error: { code: "APPROVAL_EXPIRED", message: "This approval link has expired. Ask for a new link.", retry: "after_owner_action" },
        };
      }
      return {
        status: "error",
        error: { code: "APPROVAL_ALREADY_USED", message: "This approval link was already used.", retry: "none" },
      };
    }

    const decision = input.decision;
    if (decision !== "approve" && decision !== "reject") {
      return {
        status: "error",
        error: { code: "VALIDATION_ERROR", message: "Decision must be approve or reject.", retry: "none" },
      };
    }

    // Validate the owner's answer before consuming the single-use link.
    let confirmedBill: ConfirmedBill | null = null;
    let confirmedReturnLine: (ReturnDraft & { medicine: string; expiry: string }) | null = null;
    let confirmedLines: EditableLine[] = [];

    if (decision === "approve") {
      if (proposal.mode === "return") {
        const draft = proposal.draft as ReturnDraft;
        const qty = input.returnQuantity ?? draft.quantity;
        if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1) {
          return {
            status: "error",
            error: {
              code: "VALIDATION_ERROR",
              message: "The return quantity must be a whole number of at least 1.",
              retry: "none",
            },
          };
        }
        confirmedReturnLine = {
          batch: draft.batch,
          medicine: draft.medicine ?? "",
          expiry: draft.expiry ?? "",
          quantity: qty,
        };
      } else {
        const draft = proposal.draft as BillDraft;
        const inputLines = input.lines ?? editableFromDraftLines(draft.lines);
        const allowed = new Set(draft.lines.map((line) => line.lineNo));
        const validated = validateEditableLines(inputLines, allowed);
        if (!validated.ok) {
          return {
            status: "error",
            error: { code: "VALIDATION_ERROR", message: validated.message, retry: "none" },
          };
        }
        confirmedBill = {
          distributor: draft.distributor ?? "",
          invoiceNumber: draft.invoiceNumber ?? "",
          billDate: draft.billDate ?? "",
          lines: validated.lines,
        };
        confirmedLines = validated.lines.map((line) => ({
          lineNo: line.lineNo,
          medicine: line.medicine,
          batch: line.batch,
          expiry: line.expiry,
          quantity: line.quantity,
          unitPricePkr: line.unitPricePkr,
        }));
      }
    }

    const consumed = await this.#port.consumeApprovalLink(link.companyId, link.linkId, {
      now,
      usedFor: decision === "approve" ? "approved" : "rejected",
    });
    if (consumed.kind !== "consumed") {
      if (consumed.kind === "expired") {
        return {
          status: "error",
          error: { code: "APPROVAL_EXPIRED", message: "This approval link has expired. Ask for a new link.", retry: "after_owner_action" },
        };
      }
      if (consumed.kind === "already_used") {
        return {
          status: "error",
          error: { code: "APPROVAL_ALREADY_USED", message: "This approval link was already used.", retry: "none" },
        };
      }
      return {
        status: "error",
        error: { code: "APPROVAL_INVALID", message: "This approval link is not valid.", retry: "none" },
      };
    }

    const op =
      proposal.mode === "return"
        ? decision === "approve"
          ? "approve_return"
          : "reject_return"
        : decision === "approve"
          ? "approve_bill"
          : "reject_bill";

    const allowRuleCitations = proposal.mode !== "return" ? this.#ruleCitations() : [];
    const allowDecision = await this.#port.appendDecision({
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      subject: link.subject,
      role: authority.role,
      op,
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: allowRuleCitations,
      proposalId: proposal.proposalId,
      idempotencyKey: null,
      inputHash: null,
      at: now,
    });
    const decisionId = allowDecision.decisionId;

    if (decision === "reject") {
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        type: "owner_rejected",
        origin: "confirmed",
        data: { proposalId: proposal.proposalId, mode: proposal.mode, decisionId },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: allowRuleCitations,
        dsorIntentId: null,
        dsorDecisionId: decisionId,
        evidenceId: null,
      });
      proposal.status = "rejected";
      proposal.decidedAt = now;
      proposal.updatedAt = now;
      proposal.linkId = link.linkId;
      await this.#port.saveProposal(proposal);
      return {
        status: "rejected",
        proposalId: proposal.proposalId,
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        subject: proposal.subject,
        signalKey: proposal.signalKey ?? `${proposal.proposalId}:v${proposal.approvalVersion}`,
        taskId: proposal.taskId,
        decisionId,
        proposal: structuredClone(proposal),
      };
    }

    if (proposal.mode === "return") {
      const returnLine = confirmedReturnLine as ReturnDraft & { medicine: string; expiry: string };
      const evidence = await this.#port.appendEvidence({
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        proposalId: proposal.proposalId,
        kind: "approval_decision",
        ref: `proposal:${proposal.proposalId}:v${proposal.approvalVersion}`,
        contentHash: await sha256HexOf({ proposalId: proposal.proposalId, returnLine }),
        summary: { proposalId: proposal.proposalId, mode: "return", returnLine, corrections: [] },
        createdAt: now,
      });
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        type: "owner_confirmed",
        origin: "confirmed",
        data: { proposalId: proposal.proposalId, mode: "return", returnLine },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: [],
        dsorIntentId: null,
        dsorDecisionId: decisionId,
        evidenceId: evidence.evidenceId,
      });
      proposal.confirmed = { returnLine, asOf: runtime.asOf };
      proposal.status = "approved";
      proposal.decidedAt = now;
      proposal.updatedAt = now;
      proposal.linkId = link.linkId;
      await this.#port.saveProposal(proposal);
      return {
        status: "approved",
        proposalId: proposal.proposalId,
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        subject: proposal.subject,
        mode: proposal.mode,
        approvalVersion: proposal.approvalVersion,
        signalKey: proposal.signalKey ?? `${proposal.proposalId}:v${proposal.approvalVersion}`,
        taskId: proposal.taskId,
        decisionId,
        proposal: structuredClone(proposal),
        corrections: [],
      };
    }

    const draft = proposal.draft as BillDraft;
    const bill = confirmedBill as ConfirmedBill;
    const corrections = computeCorrections(draft.lines, bill.lines);
    const evidence = await this.#port.appendEvidence({
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      proposalId: proposal.proposalId,
      kind: "owner_confirmed_bill",
      ref: `proposal:${proposal.proposalId}:v${proposal.approvalVersion}`,
      contentHash: await sha256HexOf(bill),
      summary: { proposalId: proposal.proposalId, bill, corrections },
      createdAt: now,
    });
    await this.#port.appendCaseRecord({
      caseId: proposal.proposalId,
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      type: "owner_confirmed",
      origin: "confirmed",
      data: { proposalId: proposal.proposalId, mode: proposal.mode, bill, corrections },
      status: "active",
      supersedesId: null,
      occurredAt: runtime.asOf,
      ksorVersions: allowRuleCitations,
      dsorIntentId: null,
      dsorDecisionId: decisionId,
      evidenceId: evidence.evidenceId,
    });
    if (corrections.length > 0 && proposal.aiReadCaseRecordId !== null) {
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: proposal.companyId,
        shopId: proposal.shopId,
        type: "owner_corrected",
        origin: "confirmed",
        data: {
          proposalId: proposal.proposalId,
          mode: proposal.mode,
          bill,
          lines: bill.lines,
          corrections,
        },
        status: "active",
        supersedesId: proposal.aiReadCaseRecordId,
        occurredAt: runtime.asOf,
        ksorVersions: allowRuleCitations,
        dsorIntentId: null,
        dsorDecisionId: decisionId,
        evidenceId: evidence.evidenceId,
      });
    }

    proposal.confirmed = { bill, asOf: runtime.asOf, lines: confirmedLines };
    proposal.status = "approved";
    proposal.decidedAt = now;
    proposal.updatedAt = now;
    proposal.linkId = link.linkId;
    await this.#port.saveProposal(proposal);
    return {
      status: "approved",
      proposalId: proposal.proposalId,
      companyId: proposal.companyId,
      shopId: proposal.shopId,
      subject: proposal.subject,
      mode: proposal.mode,
      approvalVersion: proposal.approvalVersion,
      signalKey: proposal.signalKey ?? `${proposal.proposalId}:v${proposal.approvalVersion}`,
      taskId: proposal.taskId,
      decisionId,
      proposal: structuredClone(proposal),
      corrections,
    };
  }

  async resendApproval(
    tenant: TenantContext,
    proposalId: string,
  ): Promise<DoorResult<{ proposalId: string; link: ApprovalLinkInfo }>> {
    const auth = await this.#authorize(tenant, "resend_approval");
    if (!auth.ok) return auth.result;

    const proposal = await this.#port.getProposal(tenant.companyId, proposalId);
    if (proposal === undefined || proposal.shopId !== tenant.shopId) {
      return this.#deny(
        tenant,
        "resend_approval",
        "PROPOSAL_NOT_FOUND",
        "Proposal not found for this shop",
        "That approval request was not found for this shop.",
        { proposalId },
      );
    }
    if (proposal.status !== "pending_approval" && proposal.status !== "expired") {
      return this.#deny(
        tenant,
        "resend_approval",
        "PROPOSAL_NOT_PENDING",
        "Proposal is not pending or expired",
        "This request was already decided, so a new link cannot be sent.",
        { proposalId },
      );
    }

    if (!mayApprove(tenant, proposal.subject)) {
      return this.#deny(
        tenant,
        "resend_approval",
        "FORBIDDEN",
        "A reviewer cannot approve what they sent",
        "You cannot approve what you sent yourself. Ask the owner.",
        { proposalId },
      );
    }

    const now = this.#now();
    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "resend_approval",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: [],
      proposalId,
      idempotencyKey: null,
      inputHash: null,
      at: now,
    });

    const links = await this.#port.listApprovalLinks(tenant.companyId, proposalId);
    for (const existing of links) {
      if (existing.status === "active") {
        await this.#port.updateApprovalLink(tenant.companyId, existing.linkId, { status: "revoked" });
      }
    }
    const version = proposal.approvalVersion + 1;
    const link = await this.#issueApprovalLink(proposal, { subject: tenant.subject, role: tenant.role }, version, now);

    proposal.approvalVersion = version;
    proposal.expiresAt = link.expiresAt;
    proposal.signalKey = link.signalKey;
    proposal.linkId = link.linkId;
    proposal.status = "pending_approval";
    proposal.updatedAt = now;
    await this.#port.saveProposal(proposal);

    return { ok: true, data: { proposalId, link }, decisionId: decision.decisionId };
  }

  async expireApproval(companyId: string, proposalId: string): Promise<ExpireApprovalOutcome> {
    const now = this.#now();
    const proposal = await this.#port.getProposal(companyId, proposalId);
    if (proposal === undefined) return { kind: "not_found" };
    if (proposal.status === "superseded") return { kind: "superseded" };
    if (proposal.status !== "pending_approval") {
      return { kind: "already_decided", proposalStatus: proposal.status };
    }
    if (now < proposal.expiresAt) {
      return { kind: "already_decided", proposalStatus: proposal.status };
    }

    const links = await this.#port.listApprovalLinks(companyId, proposalId);
    for (const link of links) {
      if (link.status === "active") {
        await this.#port.updateApprovalLink(companyId, link.linkId, { status: "expired" });
      }
    }
    const membership = await this.#port.getMembership(companyId, proposal.subject);
    const role: Role =
      membership?.role ?? (links.length > 0 ? links[links.length - 1].role : "owner");
    const decision = await this.#port.appendDecision({
      companyId,
      shopId: proposal.shopId,
      subject: proposal.subject,
      role,
      op: "expire_approval",
      outcome: "DENY",
      reasonCode: "APPROVAL_EXPIRED",
      reason: "The approval link expired before the owner decided",
      ruleCitations: [],
      proposalId,
      idempotencyKey: null,
      inputHash: null,
      at: now,
    });
    await this.#port.appendCaseRecord({
      caseId: proposalId,
      companyId,
      shopId: proposal.shopId,
      type: "approval_expired",
      origin: "observed",
      data: { proposalId, mode: proposal.mode, expiresAt: proposal.expiresAt },
      status: "active",
      supersedesId: null,
      occurredAt: isoDateOf(now),
      ksorVersions: [],
      dsorIntentId: null,
      dsorDecisionId: decision.decisionId,
      evidenceId: null,
    });
    proposal.status = "expired";
    proposal.updatedAt = now;
    await this.#port.saveProposal(proposal);
    return { kind: "expired", decisionId: decision.decisionId, proposalId };
  }

  // ---------- returns ----------

  /** The one set of checks for a return, used before the question and again when it is recorded. */
  async #checkReturn(tenant: TenantContext, input: { batch: string; quantity: number }, asOf: string): Promise<ReturnCheck> {
    const batch = typeof input.batch === "string" ? input.batch.trim() : "";
    const no = (reason: ReturnRefusal, message: string, extra: Record<string, unknown> = {}): ReturnCheck => ({ ok: false, reason, message, extra });
    if (typeof input.quantity !== "number" || !Number.isInteger(input.quantity) || input.quantity < 1) {
      return no(
        "invalid_quantity",
        "The return quantity must be a whole number of at least 1. Nothing was recorded.",
      );
    }
    if (batch === "") {
      return no("batch_not_found", "No batch was given for this return. Nothing was recorded.");
    }

    const stock = await this.#port.readStock(tenant);
    const matching = stock.items.filter(
      (row) => row.batch.trim().toLowerCase() === batch.toLowerCase() && row.quantity > 0,
    );
    if (matching.length === 0) {
      return no(
        "batch_not_found",
        `Batch ${batch} was not found in this shop's stock. Nothing was recorded.`,
      );
    }
    const saleable = matching.filter(
      (row) => row.classification === "saleable" && row.expiry >= asOf,
    );
    if (saleable.length === 0) {
      return no(
        "not_in_saleable_stock",
        `Batch ${batch} is expired, not for sale, so it is not in saleable stock. Nothing was recorded.`,
      );
    }
    const groups = new Map<string, StockRecord[]>();
    for (const row of saleable) {
      const key = `${row.medicine.trim().toLowerCase()}|${row.expiry}`;
      const list = groups.get(key);
      if (list === undefined) groups.set(key, [row]);
      else list.push(row);
    }
    if (groups.size > 1) {
      return no(
        "ambiguous_batch",
        `Batch ${batch} matches more than one item in stock. Nothing was recorded.`,
      );
    }
    const available = saleable.reduce((sum, row) => sum + row.quantity, 0);
    if (input.quantity > available) {
      return no(
        "insufficient_quantity",
        `You asked to return ${input.quantity} of batch ${batch}, but only ${available} in saleable stock. Nothing was recorded.`,
        { available },
      );
    }
    return { ok: true, row: saleable[0] };
  }

  /** What a return would be, for the question asked before it. Records nothing. The distributor is on the bill, so only someone who may see bills is told. */
  async previewReturn(
    tenant: TenantContext,
    input: { batch: string; quantity: number },
    runtime: DoorRuntime,
  ): Promise<{ ok: true; medicine: string; batch: string; distributor: string | null } | { ok: false; message: string }> {
    const auth = await this.#authorize(tenant, "record_return");
    if (!auth.ok) return { ok: false, message: auth.result.error.message };
    const checked = await this.#checkReturn(tenant, input, runtime.asOf);
    if (!checked.ok) return { ok: false, message: checked.message };
    const { medicine, batch, sourceBillKey } = checked.row;
    const bill = sourceBillKey !== null && mayDo(tenant.role, "review_bill") ? await this.#port.readBillByKey(tenant, sourceBillKey) : undefined;
    return { ok: true, medicine, batch, distributor: bill?.distributor ?? null };
  }

  async recordReturn(
    tenant: TenantContext,
    input: { batch: string; quantity: number },
    runtime: DoorRuntime,
  ): Promise<DoorResult<RecordReturnOutcome>> {
    const auth = await this.#authorize(tenant, "record_return");
    if (!auth.ok) return auth.result;

    const now = this.#now();
    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "record_return",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: [],
      proposalId: null,
      idempotencyKey: null,
      inputHash: null,
      at: now,
    });
    const decisionId = decision.decisionId;
    const batch = typeof input.batch === "string" ? input.batch.trim() : "";

    const refuse = async (
      reason: ReturnRefusal,
      message: string,
      extra: Record<string, unknown> = {},
    ): Promise<DoorResult<RecordReturnOutcome>> => {
      await this.#port.appendCaseRecord({
        caseId: `return-refusal-${crypto.randomUUID()}`,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type: "return_refused",
        origin: "observed",
        data: { batch, requested: input.quantity, reason, ...extra },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: [],
        dsorIntentId: null,
        dsorDecisionId: decisionId,
        evidenceId: null,
      });
      return {
        ok: true,
        data: { status: "refused", reason, message },
        decisionId,
      };
    };

    const checked = await this.#checkReturn(tenant, input, runtime.asOf);
    if (!checked.ok) return refuse(checked.reason, checked.message, checked.extra);
    const row = checked.row;
    const line: ReturnDraft & { medicine: string; expiry: string } = {
      batch: row.batch,
      medicine: row.medicine,
      expiry: row.expiry,
      quantity: input.quantity,
    };

    const proposalId = `ret-${crypto.randomUUID()}`;
    const expiresAt = now + this.#approvalTtlMs;
    const signalKey = `${proposalId}:v1`;
    const evidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId,
      kind: "return_proposal",
      ref: `return:${proposalId}`,
      contentHash: await sha256HexOf(line),
      summary: { proposalId, line },
      createdAt: now,
    });
    const appendCase = (
      type: CaseRecordType,
      origin: "observed" | "reported",
      data: unknown,
      evidenceId: string | null,
    ) =>
      this.#port.appendCaseRecord({
        caseId: proposalId,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type,
        origin,
        data,
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: [],
        dsorIntentId: null,
        dsorDecisionId: decisionId,
        evidenceId,
      });
    await appendCase("return_requested", "reported", { proposalId, line }, evidence.evidenceId);
    await appendCase("proposal_created", "observed", { proposalId, mode: "return" }, null);

    const proposal: ProposalRecord = {
      proposalId,
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      mode: "return",
      status: "pending_approval",
      createdAt: now,
      updatedAt: now,
      expiresAt,
      billKey: null,
      draft: line,
      originalPhotoRead: line,
      aiReadCaseRecordId: null,
      aiReadEvidenceId: null,
      photoEvidenceId: null,
      photoRef: null,
      approvalVersion: 1,
      taskId: null,
      signalKey,
      linkId: null,
    };
    const link = await this.#issueApprovalLink(proposal, await this.#defaultApprover(tenant), 1, now);
    proposal.linkId = link.linkId;
    await this.#port.saveProposal(proposal);

    return {
      ok: true,
      data: { status: "proposal_saved", proposalId, link, line },
      decisionId,
    };
  }

  // ---------- confirm bill ----------

  async confirmBill(
    tenant: TenantContext,
    input: { proposalId: string; lines?: readonly EditableLine[] },
    runtime: DoorRuntime,
  ): Promise<DoorResult<ConfirmBillOutcome>> {
    const auth = await this.#authorize(tenant, "confirm_bill");
    if (!auth.ok) return auth.result;

    const now = this.#now();
    if (!isValidIsoDate(runtime.asOf)) {
      return this.#deny(
        tenant,
        "confirm_bill",
        "VALIDATION_ERROR",
        "Invalid runtime as-of date",
        `The as-of date must be YYYY-MM-DD, got: ${runtime.asOf}`,
        { proposalId: input.proposalId },
      );
    }
    const proposal = await this.#port.getProposal(tenant.companyId, input.proposalId);
    if (
      proposal === undefined ||
      proposal.shopId !== tenant.shopId ||
      (proposal.mode !== "bill" && proposal.mode !== "bill_correction")
    ) {
      return this.#deny(
        tenant,
        "confirm_bill",
        "PROPOSAL_NOT_FOUND",
        "Bill proposal not found for this shop",
        "That bill proposal was not found for this shop.",
        { proposalId: input.proposalId },
      );
    }
    if (!mayApprove(tenant, proposal.subject)) {
      return this.#deny(
        tenant,
        "confirm_bill",
        "FORBIDDEN",
        "A reviewer cannot approve what they sent",
        "You cannot approve what you sent yourself. Ask the owner.",
        { proposalId: proposal.proposalId },
      );
    }
    if (proposal.status !== "approved" && proposal.status !== "applied") {
      return this.#deny(
        tenant,
        "confirm_bill",
        "PROPOSAL_NOT_APPROVED",
        "Proposal is not approved by the owner",
        "This bill has not been approved by the owner, or was rejected or expired.",
        { proposalId: proposal.proposalId },
      );
    }
    if (proposal.confirmed?.bill === undefined) {
      return this.#deny(
        tenant,
        "confirm_bill",
        "PROPOSAL_NOT_APPROVED",
        "Proposal has no confirmed bill",
        "This bill has no approved lines to record.",
        { proposalId: proposal.proposalId },
      );
    }

    const gate = await this.#rule1Gate(tenant, "confirm_bill", proposal.proposalId);
    if (!gate.ok) return gate.result;

    const draft = proposal.draft as BillDraft;
    const stored = proposal.confirmed.bill;
    let billLines: ConfirmedBillLine[];
    if (input.lines !== undefined) {
      const allowed = new Set(draft.lines.map((line) => line.lineNo));
      const validated = validateEditableLines(input.lines, allowed);
      if (!validated.ok) {
        return this.#deny(
          tenant,
          "confirm_bill",
          "VALIDATION_ERROR",
          "Invalid confirmed lines",
          validated.message,
          { proposalId: proposal.proposalId },
        );
      }
      if (!sameConfirmedLines(validated.lines, stored.lines)) {
        return this.#deny(
          tenant,
          "confirm_bill",
          "VALIDATION_ERROR",
          "Lines differ from the owner's approval",
          "The confirmed lines do not match exactly what the owner approved.",
          { proposalId: proposal.proposalId },
        );
      }
      billLines = validated.lines;
    } else {
      billLines = structuredClone(stored.lines);
    }

    const bill: ConfirmedBill = {
      distributor: stored.distributor,
      invoiceNumber: stored.invoiceNumber,
      billDate: stored.billDate,
      lines: billLines,
    };
    const billKey = proposal.billKey ?? billKeyOf(bill.distributor, bill.invoiceNumber);
    const payloadHash = await sha256HexOf({
      op: "confirm_bill",
      proposalId: proposal.proposalId,
      approvalVersion: proposal.approvalVersion,
      billKey,
      bill,
    });
    const idempotencyKey = `confirm_bill:${proposal.proposalId}:v${proposal.approvalVersion}`;

    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "confirm_bill",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: this.#ruleCitations(),
      proposalId: proposal.proposalId,
      idempotencyKey,
      inputHash: payloadHash,
      at: now,
    });
    const decisionId = decision.decisionId;

    const claim = await this.#port.claimIdempotency(tenant.companyId, {
      key: idempotencyKey,
      op: "confirm_bill",
      payloadHash,
      now,
    });
    if (claim.kind === "conflict") {
      return {
        ok: false,
        error: {
          code: "IDEMPOTENCY_CONFLICT",
          message: "This confirmation was already used with different data.",
          retry: "none",
        },
        decisionId,
      };
    }
    if (claim.kind === "replay" || claim.kind === "in_flight") {
      const record = claim.record;
      if (record.status === "completed" && record.result !== undefined) {
        if (record.result.ok) {
          return {
            ok: true,
            data: record.result.data as ConfirmBillOutcome,
            decisionId: record.result.decisionId ?? decisionId,
            replayed: true,
          };
        }
        return {
          ok: false,
          error: record.result.error,
          decisionId: record.result.decisionId ?? decisionId,
          replayed: true,
        };
      }
      if (record.intentId !== null) {
        const existingPosting = await this.#port.findPostingByIntent(tenant, record.intentId);
        if (existingPosting !== undefined) {
          await this.#port.updateIntent(tenant.companyId, record.intentId, {
            status: "committed",
            result: existingPosting.result,
            now,
          });
          const outcome = await this.#finalizeBillApplication(
            tenant,
            proposal,
            existingPosting,
            existingPosting.decisionId,
            runtime,
            now,
          );
          await this.#port.completeIdempotency(
            tenant.companyId,
            idempotencyKey,
            { ok: true, data: outcome, decisionId: existingPosting.decisionId },
            now,
          );
          return { ok: true, data: outcome, decisionId: existingPosting.decisionId, replayed: true };
        }
        await this.#port.updateIntent(tenant.companyId, record.intentId, {
          status: "failed",
          errorCode: "RECONCILED_NO_EFFECT",
          now,
        });
      }
    }

    const intentId = `intent-${crypto.randomUUID()}`;
    const postingEvidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId: proposal.proposalId,
      kind: "bill_posting",
      ref: `intent:${intentId}`,
      contentHash: await sha256HexOf(bill),
      summary: { proposalId: proposal.proposalId, billKey, bill },
      createdAt: now,
    });
    const intent: IntentRecord = {
      intentId,
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      op: "confirm_bill",
      proposalId: proposal.proposalId,
      decisionId,
      idempotencyKey,
      payloadHash,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    await this.#port.createIntentForClaim(tenant.companyId, intent);

    const args = {
      intentId,
      decisionId,
      billKey,
      bill,
      asOf: runtime.asOf,
      evidenceId: postingEvidence.evidenceId,
    };
    let posting: PostingRecord;
    try {
      posting =
        proposal.mode === "bill_correction"
          ? await this.#port.executeCorrectConfirmedBill(tenant, args)
          : await this.#port.executePostConfirmedBill(tenant, args);
    } catch {
      await this.#port.updateIntent(tenant.companyId, intentId, {
        status: "outcome_unknown",
        errorCode: "ADAPTER_ERROR",
        now,
      });
      return {
        ok: false,
        error: {
          code: "OUTCOME_UNKNOWN",
          message:
            "The ledger write could not be confirmed. Retry to reconcile; it will not be written twice.",
          retry: "after_reconciliation",
        },
        decisionId,
      };
    }

    await this.#port.updateIntent(tenant.companyId, intentId, {
      status: "committed",
      result: posting.result,
      now,
    });
    const outcome = await this.#finalizeBillApplication(
      tenant,
      proposal,
      posting,
      decisionId,
      runtime,
      now,
    );
    await this.#port.completeIdempotency(
      tenant.companyId,
      idempotencyKey,
      { ok: true, data: outcome, decisionId },
      now,
    );
    return { ok: true, data: outcome, decisionId };
  }

  async #finalizeBillApplication(
    tenant: TenantContext,
    proposal: ProposalRecord,
    posting: PostingRecord,
    decisionId: string,
    runtime: DoorRuntime,
    now: number,
  ): Promise<ConfirmBillOutcome> {
    const result: PostingResult = posting.result;
    const billId = result.billId;
    const bill =
      billId !== undefined ? await this.#port.readBillById(tenant, billId) : undefined;
    if (bill === undefined) {
      throw new Error("Bill record is missing after a confirmed posting");
    }
    const draft = proposal.draft as BillDraft;
    const confirmedLines = result.lines ?? proposal.confirmed?.bill?.lines ?? [];
    const corrections = computeCorrections(draft.lines, confirmedLines);

    const existingCases = await this.#port.listCaseRecords(tenant.companyId, {
      caseId: proposal.proposalId,
    });
    const hasPosted = existingCases.some(
      (record) =>
        record.type === "ledger_posted" &&
        (record.data as { postingId?: string } | null)?.postingId === result.postingId,
    );
    if (!hasPosted) {
      const evidenceId = bill.evidenceId ?? null;
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type: "ledger_posted",
        origin: "observed",
        data: {
          proposalId: proposal.proposalId,
          postingId: result.postingId,
          intentId: result.intentId ?? posting.intentId,
          decisionId,
          billKey: result.billKey,
          revision: result.revision ?? bill.revision,
          lines: confirmedLines,
          notForSaleLines: result.notForSaleLines ?? [],
        },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: this.#ruleCitations(),
        dsorIntentId: posting.intentId,
        dsorDecisionId: decisionId,
        evidenceId,
      });
      if (proposal.mode === "bill_correction") {
        await this.#port.appendCaseRecord({
          caseId: proposal.proposalId,
          companyId: tenant.companyId,
          shopId: tenant.shopId,
          type: "bill_corrected",
          origin: "observed",
          data: {
            proposalId: proposal.proposalId,
            billId: bill.billId,
            revision: bill.revision,
            corrections,
          },
          status: "active",
          supersedesId: null,
          occurredAt: runtime.asOf,
          ksorVersions: this.#ruleCitations(),
          dsorIntentId: posting.intentId,
          dsorDecisionId: decisionId,
          evidenceId,
        });
      }
      if ((result.notForSaleLines ?? []).length > 0) {
        await this.#port.appendCaseRecord({
          caseId: proposal.proposalId,
          companyId: tenant.companyId,
          shopId: tenant.shopId,
          type: "expired_arrival",
          origin: "observed",
          data: {
            proposalId: proposal.proposalId,
            notForSaleLines: result.notForSaleLines ?? [],
          },
          status: "active",
          supersedesId: null,
          occurredAt: runtime.asOf,
          ksorVersions: this.#ruleCitations(),
          dsorIntentId: posting.intentId,
          dsorDecisionId: decisionId,
          evidenceId,
        });
      }
    }

    const list = await this.#buildList(tenant, runtime.asOf, DEFAULT_WITHIN_DAYS, now);
    const outcome: ConfirmBillOutcome = {
      proposalId: proposal.proposalId,
      mode: proposal.mode,
      posting: result,
      bill,
      list,
      corrections,
      evidenceId: bill.evidenceId ?? list.evidenceId,
    };

    proposal.status = "applied";
    proposal.appliedAt = now;
    proposal.appliedDecisionId = decisionId;
    proposal.appliedIntentId = posting.intentId;
    proposal.updatedAt = now;
    await this.#port.saveProposal(proposal);
    return outcome;
  }

  // ---------- confirm return ----------

  async confirmReturn(
    tenant: TenantContext,
    input: { proposalId: string },
    runtime: DoorRuntime,
  ): Promise<DoorResult<ConfirmReturnOutcome>> {
    const auth = await this.#authorize(tenant, "confirm_return");
    if (!auth.ok) return auth.result;

    const now = this.#now();
    if (!isValidIsoDate(runtime.asOf)) {
      return this.#deny(
        tenant,
        "confirm_return",
        "VALIDATION_ERROR",
        "Invalid runtime as-of date",
        `The as-of date must be YYYY-MM-DD, got: ${runtime.asOf}`,
        { proposalId: input.proposalId },
      );
    }
    const proposal = await this.#port.getProposal(tenant.companyId, input.proposalId);
    if (
      proposal === undefined ||
      proposal.shopId !== tenant.shopId ||
      proposal.mode !== "return"
    ) {
      return this.#deny(
        tenant,
        "confirm_return",
        "PROPOSAL_NOT_FOUND",
        "Return proposal not found for this shop",
        "That return proposal was not found for this shop.",
        { proposalId: input.proposalId },
      );
    }
    if (!mayApprove(tenant, proposal.subject)) {
      return this.#deny(
        tenant,
        "confirm_return",
        "FORBIDDEN",
        "A reviewer cannot approve what they sent",
        "You cannot approve what you sent yourself. Ask the owner.",
        { proposalId: proposal.proposalId },
      );
    }
    if (proposal.status !== "approved" && proposal.status !== "applied") {
      return this.#deny(
        tenant,
        "confirm_return",
        "PROPOSAL_NOT_APPROVED",
        "Return is not approved by the owner",
        "This return has not been approved by the owner, or was rejected or expired.",
        { proposalId: proposal.proposalId },
      );
    }
    const line = proposal.confirmed?.returnLine;
    if (line === undefined) {
      return this.#deny(
        tenant,
        "confirm_return",
        "PROPOSAL_NOT_APPROVED",
        "Return proposal has no confirmed line",
        "This return has no approved line to apply.",
        { proposalId: proposal.proposalId },
      );
    }

    const payloadHash = await sha256HexOf({
      op: "confirm_return",
      proposalId: proposal.proposalId,
      approvalVersion: proposal.approvalVersion,
      line,
    });
    const idempotencyKey = `confirm_return:${proposal.proposalId}:v${proposal.approvalVersion}`;

    const decision = await this.#port.appendDecision({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      role: tenant.role,
      op: "confirm_return",
      outcome: "ALLOW",
      reasonCode: null,
      reason: null,
      ruleCitations: [],
      proposalId: proposal.proposalId,
      idempotencyKey,
      inputHash: payloadHash,
      at: now,
    });
    const decisionId = decision.decisionId;

    const claim = await this.#port.claimIdempotency(tenant.companyId, {
      key: idempotencyKey,
      op: "confirm_return",
      payloadHash,
      now,
    });
    if (claim.kind === "conflict") {
      return {
        ok: false,
        error: {
          code: "IDEMPOTENCY_CONFLICT",
          message: "This return confirmation was already used with different data.",
          retry: "none",
        },
        decisionId,
      };
    }
    if (claim.kind === "replay" || claim.kind === "in_flight") {
      const record = claim.record;
      if (record.status === "completed" && record.result !== undefined) {
        if (record.result.ok) {
          return {
            ok: true,
            data: record.result.data as ConfirmReturnOutcome,
            decisionId: record.result.decisionId ?? decisionId,
            replayed: true,
          };
        }
        return {
          ok: false,
          error: record.result.error,
          decisionId: record.result.decisionId ?? decisionId,
          replayed: true,
        };
      }
      if (record.intentId !== null) {
        const existingPosting = await this.#port.findPostingByIntent(tenant, record.intentId);
        if (existingPosting !== undefined) {
          await this.#port.updateIntent(tenant.companyId, record.intentId, {
            status: "committed",
            result: existingPosting.result,
            now,
          });
          const outcome = await this.#finalizeReturnApplication(
            tenant,
            proposal,
            existingPosting,
            existingPosting.decisionId,
            runtime,
            now,
          );
          await this.#port.completeIdempotency(
            tenant.companyId,
            idempotencyKey,
            { ok: true, data: outcome, decisionId: existingPosting.decisionId },
            now,
          );
          return { ok: true, data: outcome, decisionId: existingPosting.decisionId, replayed: true };
        }
        await this.#port.updateIntent(tenant.companyId, record.intentId, {
          status: "failed",
          errorCode: "RECONCILED_NO_EFFECT",
          now,
        });
      }
    }

    const intentId = `intent-${crypto.randomUUID()}`;
    const returnId = `return-exec-${crypto.randomUUID()}`;
    const returnEvidence = await this.#port.appendEvidence({
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      proposalId: proposal.proposalId,
      kind: "return_applied",
      ref: `return-exec:${returnId}`,
      contentHash: await sha256HexOf({ proposalId: proposal.proposalId, line }),
      summary: { proposalId: proposal.proposalId, returnId, line },
      createdAt: now,
    });
    const intent: IntentRecord = {
      intentId,
      companyId: tenant.companyId,
      shopId: tenant.shopId,
      subject: tenant.subject,
      op: "confirm_return",
      proposalId: proposal.proposalId,
      decisionId,
      idempotencyKey,
      payloadHash,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    await this.#port.createIntentForClaim(tenant.companyId, intent);

    let result: ReturnExecutionResult;
    try {
      result = await this.#port.executeApplyReturn(tenant, {
        intentId,
        decisionId,
        returnId,
        lines: [{ ...line }],
        asOf: runtime.asOf,
        evidenceId: returnEvidence.evidenceId,
      });
    } catch {
      await this.#port.updateIntent(tenant.companyId, intentId, {
        status: "outcome_unknown",
        errorCode: "ADAPTER_ERROR",
        now,
      });
      return {
        ok: false,
        error: {
          code: "OUTCOME_UNKNOWN",
          message:
            "The ledger write could not be confirmed. Retry to reconcile; it will not be written twice.",
          retry: "after_reconciliation",
        },
        decisionId,
      };
    }

    if (!result.applied) {
      const isInsufficient = result.reason === "insufficient_quantity";
      const code: DoorErrorCode = isInsufficient
        ? "INSUFFICIENT_QUANTITY"
        : "NOT_IN_SALEABLE_STOCK";
      const message = isInsufficient
        ? "There is not enough of this batch in saleable stock."
        : "This batch is not in saleable stock (it may be expired), so it was not returned.";
      const error: DoorError = { code, message, retry: "after_owner_action" };
      await this.#port.updateIntent(tenant.companyId, intentId, {
        status: "failed",
        errorCode: code,
        now,
      });
      await this.#port.completeIdempotency(
        tenant.companyId,
        idempotencyKey,
        { ok: false, error, decisionId },
        now,
      );
      return { ok: false, error, decisionId };
    }

    await this.#port.updateIntent(tenant.companyId, intentId, {
      status: "committed",
      result: result.posting.result,
      now,
    });
    const outcome = await this.#finalizeReturnApplication(
      tenant,
      proposal,
      result.posting,
      decisionId,
      runtime,
      now,
      returnEvidence.evidenceId,
    );
    await this.#port.completeIdempotency(
      tenant.companyId,
      idempotencyKey,
      { ok: true, data: outcome, decisionId },
      now,
    );
    return { ok: true, data: outcome, decisionId };
  }

  async #finalizeReturnApplication(
    tenant: TenantContext,
    proposal: ProposalRecord,
    posting: PostingRecord,
    decisionId: string,
    runtime: DoorRuntime,
    now: number,
    knownEvidenceId?: string,
  ): Promise<ConfirmReturnOutcome> {
    const result: PostingResult = posting.result;
    const removed = result.removed ?? [];
    let evidenceId = knownEvidenceId ?? null;
    if (evidenceId === null && result.returnId !== undefined) {
      const evidenceList = await this.#port.listEvidence(tenant.companyId);
      const found = evidenceList.find(
        (item) => item.kind === "return_applied" && item.ref === `return-exec:${result.returnId}`,
      );
      evidenceId = found?.evidenceId ?? null;
    }

    const existingCases = await this.#port.listCaseRecords(tenant.companyId, {
      caseId: proposal.proposalId,
    });
    const hasPosted = existingCases.some(
      (record) =>
        record.type === "ledger_posted" &&
        (record.data as { postingId?: string } | null)?.postingId === result.postingId,
    );
    if (!hasPosted) {
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type: "ledger_posted",
        origin: "observed",
        data: {
          proposalId: proposal.proposalId,
          postingId: result.postingId,
          intentId: result.intentId ?? posting.intentId,
          decisionId,
          returnId: result.returnId ?? null,
          removed,
        },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: [],
        dsorIntentId: posting.intentId,
        dsorDecisionId: decisionId,
        evidenceId,
      });
      await this.#port.appendCaseRecord({
        caseId: proposal.proposalId,
        companyId: tenant.companyId,
        shopId: tenant.shopId,
        type: "return_confirmed",
        origin: "confirmed",
        data: {
          proposalId: proposal.proposalId,
          returnId: result.returnId ?? null,
          removed,
          remaining: result.remaining ?? [],
        },
        status: "active",
        supersedesId: null,
        occurredAt: runtime.asOf,
        ksorVersions: [],
        dsorIntentId: posting.intentId,
        dsorDecisionId: decisionId,
        evidenceId,
      });
    }

    const list = await this.#buildList(tenant, runtime.asOf, DEFAULT_WITHIN_DAYS, now);
    const outcome: ConfirmReturnOutcome = {
      proposalId: proposal.proposalId,
      posting: result,
      removed,
      list,
      evidenceId: evidenceId ?? list.evidenceId,
    };

    proposal.status = "applied";
    proposal.appliedAt = now;
    proposal.appliedDecisionId = decisionId;
    proposal.appliedIntentId = posting.intentId;
    proposal.updatedAt = now;
    await this.#port.saveProposal(proposal);
    return outcome;
  }
}
