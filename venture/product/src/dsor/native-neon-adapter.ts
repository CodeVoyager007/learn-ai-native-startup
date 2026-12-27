/**
 * Native Neon adapter for the DSoR port. All tenant tables use forced
 * row-level security keyed on the transaction-local setting app.company_id.
 * The same DsorPort contract and cross-tenant suite run against this adapter
 * and the in-memory fake adapter.
 */
import { neon } from "@neondatabase/serverless";
import { AS_LEDGER } from "../neon-roles.ts";
import { canonicalJson, sha256Hex } from "./canonical.ts";
import { multiplyMoney } from "../money.ts";
import type {
  ApplyReturnArgs,
  ApprovalDecision,
  AuditAppend,
  CorrectConfirmedBillArgs,
  DsorPort,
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
  Role,
  RuleCitation,
  StockClass,
  StockRecord,
  StoreEvent,
  StoreSnapshot,
  TenantContext,
  ConfirmedBillLine,
} from "./types.ts";

type SqlSpec = { text: string; params?: unknown[] };
type Row = Record<string, unknown>;
type NeonSql = ReturnType<typeof neon>;

export type NativeNeonAdapterOptions = {
  connectionString: string;
};

const STOCK_SELECT = `stock_id, company_id, shop_id, medicine, batch, expiry, quantity,
  unit_price_pkr, classification, source_bill_key, source_line_no, updated_at`;

const BILL_SELECT = `bill_id, company_id, shop_id, bill_key, distributor, invoice_number,
  bill_date, lines::text AS lines_json, revision, recorded_on, recorded_at,
  last_corrected_on, last_corrected_at, last_intent_id, last_decision_id, evidence_id`;

const POSTING_SELECT = `posting_id, company_id, shop_id, intent_id, decision_id, kind,
  bill_key, return_id, at, payload_hash, result::text AS result_json`;

const IDEMPOTENCY_SELECT = `company_id, key, op, payload_hash, status, intent_id,
  created_at, completed_at, result::text AS result_json`;

const INTENT_SELECT = `intent_id, company_id, shop_id, subject, op, proposal_id,
  decision_id, idempotency_key, payload_hash, status, created_at, updated_at,
  result::text AS result_json, error_code`;

const DECISION_SELECT = `decision_id, company_id, shop_id, subject, role, op, outcome,
  reason_code, reason, rule_citations::text AS rule_citations_json, proposal_id,
  idempotency_key, input_hash, at, audit_seq, hash`;

const EVIDENCE_SELECT = `evidence_id, company_id, shop_id, proposal_id, kind, ref,
  content_hash, summary::text AS summary_json, created_at`;

const CASE_SELECT = `record_id, case_id, company_id, shop_id, type, origin,
  data::text AS data_json,
  CASE WHEN EXISTS (SELECT 1 FROM case_records later
                     WHERE later.company_id = case_records.company_id
                       AND later.supersedes_id = case_records.record_id)
       THEN 'superseded' ELSE status END AS status,
  supersedes_id, occurred_at, recorded_at,
  ksor_versions::text AS ksor_versions_json, dsor_intent_id, dsor_decision_id, evidence_id`;

const AUDIT_SELECT = `seq, company_id, kind, at, prev_hash, hash, data::text AS data_json`;

function text(value: unknown): string {
  if (typeof value !== "string") throw new Error(`Expected string, got ${typeof value}`);
  return value;
}

function numberValue(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") return Number(value);
  throw new Error(`Expected number, got ${typeof value}`);
}

function nullableText(value: unknown): string | null {
  return value === null || value === undefined ? null : text(value);
}

function parseJson<T>(value: unknown): T {
  return JSON.parse(text(value)) as T;
}

function parseOptionalJson<T>(value: unknown): T | undefined {
  return value === null || value === undefined ? undefined : parseJson<T>(value);
}

const APPEND_TRIES = 12;
const DIVISION_BY_ZERO = "22012";

type AuditHead = { seq: number; prevHash: string };
/** One record, the statements that save it, and where the audit chain is after them. */
type Write<T> = { saved: T; specs: SqlSpec[]; head: AuditHead };
const nextHead = (entry: AuditEntry): AuditHead => ({ seq: entry.seq, prevHash: entry.hash });

export class NativeNeonAdapter implements DsorPort {
  readonly #sql: NeonSql;

  constructor(options: NativeNeonAdapterOptions) {
    if (!options.connectionString) throw new Error("NativeNeonAdapter needs a connection string");
    this.#sql = neon(options.connectionString);
  }

  // ---------- connection helpers ----------

  async #run(settings: Record<string, string>, specs: SqlSpec[]): Promise<Row[][]> {
    const entries = Object.entries(settings);
    const results = await this.#sql.transaction((txn) => {
      const queries = [txn.query(AS_LEDGER)];
      for (const [name, value] of entries) {
        queries.push(txn.query("select set_config($1::text, $2::text, true)", [name, value]));
      }
      for (const spec of specs) queries.push(txn.query(spec.text, spec.params ?? []));
      return queries;
    });
    return results.slice(entries.length + 1) as unknown as Row[][];
  }

  #tenantCheckSpecs(ctx: TenantContext): SqlSpec[] {
    return [
      {
        text: "select 1 as ok from companies where company_id = $1",
        params: [ctx.companyId],
      },
      {
        text: "select 1 as ok from company_shops where company_id = $1 and shop_id = $2",
        params: [ctx.companyId, ctx.shopId],
      },
      {
        text: `select role, status, shop_ids::text as shop_ids
                 from memberships where company_id = $1 and subject = $2`,
        params: [ctx.companyId, ctx.subject],
      },
    ];
  }

  #assertTenant(ctx: TenantContext, results: Row[][]): void {
    const [companyRows, shopRows, membershipRows] = results;
    if (!companyRows || companyRows.length === 0) {
      throw new PortAccessError("FORBIDDEN", "Company not found for this caller");
    }
    if (!shopRows || shopRows.length === 0) {
      throw new PortAccessError("FORBIDDEN", "Shop does not belong to this company");
    }
    const membership = membershipRows?.[0];
    if (!membership || text(membership.status) !== "active") {
      throw new PortAccessError("FORBIDDEN", "Caller has no active membership");
    }
    if (text(membership.role) !== ctx.role) {
      throw new PortAccessError("FORBIDDEN", "Caller role does not match membership");
    }
    const shopIds = parseJson<string[]>(membership.shop_ids);
    if (!shopIds.includes(ctx.shopId)) {
      throw new PortAccessError("FORBIDDEN", "Caller is not assigned to this shop");
    }
  }

  async #requireTenant(ctx: TenantContext): Promise<void> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, this.#tenantCheckSpecs(ctx));
    this.#assertTenant(ctx, results);
  }

  #eventSpec(companyId: string, type: string, detail: unknown, at: number): SqlSpec {
    return {
      text: `insert into events (company_id, seq, type, detail, at)
             values ($1, (select coalesce(max(seq), 0) + 1 from events where company_id = $1), $2, $3::jsonb, $4)`,
      params: [companyId, type, detail === undefined ? null : JSON.stringify(detail), at],
    };
  }

  /**
   * For writes that only add a record. Two at the same moment pick the same next number in the
   * company's audit chain, and Postgres refuses the later one whole, so nothing of it was saved
   * and it may run again. Any other error is passed on. Never use this for a stock or bill write.
   */
  async #appendInTurn<T>(append: () => Promise<T>): Promise<T> {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await append();
      } catch (error) {
        const { code, constraint } = error as { code?: string; constraint?: string };
        const numberTaken = code === "23505" && (constraint === "audit_log_pkey" || constraint === "events_pkey");
        if (!numberTaken || attempt === APPEND_TRIES) throw error;
        await new Promise((resolve) => setTimeout(resolve, Math.random() * 60 * attempt));
      }
    }
  }

  async #auditHead(companyId: string): Promise<{ seq: number; prevHash: string }> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select seq, hash from audit_log where company_id = $1 order by seq desc limit 1",
        params: [companyId],
      },
    ]);
    const last = rows[0];
    if (!last) return { seq: 0, prevHash: "" };
    return { seq: numberValue(last.seq), prevHash: text(last.hash) };
  }

  async #auditSpec(
    companyId: string,
    head: { seq: number; prevHash: string },
    kind: AuditKind,
    at: number,
    data: unknown,
  ): Promise<{ spec: SqlSpec; entry: AuditEntry }> {
    const seq = head.seq + 1;
    const storedData = data === undefined ? null : data;
    const hash = await sha256Hex(
      `${head.prevHash}:${canonicalJson({ seq, companyId, kind, at, data: storedData })}`,
    );
    const entry: AuditEntry = {
      seq,
      companyId,
      kind,
      at,
      prevHash: head.prevHash,
      hash,
      data: storedData,
    };
    return {
      spec: {
        text: `insert into audit_log (company_id, seq, kind, at, prev_hash, hash, data)
               values ($1, $2, $3, $4, $5, $6, $7::jsonb)`,
        params: [companyId, seq, kind, at, head.prevHash, hash, JSON.stringify(storedData)],
      },
      entry,
    };
  }

  // ---------- row mappers ----------

  #mapStock(row: Row): StockRecord {
    return {
      stockId: text(row.stock_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      medicine: text(row.medicine),
      batch: text(row.batch),
      expiry: text(row.expiry),
      quantity: numberValue(row.quantity),
      unitPricePkr: text(row.unit_price_pkr),
      classification: text(row.classification) as StockClass,
      sourceBillKey: nullableText(row.source_bill_key),
      sourceLineNo:
        row.source_line_no === null || row.source_line_no === undefined
          ? null
          : numberValue(row.source_line_no),
      updatedAt: numberValue(row.updated_at),
    };
  }

  #mapBill(row: Row): BillRecord {
    const bill: BillRecord = {
      billId: text(row.bill_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      billKey: text(row.bill_key),
      distributor: text(row.distributor),
      invoiceNumber: text(row.invoice_number),
      billDate: text(row.bill_date),
      lines: parseJson<ConfirmedBillLine[]>(row.lines_json),
      revision: numberValue(row.revision),
      recordedOn: text(row.recorded_on),
      recordedAt: numberValue(row.recorded_at),
      lastIntentId: text(row.last_intent_id),
      lastDecisionId: text(row.last_decision_id),
      evidenceId: nullableText(row.evidence_id),
    };
    if (row.last_corrected_on !== null && row.last_corrected_on !== undefined) {
      bill.lastCorrectedOn = text(row.last_corrected_on);
    }
    if (row.last_corrected_at !== null && row.last_corrected_at !== undefined) {
      bill.lastCorrectedAt = numberValue(row.last_corrected_at);
    }
    return bill;
  }

  #mapPosting(row: Row): PostingRecord {
    const posting: PostingRecord = {
      postingId: text(row.posting_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      intentId: text(row.intent_id),
      decisionId: text(row.decision_id),
      kind: text(row.kind) as PostingKind,
      billKey: nullableText(row.bill_key),
      at: numberValue(row.at),
      payloadHash: text(row.payload_hash),
      result: parseJson<PostingResult>(row.result_json),
    };
    if (row.return_id !== null && row.return_id !== undefined) {
      posting.returnId = text(row.return_id);
    }
    return posting;
  }

  #mapIdempotency(row: Row): IdempotencyRecord {
    const record: IdempotencyRecord = {
      companyId: text(row.company_id),
      key: text(row.key),
      op: text(row.op),
      payloadHash: text(row.payload_hash),
      status: text(row.status) as IdempotencyRecord["status"],
      intentId: nullableText(row.intent_id),
      createdAt: numberValue(row.created_at),
    };
    if (row.completed_at !== null && row.completed_at !== undefined) {
      record.completedAt = numberValue(row.completed_at);
    }
    const result = parseOptionalJson<IdempotencyOutcome>(row.result_json);
    if (result !== undefined) record.result = result;
    return record;
  }

  #mapIntent(row: Row): IntentRecord {
    const intent: IntentRecord = {
      intentId: text(row.intent_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      subject: text(row.subject),
      op: text(row.op),
      proposalId: nullableText(row.proposal_id),
      decisionId: text(row.decision_id),
      idempotencyKey: text(row.idempotency_key),
      payloadHash: text(row.payload_hash),
      status: text(row.status) as IntentStatus,
      createdAt: numberValue(row.created_at),
      updatedAt: numberValue(row.updated_at),
    };
    const result = parseOptionalJson<unknown>(row.result_json);
    if (result !== undefined) intent.result = result;
    if (row.error_code !== null && row.error_code !== undefined) {
      intent.errorCode = text(row.error_code);
    }
    return intent;
  }

  #mapDecision(row: Row): DecisionRecord {
    return {
      decisionId: text(row.decision_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      subject: text(row.subject),
      role: text(row.role) as Role,
      op: text(row.op),
      outcome: text(row.outcome) as DecisionRecord["outcome"],
      reasonCode: nullableText(row.reason_code),
      reason: nullableText(row.reason),
      ruleCitations: parseJson<RuleCitation[]>(row.rule_citations_json),
      proposalId: nullableText(row.proposal_id),
      idempotencyKey: nullableText(row.idempotency_key),
      inputHash: nullableText(row.input_hash),
      at: numberValue(row.at),
      auditSeq: numberValue(row.audit_seq),
      hash: text(row.hash),
    };
  }

  #mapAudit(row: Row): AuditEntry {
    return {
      seq: numberValue(row.seq),
      companyId: text(row.company_id),
      kind: text(row.kind) as AuditKind,
      at: numberValue(row.at),
      prevHash: text(row.prev_hash),
      hash: text(row.hash),
      data: parseJson<unknown>(row.data_json),
    };
  }

  #mapEvidence(row: Row): EvidenceRecord {
    const evidence: EvidenceRecord = {
      evidenceId: text(row.evidence_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      proposalId: nullableText(row.proposal_id),
      kind: text(row.kind) as EvidenceRecord["kind"],
      ref: text(row.ref),
      contentHash: text(row.content_hash),
      createdAt: numberValue(row.created_at),
    };
    const summary = parseOptionalJson<unknown>(row.summary_json);
    if (summary !== undefined) evidence.summary = summary;
    return evidence;
  }

  #mapCaseRecord(row: Row): CaseRecord {
    const data = parseOptionalJson<unknown>(row.data_json);
    return {
      recordId: text(row.record_id),
      caseId: text(row.case_id),
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      type: text(row.type) as CaseRecord["type"],
      origin: text(row.origin) as CaseRecord["origin"],
      data: data === undefined ? null : data,
      status: text(row.status) as CaseRecord["status"],
      supersedesId: nullableText(row.supersedes_id),
      occurredAt: text(row.occurred_at),
      recordedAt: numberValue(row.recorded_at),
      ksorVersions: parseJson<RuleCitation[]>(row.ksor_versions_json),
      dsorIntentId: nullableText(row.dsor_intent_id),
      dsorDecisionId: nullableText(row.dsor_decision_id),
      evidenceId: nullableText(row.evidence_id),
    };
  }

  #mapRefusal(row: Row): RefusalLogEntry {
    const entry: RefusalLogEntry = {
      at: numberValue(row.at),
      reason: text(row.reason),
      subjectRef: text(row.subject_ref),
    };
    if (row.detail !== null && row.detail !== undefined) entry.detail = text(row.detail);
    return entry;
  }

  #mapEvent(row: Row): StoreEvent {
    const event: StoreEvent = {
      seq: numberValue(row.seq),
      type: text(row.type),
      at: numberValue(row.at),
    };
    const detail = parseOptionalJson<unknown>(row.detail_json);
    if (detail !== undefined) event.detail = detail;
    return event;
  }

  // ---------- test and maintenance helpers (not part of DsorPort) ----------

  async seedCompany(setup: PortSetup): Promise<void> {
    const now = Date.now();
    const specs: SqlSpec[] = [
      {
        text: `insert into companies (company_id, name, status, stock_version)
               values ($1, coalesce($2::text, $1), coalesce($3::text, 'active'), 0)
               on conflict (company_id) do update set
                 name = case when $2::text is null then companies.name else excluded.name end,
                 status = case when $3::text is null then companies.status else excluded.status end`,
        params: [setup.companyId, setup.name ?? null, setup.status ?? null],
      },
    ];
    for (const shop of setup.shops) {
      specs.push({
        text: `insert into company_shops (company_id, shop_id, name)
               values ($1, $2, $3)
               on conflict (company_id, shop_id) do nothing`,
        params: [setup.companyId, shop.shopId, shop.name ?? shop.shopId],
      });
    }
    for (const membership of setup.memberships) {
      specs.push({
        text: `insert into memberships (company_id, subject, role, status, shop_ids)
               values ($1, $2, $3, $4, $5::jsonb)
               on conflict (company_id, subject) do update set
                 role = excluded.role,
                 status = excluded.status,
                 shop_ids = excluded.shop_ids`,
        params: [
          setup.companyId,
          membership.subject,
          membership.role,
          membership.status ?? "active",
          JSON.stringify(membership.shopIds),
        ],
      });
    }
    for (const link of setup.linkedNumbers) {
      specs.push({
        text: `insert into linked_numbers (phone, company_id, shop_id, subject)
               values ($1, $2, $3, $4)
               on conflict (phone) do update set
                 company_id = excluded.company_id,
                 shop_id = excluded.shop_id,
                 subject = excluded.subject`,
        params: [link.phone, setup.companyId, link.shopId, link.subject],
      });
    }
    for (const row of setup.stock) {
      specs.push({
        text: `insert into stock (stock_id, company_id, shop_id, medicine, batch, expiry,
                 quantity, unit_price_pkr, classification, source_bill_key, source_line_no, updated_at)
               values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, null, $11)`,
        params: [
          `stock-${crypto.randomUUID()}`,
          setup.companyId,
          row.shopId,
          row.medicine,
          row.batch,
          row.expiry,
          row.quantity,
          row.unitPricePkr,
          row.classification ?? "saleable",
          row.sourceBillKey ?? null,
          now,
        ],
      });
    }
    specs.push({
      text: "update companies set stock_version = stock_version + 1 where company_id = $1",
      params: [setup.companyId],
    });
    await this.#run({ "app.company_id": setup.companyId }, specs);
  }

  async updateMembership(
    companyId: string,
    subject: string,
    patch: Partial<Pick<MembershipRecord, "role" | "status" | "shopIds">>,
  ): Promise<void> {
    const membership = await this.getMembership(companyId, subject);
    if (!membership) return;
    const next: MembershipRecord = {
      ...membership,
      ...(patch.role !== undefined ? { role: patch.role } : {}),
      ...(patch.status !== undefined ? { status: patch.status } : {}),
      ...(patch.shopIds !== undefined ? { shopIds: [...patch.shopIds] } : {}),
    };
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `update memberships set role = $3, status = $4, shop_ids = $5::jsonb
               where company_id = $1 and subject = $2`,
        params: [companyId, subject, next.role, next.status, JSON.stringify(next.shopIds)],
      },
    ]);
  }

  async setCompanyStatus(companyId: string, status: CompanyStatus): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [
      {
        text: "update companies set status = $2 where company_id = $1",
        params: [companyId, status],
      },
    ]);
  }

  async tamperAudit(companyId: string, seq: number): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [
      {
        text: "update audit_log set data = $3::jsonb where company_id = $1 and seq = $2",
        params: [companyId, seq, JSON.stringify({ tampered: true })],
      },
    ]);
  }

  // ---------- identity and authority ----------

  async resolveLinkedNumber(phoneNumber: string): Promise<LinkedIdentity | undefined> {
    const [rows] = await this.#run(
      { "app.company_id": "", "app.lookup_phone": phoneNumber },
      [
        {
          text: "select company_id, shop_id, subject from linked_numbers where phone = $1",
          params: [phoneNumber],
        },
      ],
    );
    const row = rows[0];
    if (!row) return undefined;
    return {
      companyId: text(row.company_id),
      shopId: text(row.shop_id),
      subject: text(row.subject),
    };
  }

  async getCompany(companyId: string): Promise<CompanyRecord | undefined> {
    const [companyRows, shopRows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select company_id, name, status from companies where company_id = $1",
        params: [companyId],
      },
      {
        text: "select shop_id, name from company_shops where company_id = $1 order by ord",
        params: [companyId],
      },
    ]);
    const row = companyRows[0];
    if (!row) return undefined;
    return {
      companyId: text(row.company_id),
      name: text(row.name),
      status: text(row.status) as CompanyStatus,
      shops: shopRows.map((shop) => ({ shopId: text(shop.shop_id), name: text(shop.name) })),
    };
  }

  async getMembership(companyId: string, subject: string): Promise<MembershipRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select company_id, subject, role, status, shop_ids::text AS shop_ids
                 from memberships where company_id = $1 and subject = $2`,
        params: [companyId, subject],
      },
    ]);
    return rows[0] ? this.#mapMembership(rows[0]) : undefined;
  }

  async listMemberships(companyId: string): Promise<MembershipRecord[]> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select company_id, subject, role, status, shop_ids::text AS shop_ids
                 from memberships where company_id = $1 order by ord`,
        params: [companyId],
      },
    ]);
    return rows.map((row) => this.#mapMembership(row));
  }

  #mapMembership(row: Row): MembershipRecord {
    return {
      companyId: text(row.company_id),
      subject: text(row.subject),
      role: text(row.role) as Role,
      status: text(row.status) as MembershipRecord["status"],
      shopIds: parseJson<string[]>(row.shop_ids),
    };
  }

  // ---------- ledger reads ----------

  async readStock(ctx: TenantContext): Promise<StockRead> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select ${STOCK_SELECT} from stock
                where company_id = $1 and shop_id = $2 order by ord`,
        params: [ctx.companyId, ctx.shopId],
      },
      {
        text: "select stock_version from companies where company_id = $1",
        params: [ctx.companyId],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const items = results[3].map((row) => this.#mapStock(row));
    const version = numberValue(results[4][0]?.stock_version);
    return { items, observedAt: Date.now(), version: `stock-v${version}` };
  }

  async readBillByKey(ctx: TenantContext, billKey: string): Promise<BillRecord | undefined> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select ${BILL_SELECT} from bills
                where company_id = $1 and shop_id = $2 and bill_key = $3`,
        params: [ctx.companyId, ctx.shopId, billKey],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const row = results[3][0];
    return row ? this.#mapBill(row) : undefined;
  }

  async readBillById(ctx: TenantContext, billId: string): Promise<BillRecord | undefined> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select ${BILL_SELECT} from bills
                where company_id = $1 and shop_id = $2 and bill_id = $3`,
        params: [ctx.companyId, ctx.shopId, billId],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const row = results[3][0];
    return row ? this.#mapBill(row) : undefined;
  }

  async findPostingByIntent(ctx: TenantContext, intentId: string): Promise<PostingRecord | undefined> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select ${POSTING_SELECT} from postings
                where company_id = $1 and shop_id = $2 and intent_id = $3
                order by ord limit 1`,
        params: [ctx.companyId, ctx.shopId, intentId],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const row = results[3][0];
    return row ? this.#mapPosting(row) : undefined;
  }

  // ---------- ledger writes ----------

  async executePostConfirmedBill(ctx: TenantContext, args: PostConfirmedBillArgs): Promise<PostingRecord> {
    return this.#postBill("executePostConfirmedBill", ctx, args);
  }

  async executeCorrectConfirmedBill(
    ctx: TenantContext,
    args: CorrectConfirmedBillArgs,
  ): Promise<PostingRecord> {
    return this.#postBill("executeCorrectConfirmedBill", ctx, args);
  }

  async #postBill(
    op: "executePostConfirmedBill" | "executeCorrectConfirmedBill",
    ctx: TenantContext,
    args: PostConfirmedBillArgs,
  ): Promise<PostingRecord> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select bill_id, revision from bills
                where company_id = $1 and shop_id = $2 and bill_key = $3`,
        params: [ctx.companyId, ctx.shopId, args.billKey],
      },
      {
        text: "select stock_version from companies where company_id = $1",
        params: [ctx.companyId],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const existing = results[3][0];
    const previousStockVersion = numberValue(results[4][0]?.stock_version);
    const now = Date.now();
    const billId = existing ? text(existing.bill_id) : `bill-${crypto.randomUUID()}`;
    const kind: PostingKind = existing ? "bill_correction" : "confirmed_bill";
    const revision = existing ? numberValue(existing.revision) + 1 : 1;
    const notForSaleLines: NonNullable<PostingResult["notForSaleLines"]> = [];
    const stockRows: Array<{
      stockId: string;
      line: ConfirmedBillLine;
      classification: StockClass;
    }> = [];
    for (const line of args.bill.lines) {
      const expired = line.expiry < args.asOf;
      const classification: StockClass = expired ? "expired_not_for_sale" : "saleable";
      stockRows.push({
        stockId: `stock-${crypto.randomUUID()}`,
        line,
        classification,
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
    const nextStockVersion = previousStockVersion + 1;
    const stockVersion = `stock-v${nextStockVersion}`;
    const postingId = `posting-${crypto.randomUUID()}`;
    const linesCopy = structuredClone(args.bill.lines);
    const result: PostingResult = {
      postingId,
      intentId: args.intentId,
      kind,
      billKey: args.billKey,
      billId,
      revision,
      recordedOn: args.asOf,
      lines: linesCopy,
      notForSaleLines,
      stockVersion,
    };
    const payloadHash = await sha256Hex(canonicalJson({ billKey: args.billKey, bill: args.bill }));
    const head = await this.#auditHead(ctx.companyId);
    const audit = await this.#auditSpec(ctx.companyId, head, "ledger_write", now, {
      op,
      postingId,
      billId,
      billKey: args.billKey,
      revision,
    });
    const specs: SqlSpec[] = [
      this.#eventSpec(
        ctx.companyId,
        "ledger_write",
        { op, billKey: args.billKey, intentId: args.intentId },
        now,
      ),
    ];
    if (existing) {
      specs.push({
        text: `update bills set revision = $1, last_corrected_on = $2, last_corrected_at = $3,
                 distributor = $4, invoice_number = $5, bill_date = $6, lines = $7::jsonb,
                 last_intent_id = $8, last_decision_id = $9, evidence_id = $10
               where company_id = $11 and shop_id = $12 and bill_key = $13`,
        params: [
          revision,
          args.asOf,
          now,
          args.bill.distributor,
          args.bill.invoiceNumber,
          args.bill.billDate,
          JSON.stringify(args.bill.lines),
          args.intentId,
          args.decisionId,
          args.evidenceId,
          ctx.companyId,
          ctx.shopId,
          args.billKey,
        ],
      });
    } else {
      specs.push({
        text: `insert into bills (bill_id, company_id, shop_id, bill_key, distributor,
                 invoice_number, bill_date, lines, revision, recorded_on, recorded_at,
                 last_corrected_on, last_corrected_at, last_intent_id, last_decision_id, evidence_id)
               values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11, null, null, $12, $13, $14)`,
        params: [
          billId,
          ctx.companyId,
          ctx.shopId,
          args.billKey,
          args.bill.distributor,
          args.bill.invoiceNumber,
          args.bill.billDate,
          JSON.stringify(args.bill.lines),
          revision,
          args.asOf,
          now,
          args.intentId,
          args.decisionId,
          args.evidenceId,
        ],
      });
    }
    specs.push({
      text: "delete from stock where company_id = $1 and shop_id = $2 and source_bill_key = $3",
      params: [ctx.companyId, ctx.shopId, args.billKey],
    });
    if (stockRows.length > 0) {
      const placeholders: string[] = [];
      const params: unknown[] = [];
      for (const row of stockRows) {
        const base = params.length;
        placeholders.push(
          `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}, $${base + 7}, $${base + 8}, $${base + 9}, $${base + 10}, $${base + 11}, $${base + 12})`,
        );
        params.push(
          row.stockId,
          ctx.companyId,
          ctx.shopId,
          row.line.medicine,
          row.line.batch,
          row.line.expiry,
          row.line.quantity,
          row.line.unitPricePkr,
          row.classification,
          args.billKey,
          row.line.lineNo,
          now,
        );
      }
      specs.push({
        text: `insert into stock (stock_id, company_id, shop_id, medicine, batch, expiry,
                 quantity, unit_price_pkr, classification, source_bill_key, source_line_no, updated_at)
               values ${placeholders.join(", ")}`,
        params,
      });
    }
    specs.push({
      text: "update companies set stock_version = stock_version + 1 where company_id = $1",
      params: [ctx.companyId],
    });
    specs.push({
      text: `insert into postings (posting_id, company_id, shop_id, intent_id, decision_id,
               kind, bill_key, return_id, at, payload_hash, result)
             values ($1, $2, $3, $4, $5, $6, $7, null, $8, $9, $10::jsonb)`,
      params: [
        postingId,
        ctx.companyId,
        ctx.shopId,
        args.intentId,
        args.decisionId,
        kind,
        args.billKey,
        now,
        payloadHash,
        JSON.stringify(result),
      ],
    });
    specs.push(audit.spec);
    await this.#run({ "app.company_id": ctx.companyId }, specs);
    const posting: PostingRecord = {
      postingId,
      companyId: ctx.companyId,
      shopId: ctx.shopId,
      intentId: args.intentId,
      decisionId: args.decisionId,
      kind,
      billKey: args.billKey,
      at: now,
      payloadHash,
      result,
    };
    return posting;
  }

  async executeApplyReturn(ctx: TenantContext, args: ApplyReturnArgs): Promise<ReturnExecutionResult> {
    const results = await this.#run({ "app.company_id": ctx.companyId }, [
      ...this.#tenantCheckSpecs(ctx),
      {
        text: `select ${STOCK_SELECT} from stock
                where company_id = $1 and shop_id = $2 order by ord`,
        params: [ctx.companyId, ctx.shopId],
      },
      {
        text: "select stock_version from companies where company_id = $1",
        params: [ctx.companyId],
      },
    ]);
    this.#assertTenant(ctx, results.slice(0, 3));
    const stock = results[3].map((row) => this.#mapStock(row));
    const previousStockVersion = numberValue(results[4][0]?.stock_version);

    const available = new Map<string, number>();
    for (const row of stock) available.set(row.stockId, row.quantity);
    const allocations: Array<{ stockId: string; take: number }> = [];
    for (const line of args.lines) {
      const wantedBatch = line.batch.trim().toLowerCase();
      const candidates = stock
        .filter(
          (row) =>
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

    const now = Date.now();
    const removed: Array<{ medicine: string; batch: string; expiry: string; quantity: number }> = [];
    const remainingQty = new Map<string, number>();
    for (const row of stock) remainingQty.set(row.stockId, row.quantity);
    for (const alloc of allocations) {
      const row = stock.find((item) => item.stockId === alloc.stockId);
      if (!row) continue;
      remainingQty.set(alloc.stockId, (remainingQty.get(alloc.stockId) ?? 0) - alloc.take);
      removed.push({
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: alloc.take,
      });
    }
    const remainingBatches = new Set(args.lines.map((line) => line.batch.trim().toLowerCase()));
    const remaining = stock
      .filter(
        (row) =>
          remainingBatches.has(row.batch.trim().toLowerCase()) &&
          (remainingQty.get(row.stockId) ?? 0) > 0,
      )
      .map((row) => ({
        medicine: row.medicine,
        batch: row.batch,
        expiry: row.expiry,
        quantity: remainingQty.get(row.stockId) ?? 0,
      }));

    const nextStockVersion = previousStockVersion + 1;
    const stockVersion = `stock-v${nextStockVersion}`;
    const postingId = `posting-${crypto.randomUUID()}`;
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
    const payloadHash = await sha256Hex(
      canonicalJson({ returnId: args.returnId, lines: args.lines, asOf: args.asOf }),
    );
    const head = await this.#auditHead(ctx.companyId);
    const audit = await this.#auditSpec(ctx.companyId, head, "ledger_write", now, {
      op: "executeApplyReturn",
      postingId,
      returnId: args.returnId,
      removed,
    });
    const specs: SqlSpec[] = [
      this.#eventSpec(
        ctx.companyId,
        "ledger_write",
        { op: "executeApplyReturn", intentId: args.intentId, returnId: args.returnId },
        now,
      ),
    ];
    for (const alloc of allocations) {
      specs.push({
        text: `update stock set quantity = quantity - $1, updated_at = $2
               where company_id = $3 and shop_id = $4 and stock_id = $5`,
        params: [alloc.take, now, ctx.companyId, ctx.shopId, alloc.stockId],
      });
    }
    specs.push({
      text: "delete from stock where company_id = $1 and shop_id = $2 and quantity <= 0",
      params: [ctx.companyId, ctx.shopId],
    });
    specs.push({
      text: "update companies set stock_version = stock_version + 1 where company_id = $1",
      params: [ctx.companyId],
    });
    specs.push({
      text: `insert into postings (posting_id, company_id, shop_id, intent_id, decision_id,
               kind, bill_key, return_id, at, payload_hash, result)
             values ($1, $2, $3, $4, $5, 'return', null, $6, $7, $8, $9::jsonb)`,
      params: [
        postingId,
        ctx.companyId,
        ctx.shopId,
        args.intentId,
        args.decisionId,
        args.returnId,
        now,
        payloadHash,
        JSON.stringify(result),
      ],
    });
    specs.push(audit.spec);
    await this.#run({ "app.company_id": ctx.companyId }, specs);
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
      payloadHash,
      result,
    };
    return { applied: true, posting };
  }

  // ---------- idempotency ----------

  async claimIdempotency(
    companyId: string,
    claim: { key: string; op: string; payloadHash: string; now: number },
  ): Promise<IdempotencyClaim> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${IDEMPOTENCY_SELECT} from idempotency where company_id = $1 and key = $2`,
        params: [companyId, claim.key],
      },
    ]);
    const existingRow = rows[0];
    if (existingRow) {
      const record = this.#mapIdempotency(existingRow);
      if (record.op !== claim.op || record.payloadHash !== claim.payloadHash) {
        return { kind: "conflict", record };
      }
      return { kind: "replay", record };
    }
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `insert into idempotency (company_id, key, op, payload_hash, status, intent_id, created_at, completed_at, result)
               values ($1, $2, $3, $4, 'in_flight', null, $5, null, null)`,
        params: [companyId, claim.key, claim.op, claim.payloadHash, claim.now],
      },
      this.#eventSpec(companyId, "idempotency_claimed", { key: claim.key, op: claim.op }, Date.now()),
    ]);
    return { kind: "claimed" };
  }

  async createIntentForClaim(companyId: string, intent: IntentRecord): Promise<void> {
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `insert into intents (intent_id, company_id, shop_id, subject, op, proposal_id,
                 decision_id, idempotency_key, payload_hash, status, created_at, updated_at, result, error_code)
               values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::jsonb, $14)`,
        params: [
          intent.intentId,
          intent.companyId,
          intent.shopId,
          intent.subject,
          intent.op,
          intent.proposalId,
          intent.decisionId,
          intent.idempotencyKey,
          intent.payloadHash,
          intent.status,
          intent.createdAt,
          intent.updatedAt,
          intent.result === undefined ? null : JSON.stringify(intent.result),
          intent.errorCode === undefined ? null : intent.errorCode,
        ],
      },
      {
        text: "update idempotency set intent_id = $3 where company_id = $1 and key = $2",
        params: [companyId, intent.idempotencyKey, intent.intentId],
      },
      this.#eventSpec(companyId, "intent_created", { intentId: intent.intentId, op: intent.op }, Date.now()),
    ]);
  }

  async updateIntent(
    companyId: string,
    intentId: string,
    patch: { status: IntentStatus; result?: unknown; errorCode?: string; now: number },
  ): Promise<IntentRecord> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${INTENT_SELECT} from intents where company_id = $1 and intent_id = $2`,
        params: [companyId, intentId],
      },
    ]);
    const row = rows[0];
    if (!row) throw new Error(`Intent not found: ${intentId}`);
    const existing = this.#mapIntent(row);
    const updated: IntentRecord = { ...existing, status: patch.status, updatedAt: patch.now };
    if (patch.result !== undefined) updated.result = structuredClone(patch.result);
    if (patch.errorCode !== undefined) updated.errorCode = patch.errorCode;
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `update intents set status = $3, updated_at = $4, result = $5::jsonb, error_code = $6
               where company_id = $1 and intent_id = $2`,
        params: [
          companyId,
          intentId,
          updated.status,
          updated.updatedAt,
          updated.result === undefined ? null : JSON.stringify(updated.result),
          updated.errorCode === undefined ? null : updated.errorCode,
        ],
      },
      this.#eventSpec(companyId, "intent_finalized", { intentId, status: updated.status }, Date.now()),
    ]);
    return updated;
  }

  async completeIdempotency(
    companyId: string,
    key: string,
    outcome: IdempotencyOutcome,
    now: number,
  ): Promise<void> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select 1 as ok from idempotency where company_id = $1 and key = $2",
        params: [companyId, key],
      },
    ]);
    if (!rows[0]) throw new Error(`Idempotency record not found: ${key}`);
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `update idempotency set status = 'completed', completed_at = $3, result = $4::jsonb
               where company_id = $1 and key = $2`,
        params: [companyId, key, now, JSON.stringify(outcome)],
      },
      this.#eventSpec(
        companyId,
        "idempotency_completed",
        { key, ok: outcome.ok },
        Date.now(),
      ),
    ]);
  }

  async getIdempotency(companyId: string, key: string): Promise<IdempotencyRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${IDEMPOTENCY_SELECT} from idempotency where company_id = $1 and key = $2`,
        params: [companyId, key],
      },
    ]);
    return rows[0] ? this.#mapIdempotency(rows[0]) : undefined;
  }

  async getIntent(companyId: string, intentId: string): Promise<IntentRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${INTENT_SELECT} from intents where company_id = $1 and intent_id = $2`,
        params: [companyId, intentId],
      },
    ]);
    return rows[0] ? this.#mapIntent(rows[0]) : undefined;
  }

  // ---------- decisions, audit, evidence, case file ----------

  async appendDecision(decision: NewDecision): Promise<DecisionRecord> {
    return this.#appendInTurn(async () => {
      const { saved, specs } = await this.#decisionWrite(decision, await this.#auditHead(decision.companyId));
      await this.#run({ "app.company_id": decision.companyId }, specs);
      return saved;
    });
  }

  async #decisionWrite(decision: NewDecision, head: AuditHead): Promise<Write<DecisionRecord>> {
    const { decisionId: maybeId, at: maybeAt, ...rest } = decision;
    const decisionId = maybeId ?? `dec-${crypto.randomUUID()}`;
    const at = maybeAt ?? Date.now();
    const base = { ...rest, decisionId, at };
    const audit = await this.#auditSpec(decision.companyId, head, "decision", at, base);
    const record: DecisionRecord = { ...base, auditSeq: audit.entry.seq, hash: audit.entry.hash };
    const specs = [
      audit.spec,
      {
        text: `insert into decisions (decision_id, company_id, shop_id, subject, role, op,
                 outcome, reason_code, reason, rule_citations, proposal_id, idempotency_key,
                 input_hash, at, audit_seq, hash)
               values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13, $14, $15, $16)`,
        params: [
          decisionId,
          decision.companyId,
          decision.shopId,
          decision.subject,
          decision.role,
          decision.op,
          decision.outcome,
          decision.reasonCode ?? null,
          decision.reason ?? null,
          JSON.stringify(decision.ruleCitations),
          decision.proposalId ?? null,
          decision.idempotencyKey ?? null,
          decision.inputHash ?? null,
          at,
          audit.entry.seq,
          audit.entry.hash,
        ],
      },
      this.#eventSpec(
        decision.companyId,
        "decision_recorded",
        { decisionId, op: record.op, outcome: record.outcome },
        Date.now(),
      ),
    ];
    return { saved: record, specs, head: nextHead(audit.entry) };
  }

  async appendAudit(companyId: string, entry: AuditAppend): Promise<AuditEntry> {
    return this.#appendInTurn(async () => {
      const head = await this.#auditHead(companyId);
      const audit = await this.#auditSpec(companyId, head, entry.kind, entry.at, entry.data);
      await this.#run({ "app.company_id": companyId }, [audit.spec]);
      return audit.entry;
    });
  }

  async listAudit(companyId: string): Promise<AuditEntry[]> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${AUDIT_SELECT} from audit_log where company_id = $1 order by seq`,
        params: [companyId],
      },
    ]);
    return rows.map((row) => this.#mapAudit(row));
  }

  async verifyAuditChain(companyId: string): Promise<{ ok: boolean; brokenAtSeq?: number }> {
    const audit = await this.listAudit(companyId);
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
    return this.#appendInTurn(async () => {
      const { saved, specs } = await this.#evidenceWrite(evidence, await this.#auditHead(evidence.companyId));
      await this.#run({ "app.company_id": evidence.companyId }, specs);
      return saved;
    });
  }

  async #evidenceWrite(evidence: NewEvidence, head: AuditHead): Promise<Write<EvidenceRecord>> {
    const evidenceId = evidence.evidenceId ?? `ev-${crypto.randomUUID()}`;
    const createdAt = evidence.createdAt ?? Date.now();
    const record: EvidenceRecord = {
      evidenceId,
      companyId: evidence.companyId,
      shopId: evidence.shopId,
      proposalId: evidence.proposalId,
      kind: evidence.kind,
      ref: evidence.ref,
      contentHash: evidence.contentHash,
      createdAt,
    };
    if (evidence.summary !== undefined) record.summary = structuredClone(evidence.summary);
    const audit = await this.#auditSpec(evidence.companyId, head, "evidence", createdAt, {
      evidenceId,
      kind: record.kind,
      ref: record.ref,
      proposalId: record.proposalId,
    });
    const specs = [
      {
        text: `insert into evidence (evidence_id, company_id, shop_id, proposal_id, kind,
                 ref, content_hash, summary, created_at)
               values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9)`,
        params: [
          evidenceId,
          evidence.companyId,
          evidence.shopId,
          evidence.proposalId ?? null,
          evidence.kind,
          evidence.ref,
          evidence.contentHash,
          evidence.summary === undefined ? null : JSON.stringify(evidence.summary),
          createdAt,
        ],
      },
      audit.spec,
    ];
    return { saved: record, specs, head: nextHead(audit.entry) };
  }

  async getEvidence(companyId: string, evidenceId: string): Promise<EvidenceRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${EVIDENCE_SELECT} from evidence where company_id = $1 and evidence_id = $2`,
        params: [companyId, evidenceId],
      },
    ]);
    return rows[0] ? this.#mapEvidence(rows[0]) : undefined;
  }

  async listEvidence(companyId: string): Promise<EvidenceRecord[]> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${EVIDENCE_SELECT} from evidence where company_id = $1 order by ord`,
        params: [companyId],
      },
    ]);
    return rows.map((row) => this.#mapEvidence(row));
  }

  async appendCaseRecord(record: NewCaseRecord): Promise<CaseRecord> {
    return this.#appendInTurn(async () => {
      const { saved, specs } = await this.#caseWrite(record, await this.#auditHead(record.companyId));
      await this.#run({ "app.company_id": record.companyId }, specs);
      return saved;
    });
  }

  async #caseWrite(record: NewCaseRecord, head: AuditHead): Promise<Write<CaseRecord>> {
    const recordId = record.recordId ?? `rec-${crypto.randomUUID()}`;
    const recordedAt = record.recordedAt ?? Date.now();
    const full: CaseRecord = { ...record, recordId, recordedAt };
    const audit = await this.#auditSpec(record.companyId, head, "case_record", recordedAt, {
      recordId,
      caseId: full.caseId,
      type: full.type,
      origin: full.origin,
      status: full.status,
      supersedesId: full.supersedesId,
      evidenceId: full.evidenceId,
    });
    const specs = [
      {
        text: `insert into case_records (record_id, case_id, company_id, shop_id, type, origin,
                 data, status, supersedes_id, occurred_at, recorded_at, ksor_versions,
                 dsor_intent_id, dsor_decision_id, evidence_id)
               values ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, $10, $11, $12::jsonb, $13, $14, $15)`,
        params: [
          recordId,
          full.caseId,
          full.companyId,
          full.shopId,
          full.type,
          full.origin,
          full.data === undefined ? null : JSON.stringify(full.data),
          full.status,
          full.supersedesId ?? null,
          full.occurredAt,
          recordedAt,
          JSON.stringify(full.ksorVersions ?? []),
          full.dsorIntentId ?? null,
          full.dsorDecisionId ?? null,
          full.evidenceId ?? null,
        ],
      },
      audit.spec,
    ];
    return { saved: full, specs, head: nextHead(audit.entry) };
  }

  async listCaseRecords(companyId: string, filter?: { caseId?: string }): Promise<CaseRecord[]> {
    const params: unknown[] = [companyId];
    let where = "company_id = $1";
    if (filter?.caseId !== undefined) {
      params.push(filter.caseId);
      where += ` and case_id = $${params.length}`;
    }
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select ${CASE_SELECT} from case_records where ${where} order by ord`,
        params,
      },
    ]);
    return rows.map((row) => this.#mapCaseRecord(row));
  }

  // ---------- proposals and approval links ----------

  async saveProposal(proposal: ProposalRecord): Promise<void> {
    await this.#run({ "app.company_id": proposal.companyId }, [this.#proposalSpec(proposal)]);
  }

  #proposalSpec(proposal: ProposalRecord): SqlSpec {
    return {
      text: `insert into proposals (proposal_id, company_id, shop_id, record)
             values ($1, $2, $3, $4::jsonb)
             on conflict (proposal_id) do update set
               company_id = excluded.company_id,
               shop_id = excluded.shop_id,
               record = excluded.record`,
      params: [proposal.proposalId, proposal.companyId, proposal.shopId, JSON.stringify(proposal)],
    };
  }

  async getProposal(companyId: string, proposalId: string): Promise<ProposalRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select record::text AS record_json from proposals where company_id = $1 and proposal_id = $2",
        params: [companyId, proposalId],
      },
    ]);
    return rows[0] ? parseJson<ProposalRecord>(rows[0].record_json) : undefined;
  }

  async listProposals(companyId: string): Promise<ProposalRecord[]> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select record::text AS record_json from proposals where company_id = $1 order by ord",
        params: [companyId],
      },
    ]);
    return rows.map((row) => parseJson<ProposalRecord>(row.record_json));
  }

  async saveApprovalLink(link: ApprovalLinkRecord): Promise<void> {
    await this.#run({ "app.company_id": link.companyId }, [
      {
        text: `insert into approval_links (link_id, proposal_id, company_id, shop_id, token_hash, record)
               values ($1, $2, $3, $4, $5, $6::jsonb)
               on conflict (link_id) do update set
                 proposal_id = excluded.proposal_id,
                 company_id = excluded.company_id,
                 shop_id = excluded.shop_id,
                 token_hash = excluded.token_hash,
                 record = excluded.record`,
        params: [
          link.linkId,
          link.proposalId,
          link.companyId,
          link.shopId,
          link.tokenHash,
          JSON.stringify(link),
        ],
      },
    ]);
  }

  async updateApprovalLink(
    companyId: string,
    linkId: string,
    patch: Partial<ApprovalLinkRecord>,
  ): Promise<void> {
    const existing = await this.getApprovalLink(companyId, linkId);
    if (!existing) return;
    const merged = Object.assign({}, existing, structuredClone(patch)) as ApprovalLinkRecord;
    await this.#run({ "app.company_id": companyId }, [
      {
        text: `update approval_links set proposal_id = $3, shop_id = $4, token_hash = $5, record = $6::jsonb
               where company_id = $1 and link_id = $2`,
        params: [
          companyId,
          linkId,
          merged.proposalId,
          merged.shopId,
          merged.tokenHash,
          JSON.stringify(merged),
        ],
      },
    ]);
  }

  async getApprovalLinkByHash(tokenHash: string): Promise<ApprovalLinkRecord | undefined> {
    const [rows] = await this.#run(
      { "app.company_id": "", "app.lookup_token_hash": tokenHash },
      [
        {
          text: "select record::text AS record_json from approval_links where token_hash = $1 limit 1",
          params: [tokenHash],
        },
      ],
    );
    return rows[0] ? parseJson<ApprovalLinkRecord>(rows[0].record_json) : undefined;
  }

  async getApprovalLink(companyId: string, linkId: string): Promise<ApprovalLinkRecord | undefined> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select record::text AS record_json from approval_links where company_id = $1 and link_id = $2",
        params: [companyId, linkId],
      },
    ]);
    return rows[0] ? parseJson<ApprovalLinkRecord>(rows[0].record_json) : undefined;
  }

  async listApprovalLinks(companyId: string, proposalId: string): Promise<ApprovalLinkRecord[]> {
    const [rows] = await this.#run({ "app.company_id": companyId }, [
      {
        text: `select record::text AS record_json from approval_links
                where company_id = $1 and proposal_id = $2 order by ord`,
        params: [companyId, proposalId],
      },
    ]);
    return rows.map((row) => parseJson<ApprovalLinkRecord>(row.record_json));
  }

  async saveApprovalDecision(companyId: string, linkId: string, approval: ApprovalDecision): Promise<ConsumeLinkResult> {
    const { now, usedFor, proposal } = approval;
    return this.#appendInTurn(async () => {
      const link = await this.getApprovalLink(companyId, linkId);
      if (!link) return { kind: "not_found" };
      if (link.status === "used") return { kind: "already_used" };
      if (link.status === "revoked") return { kind: "revoked" };
      if (link.status === "expired" || now >= link.expiresAt) return { kind: "expired" };
      const used: ApprovalLinkRecord = { ...link, status: "used", usedAt: now, usedFor };

      const decision = await this.#decisionWrite(approval.decision, await this.#auditHead(companyId));
      const specs = [...decision.specs];
      let { head } = decision;
      if (approval.evidence !== null) {
        const evidence = await this.#evidenceWrite(approval.evidence, head);
        specs.push(...evidence.specs);
        head = evidence.head;
      }
      for (const record of approval.cases) {
        const saved = await this.#caseWrite(record, head);
        specs.push(...saved.specs);
        head = saved.head;
      }
      try {
        await this.#run({ "app.company_id": companyId }, [
          {
            // Locks the link and the request. If either was decided or replaced meanwhile there is no
            // row, the division fails, and Postgres saves nothing of this transaction.
            text: `select 1 / count(*) from (
                     select 1 from approval_links l join proposals p
                         on p.company_id = l.company_id and p.proposal_id = l.proposal_id
                      where l.company_id = $1 and l.link_id = $2
                        and l.record->>'status' = 'active' and p.record->>'status' = 'pending_approval'
                        for update) open_link`,
            params: [companyId, linkId],
          },
          {
            text: "update approval_links set record = $3::jsonb where company_id = $1 and link_id = $2",
            params: [companyId, linkId, JSON.stringify(used)],
          },
          ...specs,
          this.#proposalSpec(proposal),
        ]);
      } catch (error) {
        if ((error as { code?: string }).code !== DIVISION_BY_ZERO) throw error;
        const status = (await this.getApprovalLink(companyId, linkId))?.status;
        return { kind: status === "revoked" || status === "expired" ? status : "already_used" };
      }
      return { kind: "consumed", link: used };
    });
  }

  // ---------- refusals ----------

  async appendRefusal(entry: RefusalLogEntry): Promise<void> {
    await this.#run({ "app.company_id": "system" }, [
      {
        text: `insert into refusals (company_id, at, reason, subject_ref, detail)
               values ('system', $1, $2, $3, $4)`,
        params: [entry.at, entry.reason, entry.subjectRef, entry.detail ?? null],
      },
    ]);
  }

  async listRefusals(): Promise<RefusalLogEntry[]> {
    const [rows] = await this.#run({ "app.company_id": "system" }, [
      {
        text: "select at, reason, subject_ref, detail from refusals order by ord",
        params: [],
      },
    ]);
    return rows.map((row) => this.#mapRefusal(row));
  }

  // ---------- inspection ----------

  async snapshot(companyId: string): Promise<StoreSnapshot> {
    const results = await this.#run({ "app.company_id": companyId }, [
      {
        text: "select company_id, name, status from companies where company_id = $1",
        params: [companyId],
      },
      {
        text: "select shop_id, name from company_shops where company_id = $1 order by ord",
        params: [companyId],
      },
      {
        text: `select company_id, subject, role, status, shop_ids::text AS shop_ids
                 from memberships where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select phone, company_id, shop_id, subject
                 from linked_numbers where company_id = $1 order by phone`,
        params: [companyId],
      },
      {
        text: `select ${STOCK_SELECT} from stock where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${BILL_SELECT} from bills where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${POSTING_SELECT} from postings where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${IDEMPOTENCY_SELECT} from idempotency where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${DECISION_SELECT} from decisions where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${INTENT_SELECT} from intents where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${AUDIT_SELECT} from audit_log where company_id = $1 order by seq`,
        params: [companyId],
      },
      {
        text: `select ${EVIDENCE_SELECT} from evidence where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: `select ${CASE_SELECT} from case_records where company_id = $1 order by ord`,
        params: [companyId],
      },
      {
        text: "select record::text AS record_json from proposals where company_id = $1 order by ord",
        params: [companyId],
      },
      {
        text: "select record::text AS record_json from approval_links where company_id = $1 order by ord",
        params: [companyId],
      },
      {
        text: "select at, reason, subject_ref, detail from refusals order by ord",
        params: [],
      },
      {
        text: `select seq, type, detail::text AS detail_json, at
                 from events where company_id = $1 order by seq`,
        params: [companyId],
      },
    ]);

    const [
      companyRows,
      shopRows,
      membershipRows,
      linkedNumberRows,
      stockRows,
      billRows,
      postingRows,
      idempotencyRows,
      decisionRows,
      intentRows,
      auditRows,
      evidenceRows,
      caseRows,
      proposalRows,
      linkRows,
      refusalRows,
      eventRows,
    ] = results;

    const companies: CompanyRecord[] = [];
    if (companyRows[0]) {
      const company = companyRows[0];
      companies.push({
        companyId: text(company.company_id),
        name: text(company.name),
        status: text(company.status) as CompanyStatus,
        shops: shopRows.map((shop) => ({ shopId: text(shop.shop_id), name: text(shop.name) })),
      });
    }
    const linkedNumbers: Record<string, LinkedIdentity> = {};
    for (const row of linkedNumberRows) {
      linkedNumbers[text(row.phone)] = {
        companyId: text(row.company_id),
        shopId: text(row.shop_id),
        subject: text(row.subject),
      };
    }
    return {
      companyId,
      companies,
      memberships: membershipRows.map((row) => ({
        companyId: text(row.company_id),
        subject: text(row.subject),
        role: text(row.role) as Role,
        status: text(row.status) as MembershipRecord["status"],
        shopIds: parseJson<string[]>(row.shop_ids),
      })),
      linkedNumbers,
      stock: stockRows.map((row) => this.#mapStock(row)),
      bills: billRows.map((row) => this.#mapBill(row)),
      postings: postingRows.map((row) => this.#mapPosting(row)),
      idempotency: idempotencyRows.map((row) => this.#mapIdempotency(row)),
      decisions: decisionRows.map((row) => this.#mapDecision(row)),
      intents: intentRows.map((row) => this.#mapIntent(row)),
      audit: auditRows.map((row) => this.#mapAudit(row)),
      evidence: evidenceRows.map((row) => this.#mapEvidence(row)),
      cases: caseRows.map((row) => this.#mapCaseRecord(row)),
      proposals: proposalRows.map((row) => parseJson<ProposalRecord>(row.record_json)),
      links: linkRows.map((row) => parseJson<ApprovalLinkRecord>(row.record_json)),
      refusals: refusalRows.map((row) => this.#mapRefusal(row)),
      events: eventRows.map((row) => this.#mapEvent(row)),
    };
  }
}
