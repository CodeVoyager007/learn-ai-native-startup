/**
 * In-memory DsorPort adapter for tests and local work before Neon.
 * Implements the same DsorPort contract that native-neon will implement later,
 * so the contract and cross-tenant suites run unchanged against both.
 */
import { canonicalJson, sha256Hex } from "./canonical.ts";
import { multiplyMoney } from "../money.ts";
import type {
  ApplyReturnArgs,
  ApprovalDecision,
  AuditAppend,
  CorrectConfirmedBillArgs,
  DsorPort,
  FakeHook,
  NewCaseRecord,
  NewDecision,
  NewEvidence,
  PortSetup,
  PostConfirmedBillArgs,
  StockRead,
} from "./port.ts";
import { PortAccessError } from "./port.ts";
import type {
  ApprovalLinkRecord,
  AuditEntry,
  AuditKind,
  BillRecord,
  CaseRecord,
  CompanyRecord,
  CompanyStatus,
  ConsumeLinkResult,
  DecisionRecord,
  EvidenceRecord,
  IdempotencyClaim,
  IdempotencyOutcome,
  IdempotencyRecord,
  IntentRecord,
  IntentStatus,
  LinkedIdentity,
  MembershipRecord,
  PostingKind,
  PostingRecord,
  PostingResult,
  ProposalRecord,
  RefusalLogEntry,
  ReturnExecutionResult,
  StockRecord,
  StoreEvent,
  StoreSnapshot,
  TenantContext,
} from "./types.ts";

type CompanyData = {
  company: CompanyRecord | null;
  memberships: MembershipRecord[];
  stock: StockRecord[];
  bills: BillRecord[];
  postings: PostingRecord[];
  idempotency: IdempotencyRecord[];
  decisions: DecisionRecord[];
  intents: IntentRecord[];
  audit: AuditEntry[];
  evidence: EvidenceRecord[];
  cases: CaseRecord[];
  proposals: ProposalRecord[];
  links: ApprovalLinkRecord[];
  events: StoreEvent[];
  stockVersion: number;
};

export type FakeAdapterState = {
  companies: Record<string, CompanyData>;
  linkedNumbers: Record<string, LinkedIdentity>;
  refusals: RefusalLogEntry[];
  hooks: Record<string, FakeHook>;
  counters: { id: number };
};

/** Case records are never edited: one is superseded when a later record says so. */
function withDerivedStatus(cases: readonly CaseRecord[]): CaseRecord[] {
  const superseded = new Set(cases.map((record) => record.supersedesId));
  return cases.map((record) => (superseded.has(record.recordId) ? { ...record, status: "superseded" } : record));
}

function emptyCompanyData(): CompanyData {
  return {
    company: null,
    memberships: [],
    stock: [],
    bills: [],
    postings: [],
    idempotency: [],
    decisions: [],
    intents: [],
    audit: [],
    evidence: [],
    cases: [],
    proposals: [],
    links: [],
    events: [],
    stockVersion: 0,
  };
}

function emptyState(): FakeAdapterState {
  return { companies: {}, linkedNumbers: {}, refusals: [], hooks: {}, counters: { id: 0 } };
}

function normalizeCompanyData(raw: Partial<CompanyData> | undefined): CompanyData {
  return { ...emptyCompanyData(), ...(raw ?? {}) };
}

export type FakeAdapterOptions = {
  state?: FakeAdapterState;
  onPersist?: (state: FakeAdapterState) => void | Promise<void>;
};

export class FakeAdapter implements DsorPort {
  #state: FakeAdapterState;
  #onPersist: ((state: FakeAdapterState) => void | Promise<void>) | undefined;
  #pending: Promise<void> = Promise.resolve();

  constructor(options: FakeAdapterOptions = {}) {
    this.#onPersist = options.onPersist;
    if (options.state) {
      const cloned = structuredClone(options.state);
      const companies: Record<string, CompanyData> = {};
      for (const [id, data] of Object.entries(cloned.companies ?? {})) {
        companies[id] = normalizeCompanyData(data);
      }
      this.#state = {
        companies,
        linkedNumbers: cloned.linkedNumbers ?? {},
        refusals: cloned.refusals ?? [],
        hooks: cloned.hooks ?? {},
        counters: cloned.counters ?? { id: 0 },
      };
    } else {
      this.#state = emptyState();
    }
  }

  // ---------- test helpers (not part of DsorPort) ----------

  exportState(): FakeAdapterState {
    return structuredClone(this.#state);
  }

  async flush(): Promise<void> {
    await this.#pending;
  }

  #schedulePersist(): void {
    const persist = this.#onPersist;
    if (!persist) return;
    const snapshot = structuredClone(this.#state);
    this.#pending = Promise.resolve(persist(snapshot)).then(
      () => undefined,
      () => undefined,
    );
  }

  async #commit(): Promise<void> {
    const persist = this.#onPersist;
    if (!persist) return;
    const snapshot = structuredClone(this.#state);
    const p = Promise.resolve(persist(snapshot));
    this.#pending = p.then(
      () => undefined,
      () => undefined,
    );
    await p;
  }

  #companyData(companyId: string): CompanyData {
    let data = this.#state.companies[companyId];
    if (!data) {
      data = emptyCompanyData();
      this.#state.companies[companyId] = data;
    }
    return data;
  }

  #nextId(prefix: string): string {
    this.#state.counters.id += 1;
    return `${prefix}-${this.#state.counters.id}`;
  }

  seedCompany(setup: PortSetup): void {
    const data = this.#companyData(setup.companyId);
    if (data.company) {
      if (setup.name !== undefined) data.company.name = setup.name;
      if (setup.status !== undefined) data.company.status = setup.status;
      for (const shop of setup.shops) {
        if (!data.company.shops.some((s) => s.shopId === shop.shopId)) {
          data.company.shops.push({ shopId: shop.shopId, name: shop.name ?? shop.shopId });
        }
      }
    } else {
      data.company = {
        companyId: setup.companyId,
        name: setup.name ?? setup.companyId,
        status: setup.status ?? "active",
        shops: setup.shops.map((shop) => ({ shopId: shop.shopId, name: shop.name ?? shop.shopId })),
      };
    }
    for (const m of setup.memberships) {
      const existing = data.memberships.find((x) => x.subject === m.subject);
      const record: MembershipRecord = {
        companyId: setup.companyId,
        subject: m.subject,
        role: m.role,
        status: m.status ?? "active",
        shopIds: [...m.shopIds],
      };
      if (existing) {
        Object.assign(existing, record);
      } else {
        data.memberships.push(record);
      }
    }
    for (const link of setup.linkedNumbers) {
      this.#state.linkedNumbers[link.phone] = {
        companyId: setup.companyId,
        shopId: link.shopId,
        subject: link.subject,
      };
    }
    const now = Date.now();
    for (const row of setup.stock) {
      data.stock.push({
        stockId: this.#nextId("stock"),
        companyId: setup.companyId,
        shopId: row.shopId,
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: row.quantity,
        unitPricePkr: row.unitPricePkr,
        classification: row.classification ?? "saleable",
        sourceBillKey: row.sourceBillKey ?? null,
        sourceLineNo: null,
        updatedAt: now,
      });
    }
    data.stockVersion += 1;
    this.#schedulePersist();
  }

  updateMembership(
    companyId: string,
    subject: string,
    patch: Partial<Pick<MembershipRecord, "role" | "status" | "shopIds">>,
  ): void {
    const data = this.#state.companies[companyId];
    const membership = data?.memberships.find((m) => m.subject === subject);
    if (membership) {
      if (patch.role !== undefined) membership.role = patch.role;
      if (patch.status !== undefined) membership.status = patch.status;
      if (patch.shopIds !== undefined) membership.shopIds = [...patch.shopIds];
    }
    this.#schedulePersist();
  }

  setCompanyStatus(companyId: string, status: CompanyStatus): void {
    const company = this.#state.companies[companyId]?.company;
    if (company) company.status = status;
    this.#schedulePersist();
  }

  setHook(companyId: string, hook: FakeHook | null): void {
    if (hook === null) delete this.#state.hooks[companyId];
    else this.#state.hooks[companyId] = structuredClone(hook);
    this.#schedulePersist();
  }

  tamperAudit(companyId: string, seq: number): void {
    const data = this.#state.companies[companyId];
    const entry = data?.audit.find((e) => e.seq === seq);
    if (entry) entry.data = { tampered: true };
    this.#schedulePersist();
  }

  resetAll(): void {
    this.#state = emptyState();
    this.#schedulePersist();
  }

  // ---------- internals ----------

  #event(companyId: string, type: string, detail?: unknown): void {
    const data = this.#companyData(companyId);
    const event: StoreEvent = { seq: data.events.length + 1, type, at: Date.now() };
    if (detail !== undefined) event.detail = detail;
    data.events.push(event);
  }

  #hookBehaviour(companyId: string, op: FakeHook["op"]): FakeHook["behaviour"] | null {
    const hook = this.#state.hooks[companyId];
    if (!hook || hook.op !== op) return null;
    return hook.behaviour;
  }

  #requireTenant(ctx: TenantContext): CompanyData {
    const data = this.#state.companies[ctx.companyId];
    if (!data || !data.company) {
      throw new PortAccessError("FORBIDDEN", "Company not found for this caller");
    }
    if (!data.company.shops.some((s) => s.shopId === ctx.shopId)) {
      throw new PortAccessError("FORBIDDEN", "Shop does not belong to this company");
    }
    const membership = data.memberships.find((m) => m.subject === ctx.subject);
    if (!membership || membership.status !== "active") {
      throw new PortAccessError("FORBIDDEN", "Caller has no active membership");
    }
    if (membership.role !== ctx.role) {
      throw new PortAccessError("FORBIDDEN", "Caller role does not match membership");
    }
    if (!membership.shopIds.includes(ctx.shopId)) {
      throw new PortAccessError("FORBIDDEN", "Caller is not assigned to this shop");
    }
    return data;
  }

  async #appendAuditEntry(companyId: string, kind: AuditKind, at: number, data: unknown): Promise<AuditEntry> {
    const company = this.#companyData(companyId);
    const seq = company.audit.length + 1;
    const prevHash = company.audit.length === 0 ? "" : company.audit[company.audit.length - 1].hash;
    const hash = await sha256Hex(
      `${prevHash}:${canonicalJson({ seq, companyId, kind, at, data })}`,
    );
    const entry: AuditEntry = { seq, companyId, kind, at, prevHash, hash, data: structuredClone(data) };
    company.audit.push(entry);
    return entry;
  }

  // ---------- identity and authority ----------

  async resolveLinkedNumber(phoneNumber: string): Promise<LinkedIdentity | undefined> {
    const identity = this.#state.linkedNumbers[phoneNumber];
    return identity ? structuredClone(identity) : undefined;
  }

  async getCompany(companyId: string): Promise<CompanyRecord | undefined> {
    const company = this.#state.companies[companyId]?.company;
    return company ? structuredClone(company) : undefined;
  }

  async getMembership(companyId: string, subject: string): Promise<MembershipRecord | undefined> {
    const membership = this.#state.companies[companyId]?.memberships.find((m) => m.subject === subject);
    return membership ? structuredClone(membership) : undefined;
  }

  async listMemberships(companyId: string): Promise<MembershipRecord[]> {
    return structuredClone(this.#state.companies[companyId]?.memberships ?? []);
  }

  // ---------- ledger reads ----------

  async readStock(ctx: TenantContext): Promise<StockRead> {
    const data = this.#requireTenant(ctx);
    const items = data.stock
      .filter((s) => s.companyId === ctx.companyId && s.shopId === ctx.shopId)
      .map((s) => structuredClone(s));
    return {
      items,
      observedAt: Date.now(),
      version: `stock-v${data.stockVersion}`,
    };
  }

  async readBillByKey(ctx: TenantContext, billKey: string): Promise<BillRecord | undefined> {
    const data = this.#requireTenant(ctx);
    const bill = data.bills.find(
      (b) => b.companyId === ctx.companyId && b.shopId === ctx.shopId && b.billKey === billKey,
    );
    return bill ? structuredClone(bill) : undefined;
  }

  async readBillById(ctx: TenantContext, billId: string): Promise<BillRecord | undefined> {
    const data = this.#requireTenant(ctx);
    const bill = data.bills.find(
      (b) => b.companyId === ctx.companyId && b.shopId === ctx.shopId && b.billId === billId,
    );
    return bill ? structuredClone(bill) : undefined;
  }

  async findPostingByIntent(ctx: TenantContext, intentId: string): Promise<PostingRecord | undefined> {
    const data = this.#requireTenant(ctx);
    const posting = data.postings.find(
      (p) => p.companyId === ctx.companyId && p.shopId === ctx.shopId && p.intentId === intentId,
    );
    return posting ? structuredClone(posting) : undefined;
  }

  // ---------- ledger writes ----------

  async executePostConfirmedBill(ctx: TenantContext, args: PostConfirmedBillArgs): Promise<PostingRecord> {
    return this.#postBill("executePostConfirmedBill", ctx, args);
  }

  async executeCorrectConfirmedBill(ctx: TenantContext, args: CorrectConfirmedBillArgs): Promise<PostingRecord> {
    return this.#postBill("executeCorrectConfirmedBill", ctx, args);
  }

  async #postBill(
    op: "executePostConfirmedBill" | "executeCorrectConfirmedBill",
    ctx: TenantContext,
    args: PostConfirmedBillArgs,
  ): Promise<PostingRecord> {
    const data = this.#requireTenant(ctx);
    const behaviour = this.#hookBehaviour(ctx.companyId, op);
    if (behaviour === "throwBeforeWrite") {
      throw new Error("Fake adapter: simulated failure before ledger write");
    }
    const now = Date.now();
    this.#event(ctx.companyId, "ledger_write", {
      op,
      billKey: args.billKey,
      intentId: args.intentId,
    });

    const existing = data.bills.find(
      (b) => b.companyId === ctx.companyId && b.shopId === ctx.shopId && b.billKey === args.billKey,
    );
    const kind: PostingKind = existing ? "bill_correction" : "confirmed_bill";
    let bill: BillRecord;
    if (existing) {
      existing.revision += 1;
      existing.lastCorrectedOn = args.asOf;
      existing.lastCorrectedAt = now;
      existing.distributor = args.bill.distributor;
      existing.invoiceNumber = args.bill.invoiceNumber;
      existing.billDate = args.bill.billDate;
      existing.lines = structuredClone(args.bill.lines);
      existing.lastIntentId = args.intentId;
      existing.lastDecisionId = args.decisionId;
      existing.evidenceId = args.evidenceId;
      bill = existing;
    } else {
      bill = {
        billId: this.#nextId("bill"),
        companyId: ctx.companyId,
        shopId: ctx.shopId,
        billKey: args.billKey,
        distributor: args.bill.distributor,
        invoiceNumber: args.bill.invoiceNumber,
        billDate: args.bill.billDate,
        lines: structuredClone(args.bill.lines),
        revision: 1,
        recordedOn: args.asOf,
        recordedAt: now,
        lastIntentId: args.intentId,
        lastDecisionId: args.decisionId,
        evidenceId: args.evidenceId,
      };
      data.bills.push(bill);
    }

    data.stock = data.stock.filter(
      (s) => !(s.companyId === ctx.companyId && s.shopId === ctx.shopId && s.sourceBillKey === args.billKey),
    );
    const notForSaleLines: NonNullable<PostingResult["notForSaleLines"]> = [];
    for (const line of args.bill.lines) {
      const expired = line.expiry < args.asOf;
      data.stock.push({
        stockId: this.#nextId("stock"),
        companyId: ctx.companyId,
        shopId: ctx.shopId,
        medicine: line.medicine,
        batch: line.batch,
        expiry: line.expiry,
        quantity: line.quantity,
        unitPricePkr: line.unitPricePkr,
        classification: expired ? "expired_not_for_sale" : "saleable",
        sourceBillKey: args.billKey,
        sourceLineNo: line.lineNo,
        updatedAt: now,
      });
      if (expired) {
        notForSaleLines.push({
          medicine: line.medicine,
          batch: line.batch,
          expiry: line.expiry,
          quantity: line.quantity,
          unitPricePkr: line.unitPricePkr,
          lineValuePkr: multiplyMoney(line.unitPricePkr, line.quantity),
        });
      }
    }
    data.stockVersion += 1;
    const stockVersion = `stock-v${data.stockVersion}`;

    const postingId = this.#nextId("posting");
    const result: PostingResult = {
      postingId,
      intentId: args.intentId,
      kind,
      billKey: args.billKey,
      billId: bill.billId,
      revision: bill.revision,
      recordedOn: args.asOf,
      lines: structuredClone(args.bill.lines),
      notForSaleLines,
      stockVersion,
    };
    const posting: PostingRecord = {
      postingId,
      companyId: ctx.companyId,
      shopId: ctx.shopId,
      intentId: args.intentId,
      decisionId: args.decisionId,
      kind,
      billKey: args.billKey,
      at: now,
      payloadHash: await sha256Hex(canonicalJson({ billKey: args.billKey, bill: args.bill })),
      result,
    };
    data.postings.push(posting);
    await this.#appendAuditEntry(ctx.companyId, "ledger_write", now, {
      op,
      postingId,
      billId: bill.billId,
      billKey: args.billKey,
      revision: bill.revision,
    });
    await this.#commit();

    if (behaviour === "throwAfterWrite") {
      throw new Error("Fake adapter: simulated failure after ledger write");
    }
    if (behaviour === "blockAfterWrite") {
      await new Promise<never>(() => {});
    }
    return structuredClone(posting);
  }

  async executeApplyReturn(ctx: TenantContext, args: ApplyReturnArgs): Promise<ReturnExecutionResult> {
    const data = this.#requireTenant(ctx);
    const behaviour = this.#hookBehaviour(ctx.companyId, "executeApplyReturn");
    if (behaviour === "throwBeforeWrite") {
      throw new Error("Fake adapter: simulated failure before ledger write");
    }
    const now = Date.now();

    // Phase 1: check every line against a copy of available quantities.
    const available = new Map<string, number>();
    for (const row of data.stock) {
      if (row.companyId === ctx.companyId && row.shopId === ctx.shopId) {
        available.set(row.stockId, row.quantity);
      }
    }
    const allocations: Array<{ stockId: string; take: number }> = [];
    for (const line of args.lines) {
      const wantedBatch = line.batch.trim().toLowerCase();
      const candidates = data.stock
        .filter(
          (row) =>
            row.companyId === ctx.companyId &&
            row.shopId === ctx.shopId &&
            row.batch.trim().toLowerCase() === wantedBatch &&
            row.classification === "saleable" &&
            row.expiry >= args.asOf &&
            (line.medicine === undefined ||
              line.medicine === null ||
              row.medicine.trim().toLowerCase() === line.medicine.trim().toLowerCase()) &&
            (line.expiry === undefined || line.expiry === null || row.expiry === line.expiry),
        )
        .sort((a, b) => (a.expiry === b.expiry ? a.stockId.localeCompare(b.stockId) : a.expiry < b.expiry ? -1 : 1));
      const qtyAvailable = candidates.reduce((sum, row) => sum + (available.get(row.stockId) ?? 0), 0);
      if (candidates.length === 0 || qtyAvailable <= 0) {
        return { applied: false, reason: "not_in_saleable_stock" };
      }
      if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
        return { applied: false, reason: "insufficient_quantity", available: qtyAvailable };
      }
      if (line.quantity > qtyAvailable) {
        return { applied: false, reason: "insufficient_quantity", available: qtyAvailable };
      }
      let need = line.quantity;
      for (const row of candidates) {
        if (need <= 0) break;
        const left = available.get(row.stockId) ?? 0;
        if (left <= 0) continue;
        const take = Math.min(left, need);
        available.set(row.stockId, left - take);
        allocations.push({ stockId: row.stockId, take });
        need -= take;
      }
    }

    // Phase 2: apply.
    this.#event(ctx.companyId, "ledger_write", {
      op: "executeApplyReturn",
      intentId: args.intentId,
      returnId: args.returnId,
    });
    const removed: Array<{ medicine: string; batch: string; expiry: string; quantity: number }> = [];
    for (const alloc of allocations) {
      const row = data.stock.find((r) => r.stockId === alloc.stockId);
      if (!row) continue;
      row.quantity -= alloc.take;
      row.updatedAt = now;
      removed.push({ medicine: row.medicine, batch: row.batch, expiry: row.expiry, quantity: alloc.take });
    }
    data.stock = data.stock.filter((r) => r.quantity > 0);
    const remainingBatches = new Set(args.lines.map((l) => l.batch.trim().toLowerCase()));
    const remaining = data.stock
      .filter(
        (r) =>
          r.companyId === ctx.companyId &&
          r.shopId === ctx.shopId &&
          remainingBatches.has(r.batch.trim().toLowerCase()) &&
          r.quantity > 0,
      )
      .map((r) => ({ medicine: r.medicine, batch: r.batch, expiry: r.expiry, quantity: r.quantity }));
    data.stockVersion += 1;
    const stockVersion = `stock-v${data.stockVersion}`;

    const postingId = this.#nextId("posting");
    const result: PostingResult = {
      postingId,
      intentId: args.intentId,
      kind: "return",
      billKey: null,
      returnId: args.returnId,
      removed,
      remaining,
      stockVersion,
    };
    const posting: PostingRecord = {
      postingId,
      companyId: ctx.companyId,
      shopId: ctx.shopId,
      intentId: args.intentId,
      decisionId: args.decisionId,
      kind: "return",
      billKey: null,
      returnId: args.returnId,
      at: now,
      payloadHash: await sha256Hex(canonicalJson({ returnId: args.returnId, lines: args.lines, asOf: args.asOf })),
      result,
    };
    data.postings.push(posting);
    await this.#appendAuditEntry(ctx.companyId, "ledger_write", now, {
      op: "executeApplyReturn",
      postingId,
      returnId: args.returnId,
      removed,
    });
    await this.#commit();

    if (behaviour === "throwAfterWrite") {
      throw new Error("Fake adapter: simulated failure after ledger write");
    }
    if (behaviour === "blockAfterWrite") {
      await new Promise<never>(() => {});
    }
    return { applied: true, posting: structuredClone(posting) };
  }

  // ---------- idempotency ----------

  async claimIdempotency(
    companyId: string,
    claim: { key: string; op: string; payloadHash: string; now: number },
  ): Promise<IdempotencyClaim> {
    const data = this.#companyData(companyId);
    const existing = data.idempotency.find((r) => r.key === claim.key);
    if (existing) {
      if (existing.op !== claim.op || existing.payloadHash !== claim.payloadHash) {
        return { kind: "conflict", record: structuredClone(existing) };
      }
      return { kind: "replay", record: structuredClone(existing) };
    }
    const record: IdempotencyRecord = {
      companyId,
      key: claim.key,
      op: claim.op,
      payloadHash: claim.payloadHash,
      status: "in_flight",
      intentId: null,
      createdAt: claim.now,
    };
    data.idempotency.push(record);
    this.#event(companyId, "idempotency_claimed", { key: claim.key, op: claim.op });
    await this.#commit();
    return { kind: "claimed" };
  }

  async createIntentForClaim(companyId: string, intent: IntentRecord): Promise<void> {
    const data = this.#companyData(companyId);
    data.intents.push(structuredClone(intent));
    const claim = data.idempotency.find((r) => r.key === intent.idempotencyKey);
    if (claim) claim.intentId = intent.intentId;
    this.#event(companyId, "intent_created", { intentId: intent.intentId, op: intent.op });
    await this.#commit();
  }

  async updateIntent(
    companyId: string,
    intentId: string,
    patch: { status: IntentStatus; result?: unknown; errorCode?: string; now: number },
  ): Promise<IntentRecord> {
    const data = this.#companyData(companyId);
    const intent = data.intents.find((i) => i.companyId === companyId && i.intentId === intentId);
    if (!intent) throw new Error(`Intent not found: ${intentId}`);
    intent.status = patch.status;
    intent.updatedAt = patch.now;
    if (patch.result !== undefined) intent.result = structuredClone(patch.result);
    if (patch.errorCode !== undefined) intent.errorCode = patch.errorCode;
    this.#event(companyId, "intent_finalized", { intentId, status: intent.status });
    await this.#commit();
    return structuredClone(intent);
  }

  async completeIdempotency(
    companyId: string,
    key: string,
    outcome: IdempotencyOutcome,
    now: number,
  ): Promise<void> {
    const data = this.#companyData(companyId);
    const record = data.idempotency.find((r) => r.key === key);
    if (!record) throw new Error(`Idempotency record not found: ${key}`);
    record.status = "completed";
    record.completedAt = now;
    record.result = structuredClone(outcome);
    this.#event(companyId, "idempotency_completed", { key, ok: outcome.ok });
    await this.#commit();
  }

  async getIdempotency(companyId: string, key: string): Promise<IdempotencyRecord | undefined> {
    const record = this.#state.companies[companyId]?.idempotency.find((r) => r.key === key);
    return record ? structuredClone(record) : undefined;
  }

  async getIntent(companyId: string, intentId: string): Promise<IntentRecord | undefined> {
    const intent = this.#state.companies[companyId]?.intents.find((i) => i.intentId === intentId);
    return intent ? structuredClone(intent) : undefined;
  }

  // ---------- decisions, audit, evidence, case file ----------

  async appendDecision(decision: NewDecision): Promise<DecisionRecord> {
    const saved = await this.#addDecision(decision);
    await this.#commit();
    return structuredClone(saved);
  }

  async #addDecision(decision: NewDecision): Promise<DecisionRecord> {
    const data = this.#companyData(decision.companyId);
    const { decisionId: maybeId, at: maybeAt, ...rest } = decision;
    const decisionId = maybeId ?? this.#nextId("dec");
    const at = maybeAt ?? Date.now();
    const base = { ...rest, decisionId, at };
    const entry = await this.#appendAuditEntry(decision.companyId, "decision", at, base);
    const record: DecisionRecord = { ...base, auditSeq: entry.seq, hash: entry.hash };
    data.decisions.push(record);
    this.#event(decision.companyId, "decision_recorded", {
      decisionId,
      op: record.op,
      outcome: record.outcome,
    });
    return record;
  }

  async appendAudit(companyId: string, entry: AuditAppend): Promise<AuditEntry> {
    const record = await this.#appendAuditEntry(companyId, entry.kind, entry.at, entry.data);
    await this.#commit();
    return structuredClone(record);
  }

  async listAudit(companyId: string): Promise<AuditEntry[]> {
    return structuredClone(this.#state.companies[companyId]?.audit ?? []);
  }

  async verifyAuditChain(companyId: string): Promise<{ ok: boolean; brokenAtSeq?: number }> {
    const audit = this.#state.companies[companyId]?.audit ?? [];
    for (let i = 0; i < audit.length; i += 1) {
      const entry = audit[i];
      if (entry.seq !== i + 1) return { ok: false, brokenAtSeq: entry.seq };
      const expectedPrev = i === 0 ? "" : audit[i - 1].hash;
      if (entry.prevHash !== expectedPrev) return { ok: false, brokenAtSeq: entry.seq };
      const expected = await sha256Hex(
        `${entry.prevHash}:${canonicalJson({
          seq: entry.seq,
          companyId: entry.companyId,
          kind: entry.kind,
          at: entry.at,
          data: entry.data,
        })}`,
      );
      if (expected !== entry.hash) return { ok: false, brokenAtSeq: entry.seq };
    }
    return { ok: true };
  }

  async appendEvidence(evidence: NewEvidence): Promise<EvidenceRecord> {
    const saved = await this.#addEvidence(evidence);
    await this.#commit();
    return structuredClone(saved);
  }

  async #addEvidence(evidence: NewEvidence): Promise<EvidenceRecord> {
    const data = this.#companyData(evidence.companyId);
    const evidenceId = evidence.evidenceId ?? this.#nextId("ev");
    const createdAt = evidence.createdAt ?? Date.now();
    const record: EvidenceRecord = { ...evidence, evidenceId, createdAt };
    data.evidence.push(record);
    await this.#appendAuditEntry(evidence.companyId, "evidence", createdAt, {
      evidenceId,
      kind: record.kind,
      ref: record.ref,
      proposalId: record.proposalId,
    });
    return record;
  }

  async getEvidence(companyId: string, evidenceId: string): Promise<EvidenceRecord | undefined> {
    const record = this.#state.companies[companyId]?.evidence.find((e) => e.evidenceId === evidenceId);
    return record ? structuredClone(record) : undefined;
  }

  async listEvidence(companyId: string): Promise<EvidenceRecord[]> {
    return structuredClone(this.#state.companies[companyId]?.evidence ?? []);
  }

  async appendCaseRecord(record: NewCaseRecord): Promise<CaseRecord> {
    const saved = await this.#addCaseRecord(record);
    await this.#commit();
    return structuredClone(saved);
  }

  async #addCaseRecord(record: NewCaseRecord): Promise<CaseRecord> {
    const data = this.#companyData(record.companyId);
    const recordId = record.recordId ?? this.#nextId("rec");
    const recordedAt = record.recordedAt ?? Date.now();
    const full: CaseRecord = { ...record, recordId, recordedAt };
    data.cases.push(full);
    await this.#appendAuditEntry(record.companyId, "case_record", recordedAt, {
      recordId,
      caseId: full.caseId,
      type: full.type,
      origin: full.origin,
      status: full.status,
      supersedesId: full.supersedesId,
      evidenceId: full.evidenceId,
    });
    return full;
  }

  async listCaseRecords(companyId: string, filter?: { caseId?: string }): Promise<CaseRecord[]> {
    const cases = withDerivedStatus(this.#state.companies[companyId]?.cases ?? []);
    const filtered = filter?.caseId === undefined ? cases : cases.filter((c) => c.caseId === filter.caseId);
    return structuredClone(filtered);
  }

  // ---------- proposals and approval links ----------

  async saveProposal(proposal: ProposalRecord): Promise<void> {
    this.#putProposal(proposal);
    await this.#commit();
  }

  #putProposal(proposal: ProposalRecord): void {
    const data = this.#companyData(proposal.companyId);
    const index = data.proposals.findIndex((p) => p.proposalId === proposal.proposalId);
    if (index >= 0) data.proposals[index] = structuredClone(proposal);
    else data.proposals.push(structuredClone(proposal));
  }

  async getProposal(companyId: string, proposalId: string): Promise<ProposalRecord | undefined> {
    const proposal = this.#state.companies[companyId]?.proposals.find((p) => p.proposalId === proposalId);
    return proposal ? structuredClone(proposal) : undefined;
  }

  async listProposals(companyId: string): Promise<ProposalRecord[]> {
    return structuredClone(this.#state.companies[companyId]?.proposals ?? []);
  }

  async saveApprovalLink(link: ApprovalLinkRecord): Promise<void> {
    const data = this.#companyData(link.companyId);
    const index = data.links.findIndex((l) => l.linkId === link.linkId);
    if (index >= 0) data.links[index] = structuredClone(link);
    else data.links.push(structuredClone(link));
    await this.#commit();
  }

  async updateApprovalLink(
    companyId: string,
    linkId: string,
    patch: Partial<ApprovalLinkRecord>,
  ): Promise<void> {
    const data = this.#companyData(companyId);
    const link = data.links.find((l) => l.companyId === companyId && l.linkId === linkId);
    if (link) Object.assign(link, structuredClone(patch));
    await this.#commit();
  }

  async getApprovalLinkByHash(tokenHash: string): Promise<ApprovalLinkRecord | undefined> {
    for (const data of Object.values(this.#state.companies)) {
      const link = data.links.find((l) => l.tokenHash === tokenHash);
      if (link) return structuredClone(link);
    }
    return undefined;
  }

  async getApprovalLink(companyId: string, linkId: string): Promise<ApprovalLinkRecord | undefined> {
    const link = this.#state.companies[companyId]?.links.find((l) => l.linkId === linkId);
    return link ? structuredClone(link) : undefined;
  }

  async listApprovalLinks(companyId: string, proposalId: string): Promise<ApprovalLinkRecord[]> {
    const links = this.#state.companies[companyId]?.links ?? [];
    return structuredClone(links.filter((l) => l.proposalId === proposalId));
  }

  async saveApprovalDecision(companyId: string, linkId: string, approval: ApprovalDecision): Promise<ConsumeLinkResult> {
    const { now, usedFor, decision, evidence, cases, proposal } = approval;
    const link = this.#state.companies[companyId]?.links.find((l) => l.linkId === linkId);
    if (!link) return { kind: "not_found" };
    if (link.status === "used") return { kind: "already_used" };
    if (link.status === "revoked") return { kind: "revoked" };
    if (link.status === "expired" || now >= link.expiresAt) return { kind: "expired" };
    Object.assign(link, { status: "used", usedAt: now, usedFor });
    await this.#addDecision(decision);
    if (evidence !== null) await this.#addEvidence(evidence);
    for (const record of cases) await this.#addCaseRecord(record);
    this.#putProposal(proposal);
    await this.#commit();
    return { kind: "consumed", link: structuredClone(link) };
  }

  // ---------- refusals ----------

  async appendRefusal(entry: RefusalLogEntry): Promise<void> {
    this.#state.refusals.push(structuredClone(entry));
    await this.#commit();
  }

  async listRefusals(): Promise<RefusalLogEntry[]> {
    return structuredClone(this.#state.refusals);
  }

  // ---------- inspection ----------

  async snapshot(companyId: string): Promise<StoreSnapshot> {
    const data = this.#state.companies[companyId];
    const linkedNumbers: Record<string, LinkedIdentity> = {};
    for (const [phone, identity] of Object.entries(this.#state.linkedNumbers)) {
      if (identity.companyId === companyId) linkedNumbers[phone] = structuredClone(identity);
    }
    if (!data) {
      return {
        companyId,
        companies: [],
        memberships: [],
        linkedNumbers,
        stock: [],
        bills: [],
        postings: [],
        idempotency: [],
        decisions: [],
        intents: [],
        audit: [],
        evidence: [],
        cases: [],
        proposals: [],
        links: [],
        refusals: structuredClone(this.#state.refusals),
        events: [],
      };
    }
    return {
      companyId,
      companies: data.company ? [structuredClone(data.company)] : [],
      memberships: structuredClone(data.memberships),
      linkedNumbers,
      stock: structuredClone(data.stock),
      bills: structuredClone(data.bills),
      postings: structuredClone(data.postings),
      idempotency: structuredClone(data.idempotency),
      decisions: structuredClone(data.decisions),
      intents: structuredClone(data.intents),
      audit: structuredClone(data.audit),
      evidence: structuredClone(data.evidence),
      cases: structuredClone(withDerivedStatus(data.cases)),
      proposals: structuredClone(data.proposals),
      links: structuredClone(data.links),
      refusals: structuredClone(this.#state.refusals),
      events: structuredClone(data.events),
    };
  }
}
