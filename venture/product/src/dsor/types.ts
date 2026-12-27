/**
 * Shared types for the DSoR door, its port, and the slice A worker.
 * All money values are exact decimal strings in PKR.
 */

export type Role = "owner" | "reviewer" | "viewer";

export type StockBatch = {
  medicine: string;
  batch: string;
  expiry: string; // YYYY-MM-DD
  quantity: number;
  unitPricePkr: string; // exact decimal string, e.g. "85.00"
};

export type StockClass = "saleable" | "expired_not_for_sale";

export type StockRecord = StockBatch & {
  stockId: string;
  companyId: string;
  shopId: string;
  classification: StockClass;
  sourceBillKey: string | null;
  sourceLineNo: number | null;
  updatedAt: number;
};

export type ConfirmedBillLine = {
  lineNo: number;
  medicine: string;
  batch: string;
  expiry: string; // YYYY-MM-DD
  quantity: number;
  unitPricePkr: string;
};

export type ConfirmedBill = {
  distributor: string;
  invoiceNumber: string;
  billDate: string; // YYYY-MM-DD
  lines: ConfirmedBillLine[];
};

export type BillRecord = {
  billId: string;
  companyId: string;
  shopId: string;
  billKey: string;
  distributor: string;
  invoiceNumber: string;
  billDate: string;
  lines: ConfirmedBillLine[];
  revision: number;
  recordedOn: string; // YYYY-MM-DD, the as-of date used when recorded
  recordedAt: number;
  lastCorrectedOn?: string;
  lastCorrectedAt?: number;
  lastIntentId: string;
  lastDecisionId: string;
  evidenceId: string | null;
};

export type TenantAuth = {
  method: "linked_number" | "approval_link" | "scheduled_run" | "session" | "oauth" | "api_key";
  detail: string;
};

export type TenantContext = {
  companyId: string;
  shopId: string;
  subject: string;
  role: Role;
  auth: TenantAuth;
};

/** Who a phone number belongs to. Their role always comes from their membership. */
export type LinkedIdentity = {
  companyId: string;
  shopId: string;
  subject: string;
};

/** The person signed in to the app, from the tenant module. */
export type SignedIn = { companyId: string; subject: string };

export type CompanyStatus = "active" | "suspended" | "closed";

export type CompanyRecord = {
  companyId: string;
  name: string;
  status: CompanyStatus;
  shops: Array<{ shopId: string; name: string }>;
};

export type MembershipRecord = {
  companyId: string;
  subject: string;
  role: Role;
  status: "active" | "revoked";
  shopIds: string[];
};

export type RuleCitation = {
  document: string;
  title: string;
  ksorVersion: string;
  buildId: string;
  sha256: string;
  approval: { by: string; at: string } | null;
  control?: string;
};

export type DecisionOutcome = "ALLOW" | "DENY" | "REQUIRE_APPROVAL";

export type DecisionRecord = {
  decisionId: string;
  companyId: string;
  shopId: string;
  subject: string;
  role: Role;
  op: string;
  outcome: DecisionOutcome;
  reasonCode: string | null;
  reason: string | null;
  ruleCitations: RuleCitation[];
  proposalId: string | null;
  idempotencyKey: string | null;
  inputHash: string | null;
  at: number;
  auditSeq: number;
  hash: string;
};

export type IntentStatus = "pending" | "committed" | "failed" | "outcome_unknown";

export type IntentRecord = {
  intentId: string;
  companyId: string;
  shopId: string;
  subject: string;
  op: string;
  proposalId: string | null;
  decisionId: string;
  idempotencyKey: string;
  payloadHash: string;
  status: IntentStatus;
  createdAt: number;
  updatedAt: number;
  result?: unknown;
  errorCode?: string;
};

export type DoorErrorCode =
  | "UNAUTHENTICATED"
  | "TENANT_NOT_RESOLVED"
  | "FORBIDDEN"
  | "TENANT_SUSPENDED"
  | "VALIDATION_ERROR"
  | "IDEMPOTENCY_KEY_REQUIRED"
  | "IDEMPOTENCY_CONFLICT"
  | "PROPOSAL_NOT_FOUND"
  | "PROPOSAL_NOT_PENDING"
  | "PROPOSAL_NOT_APPROVED"
  | "APPROVAL_INVALID"
  | "APPROVAL_EXPIRED"
  | "APPROVAL_ALREADY_USED"
  | "RULE_NOT_ADMITTED"
  | "DUPLICATE_BILL"
  | "NOT_IN_SALEABLE_STOCK"
  | "INSUFFICIENT_QUANTITY"
  | "OUTCOME_UNKNOWN"
  | "ADAPTER_UNAVAILABLE";

export type RetryClass = "none" | "after_owner_action" | "after_reconciliation";

export type DoorError = {
  code: DoorErrorCode;
  message: string;
  retry: RetryClass;
  details?: Record<string, unknown>;
};

export type DoorResult<T> =
  | { ok: true; data: T; decisionId: string; replayed?: boolean }
  | { ok: false; error: DoorError; decisionId?: string; replayed?: boolean };

export type IdempotencyOutcome =
  | { ok: true; data: unknown; decisionId: string }
  | { ok: false; error: DoorError; decisionId?: string };

export type IdempotencyRecord = {
  companyId: string;
  key: string;
  op: string;
  payloadHash: string;
  status: "in_flight" | "completed";
  intentId: string | null;
  createdAt: number;
  completedAt?: number;
  result?: IdempotencyOutcome;
};

export type IdempotencyClaim =
  | { kind: "claimed" }
  | { kind: "replay"; record: IdempotencyRecord }
  | { kind: "conflict"; record: IdempotencyRecord }
  | { kind: "in_flight"; record: IdempotencyRecord };

export type AuditKind =
  | "decision"
  | "intent_created"
  | "intent_finalized"
  | "ledger_write"
  | "evidence"
  | "case_record"
  | "proposal"
  | "approval_link"
  | "approval_decision"
  | "replay"
  | "refusal";

export type AuditEntry = {
  seq: number;
  companyId: string;
  kind: AuditKind;
  at: number;
  prevHash: string;
  hash: string;
  data: unknown;
};

export type EvidenceKind =
  | "bill_photo"
  | "ai_original_read"
  | "owner_confirmed_bill"
  | "return_proposal"
  | "stock_list"
  | "bill_posting"
  | "return_applied"
  | "approval_decision";

export type EvidenceRecord = {
  evidenceId: string;
  companyId: string;
  shopId: string;
  proposalId: string | null;
  kind: EvidenceKind;
  ref: string;
  contentHash: string;
  summary?: unknown;
  createdAt: number;
};

export type CaseOrigin = "observed" | "confirmed" | "reported" | "inferred";

export type CaseRecordType =
  | "bill_photo_observed"
  | "ai_read_inferred"
  | "owner_corrected"
  | "owner_confirmed"
  | "owner_rejected"
  | "proposal_created"
  | "ledger_posted"
  | "bill_corrected"
  | "expired_arrival"
  | "return_requested"
  | "return_confirmed"
  | "return_refused"
  | "approval_expired"
  | "refusal";

export type CaseRecord = {
  recordId: string;
  caseId: string;
  companyId: string;
  shopId: string;
  type: CaseRecordType;
  origin: CaseOrigin;
  data: unknown;
  status: "active" | "superseded";
  supersedesId: string | null;
  occurredAt: string;
  recordedAt: number;
  ksorVersions: RuleCitation[];
  dsorIntentId: string | null;
  dsorDecisionId: string | null;
  evidenceId: string | null;
};

export type ProposalMode = "bill" | "bill_correction" | "return";
export type ProposalStatus = "pending_approval" | "approved" | "rejected" | "expired" | "applied" | "superseded";

export type PhotoLineDraft = {
  lineNo: number;
  medicine: string | null;
  batch: string | null;
  expiry: string | null; // normalized YYYY-MM-DD or null
  expiryRaw: string | null;
  expiryDisplay: string | null;
  quantity: number | null;
  unitPricePkr: string | null;
  uncertain: boolean;
  uncertainFields: string[];
  notes: string[];
};

// What the recorded photo reader returned for one bill photo. Stored in
// evidence and the case file as the AI's original read; never treated as
// confirmed values.
export type RecordedBillRead = {
  is_bill: boolean;
  distributor: string | null;
  invoiceNumber: string | null;
  billDate: string | null;
  /** The shop the bill says it is made out to, when the photo shows one. */
  billedTo?: string | null;
  lines: Array<{
    medicine: string | null;
    batch: string | null;
    expiry: string | null;
    expiryRaw: string | null;
    expiryDisplay: string | null;
    quantity: number | null;
    unitPricePkr: string | null;
    uncertain: boolean;
    uncertainFields: string[];
    notes: string[];
  }>;
};

export type BillDraft = {
  distributor: string | null;
  invoiceNumber: string | null;
  billDate: string | null;
  lines: PhotoLineDraft[];
};

export type ReturnDraft = {
  batch: string;
  medicine?: string | null;
  expiry?: string | null;
  quantity: number;
};

export type EditableLine = {
  lineNo?: number;
  medicine: string;
  batch: string;
  expiry: string;
  quantity: number;
  unitPricePkr: string;
};

export type ProposalRecord = {
  proposalId: string;
  companyId: string;
  shopId: string;
  /** Who sent it. */
  subject: string;
  /** Who its current link is for, and in the end who decided it. Older records have none: the sender. */
  approver?: string;
  /** The conversation object whose task waits for the decision. */
  conversation?: string;
  /** The job that made it, so its usage and the decision can be joined. Older records have none. */
  correlationId?: string;
  mode: ProposalMode;
  status: ProposalStatus;
  createdAt: number;
  updatedAt: number;
  expiresAt: number;
  billKey: string | null;
  draft: BillDraft | ReturnDraft;
  originalPhotoRead: BillDraft | ReturnDraft;
  confirmed?: {
    bill?: ConfirmedBill;
    returnLine?: ReturnDraft & { medicine: string; expiry: string };
    asOf: string;
    lines?: EditableLine[];
  };
  aiReadCaseRecordId: string | null;
  aiReadEvidenceId: string | null;
  photoEvidenceId: string | null;
  photoRef: string | null;
  approvalVersion: number;
  taskId: number | null;
  signalKey: string | null;
  linkId: string | null;
  decidedAt?: number;
  appliedAt?: number;
  appliedDecisionId?: string;
  appliedIntentId?: string;
  supersedesBillRevision?: number | null;
};

export type ApprovalLinkRecord = {
  linkId: string;
  proposalId: string;
  companyId: string;
  shopId: string;
  subject: string;
  role: Role;
  mode: ProposalMode;
  version: number;
  tokenHash: string;
  createdAt: number;
  expiresAt: number;
  status: "active" | "used" | "revoked" | "expired";
  usedAt?: number;
  usedFor?: "approved" | "rejected";
};

export type ConsumeLinkResult =
  | { kind: "consumed"; link: ApprovalLinkRecord }
  | { kind: "expired" }
  | { kind: "already_used" }
  | { kind: "revoked" }
  | { kind: "not_found" };

export type PostingKind = "confirmed_bill" | "bill_correction" | "return";

export type PostingResult = {
  postingId: string;
  intentId?: string;
  kind: PostingKind;
  billKey: string | null;
  billId?: string;
  revision?: number;
  recordedOn?: string;
  lines?: ConfirmedBillLine[];
  notForSaleLines?: Array<{ medicine: string; batch: string; expiry: string; quantity: number; unitPricePkr: string; lineValuePkr: string }>;
  returnId?: string;
  removed?: Array<{ medicine: string; batch: string; expiry: string; quantity: number }>;
  remaining?: Array<{ medicine: string; batch: string; expiry: string; quantity: number }>;
  stockVersion: string;
};

export type PostingRecord = {
  postingId: string;
  companyId: string;
  shopId: string;
  intentId: string;
  decisionId: string;
  kind: PostingKind;
  billKey: string | null;
  returnId?: string;
  at: number;
  payloadHash: string;
  result: PostingResult;
};

export type ReturnExecutionResult =
  | { applied: true; posting: PostingRecord }
  | { applied: false; reason: "not_in_saleable_stock" | "insufficient_quantity"; available?: number };

export type RefusalLogEntry = {
  at: number;
  reason: string;
  subjectRef: string;
  detail?: string;
};

export type StoreEvent = {
  seq: number;
  type: string;
  detail?: unknown;
  at: number;
};

export type StoreSnapshot = {
  companyId: string;
  companies: CompanyRecord[];
  memberships: MembershipRecord[];
  linkedNumbers: Record<string, LinkedIdentity>;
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
  refusals: RefusalLogEntry[];
  events: StoreEvent[];
};

// ---------- Door views and outcomes ----------

export type ListExpiringStockView = {
  asOf: string;
  throughDate: string;
  withinDays: number;
  currency: "PKR";
  items: Array<{
    medicine: string;
    batch: string;
    expiry: string;
    quantity: number;
    unitPricePkr: string;
    lineValuePkr: string;
  }>;
  totalValuePkr: string;
  notForSale: Array<{
    medicine: string;
    batch: string;
    expiry: string;
    quantity: number;
    unitPricePkr: string;
    lineValuePkr: string;
  }>;
  totalNotForSalePkr: string;
  generatedAt: number;
  evidenceId: string;
};

/** Batches to consider returning, each with the distributor its bill names. */
export type ReturnCandidatesView = {
  asOf: string;
  throughDate: string;
  items: Array<StockBatch & { distributor: string | null; condition: "expired" | "expiring" }>;
  evidenceId: string;
  ruleCitations: RuleCitation[];
};

export type ListStockView = {
  asOf: string | null;
  saleable: StockRecord[];
  expiredNotForSale: StockRecord[];
  observedAt: number;
};

export type GetBillView = {
  found: boolean;
  bill?: BillRecord;
};

export type PhotoLineView = PhotoLineDraft;

export type ApprovalPageView = {
  proposalId: string;
  mode: ProposalMode;
  status: ProposalStatus;
  shopId: string;
  subject: string;
  expiresAt: number;
  bill: {
    distributor: string | null;
    invoiceNumber: string | null;
    billDate: string | null;
    lines: PhotoLineView[];
    recordedLines: ConfirmedBillLine[] | null;
    recordedOn: string | null;
  } | null;
  returnLine: ReturnDraft | null;
  editableFields: string[];
  instructions: string;
};

export type OpenApprovalResult =
  | { status: "open"; view: ApprovalPageView }
  | { status: "expired"; message: string }
  | { status: "already_used"; message: string }
  | { status: "revoked"; message: string }
  | { status: "invalid"; message: string }
  | { status: "forbidden"; message: string };

export type ApprovalLinkInfo = {
  proposalId: string;
  /** The one person this link works for. */
  approver: string;
  mode: ProposalMode;
  version: number;
  linkId: string;
  url: string;
  token: string;
  expiresAt: number;
  signalKey: string;
};

export type SaveBillDraftOutcome =
  | { status: "no_readable_lines"; message: string }
  | { status: "other_shop"; message: string }
  | { status: "needs_owner_info"; missing: string[]; message: string }
  | {
      status: "duplicate";
      differs: boolean;
      recordedOn: string;
      recordedBill: ConfirmedBill & { revision: number; recordedOn: string };
      correctionLink: ApprovalLinkInfo | null;
      message: string;
    }
  | {
      status: "draft_saved";
      proposalId: string;
      mode: "bill" | "bill_correction";
      link: ApprovalLinkInfo;
      uncertainCount: number;
      recordedLines: ConfirmedBillLine[] | null;
    };

export type RecordReturnOutcome =
  | {
      status: "proposal_saved";
      proposalId: string;
      link: ApprovalLinkInfo;
      line: ReturnDraft & { medicine: string; expiry: string };
    }
  | {
      status: "refused";
      reason: "not_in_saleable_stock" | "batch_not_found" | "ambiguous_batch" | "insufficient_quantity" | "invalid_quantity";
      message: string;
    };

export type ConfirmBillOutcome = {
  proposalId: string;
  mode: ProposalMode;
  posting: PostingResult;
  bill: BillRecord;
  list: ListExpiringStockView;
  corrections: Array<{ lineNo: number; field: string; from: unknown; to: unknown }>;
  evidenceId: string;
};

export type ConfirmReturnOutcome = {
  proposalId: string;
  posting: PostingResult;
  removed: Array<{ medicine: string; batch: string; expiry: string; quantity: number }>;
  list: ListExpiringStockView;
  evidenceId: string;
};

export type SubmitApprovalInput = {
  decision: "approve" | "reject";
  lines?: readonly EditableLine[];
  returnQuantity?: number;
};

export type SubmitApprovalResult =
  | {
      status: "approved";
      proposalId: string;
      companyId: string;
      shopId: string;
      subject: string;
      mode: ProposalMode;
      approvalVersion: number;
      signalKey: string;
      taskId: number | null;
      decisionId: string;
      proposal: ProposalRecord;
      corrections: Array<{ lineNo: number; field: string; from: unknown; to: unknown }>;
    }
  | {
      status: "rejected";
      proposalId: string;
      companyId: string;
      shopId: string;
      subject: string;
      signalKey: string;
      taskId: number | null;
      decisionId: string;
      proposal: ProposalRecord;
    }
  | { status: "error"; error: DoorError; decisionId?: string };

export type ExpireApprovalOutcome =
  | { kind: "expired"; decisionId: string; proposalId: string }
  | { kind: "already_decided"; proposalStatus: ProposalStatus }
  | { kind: "superseded" }
  | { kind: "not_found" };
