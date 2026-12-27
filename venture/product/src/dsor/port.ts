/**
 * DsorPort: the one contract every DSoR adapter implements (fake now, native-neon later,
 * and external connectors behind the same pipeline). The door never touches a database
 * or a vendor API directly; it calls this port only, with tenant context taken from the
 * verified caller, never from tool input.
 */
import type {
  AuditEntry,
  AuditKind,
  BillRecord,
  CaseRecord,
  CompanyRecord,
  CompanyStatus,
  ConsumeLinkResult,
  DecisionRecord,
  DoorErrorCode,
  EvidenceRecord,
  IdempotencyClaim,
  IdempotencyOutcome,
  IdempotencyRecord,
  IntentRecord,
  IntentStatus,
  LinkedIdentity,
  MembershipRecord,
  PostingRecord,
  ProposalRecord,
  RefusalLogEntry,
  ReturnExecutionResult,
  ReturnDraft,
  Role,
  StockBatch,
  StockClass,
  StockRecord,
  StoreSnapshot,
  TenantContext,
  ApprovalLinkRecord,
  ConfirmedBill,
} from "./types.ts";

export class PortAccessError extends Error {
  readonly code: DoorErrorCode;
  constructor(code: DoorErrorCode, message: string) {
    super(message);
    this.name = "PortAccessError";
    this.code = code;
  }
}

export type StockRead = { items: StockRecord[]; observedAt: number; version: string };

export type PostConfirmedBillArgs = {
  intentId: string;
  decisionId: string;
  billKey: string;
  bill: ConfirmedBill;
  asOf: string;
  evidenceId: string | null;
};

export type CorrectConfirmedBillArgs = PostConfirmedBillArgs;

export type ApplyReturnArgs = {
  intentId: string;
  decisionId: string;
  returnId: string;
  lines: Array<ReturnDraft & { medicine?: string; expiry?: string }>;
  asOf: string;
  evidenceId: string | null;
};

export type AuditAppend = { kind: AuditKind; at: number; data: unknown };

export type NewDecision = Omit<DecisionRecord, "decisionId" | "auditSeq" | "hash" | "at"> & { decisionId?: string; at?: number };
export type NewEvidence = Omit<EvidenceRecord, "evidenceId" | "createdAt"> & { evidenceId?: string; createdAt?: number };
export type NewCaseRecord = Omit<CaseRecord, "recordId" | "recordedAt"> & { recordId?: string; recordedAt?: number };

/** One person's answer on a signed link, with every record it leaves. */
export type ApprovalDecision = {
  now: number;
  usedFor: "approved" | "rejected";
  decision: NewDecision;
  evidence: NewEvidence | null;
  cases: NewCaseRecord[];
  proposal: ProposalRecord;
};

export interface DsorPort {
  // ----- identity and authority (founder records) -----
  resolveLinkedNumber(phoneNumber: string): Promise<LinkedIdentity | undefined>;
  getCompany(companyId: string): Promise<CompanyRecord | undefined>;
  getMembership(companyId: string, subject: string): Promise<MembershipRecord | undefined>;
  /** Oldest first. */
  listMemberships(companyId: string): Promise<MembershipRecord[]>;

  // ----- ledger reads (tenant-scoped) -----
  readStock(ctx: TenantContext): Promise<StockRead>;
  readBillByKey(ctx: TenantContext, billKey: string): Promise<BillRecord | undefined>;
  readBillById(ctx: TenantContext, billId: string): Promise<BillRecord | undefined>;
  findPostingByIntent(ctx: TenantContext, intentId: string): Promise<PostingRecord | undefined>;

  // ----- ledger writes (tenant-scoped; the door calls these only after an intent) -----
  executePostConfirmedBill(ctx: TenantContext, args: PostConfirmedBillArgs): Promise<PostingRecord>;
  executeCorrectConfirmedBill(ctx: TenantContext, args: CorrectConfirmedBillArgs): Promise<PostingRecord>;
  executeApplyReturn(ctx: TenantContext, args: ApplyReturnArgs): Promise<ReturnExecutionResult>;

  // ----- idempotency -----
  claimIdempotency(companyId: string, claim: { key: string; op: string; payloadHash: string; now: number }): Promise<IdempotencyClaim>;
  createIntentForClaim(companyId: string, intent: IntentRecord): Promise<void>;
  updateIntent(
    companyId: string,
    intentId: string,
    patch: { status: IntentStatus; result?: unknown; errorCode?: string; now: number },
  ): Promise<IntentRecord>;
  completeIdempotency(companyId: string, key: string, outcome: IdempotencyOutcome, now: number): Promise<void>;
  getIdempotency(companyId: string, key: string): Promise<IdempotencyRecord | undefined>;
  getIntent(companyId: string, intentId: string): Promise<IntentRecord | undefined>;

  // ----- decisions, audit, evidence, case file -----
  appendDecision(decision: Omit<DecisionRecord, "decisionId" | "auditSeq" | "hash" | "at"> & { decisionId?: string; at?: number }): Promise<DecisionRecord>;
  appendAudit(companyId: string, entry: AuditAppend): Promise<AuditEntry>;
  listAudit(companyId: string): Promise<AuditEntry[]>;
  verifyAuditChain(companyId: string): Promise<{ ok: boolean; brokenAtSeq?: number }>;
  appendEvidence(evidence: NewEvidence): Promise<EvidenceRecord>;
  getEvidence(companyId: string, evidenceId: string): Promise<EvidenceRecord | undefined>;
  listEvidence(companyId: string): Promise<EvidenceRecord[]>;
  appendCaseRecord(record: NewCaseRecord): Promise<CaseRecord>;
  listCaseRecords(companyId: string, filter?: { caseId?: string }): Promise<CaseRecord[]>;

  // ----- proposals and approval links -----
  saveProposal(proposal: ProposalRecord): Promise<void>;
  getProposal(companyId: string, proposalId: string): Promise<ProposalRecord | undefined>;
  listProposals(companyId: string): Promise<ProposalRecord[]>;
  saveApprovalLink(link: ApprovalLinkRecord): Promise<void>;
  updateApprovalLink(companyId: string, linkId: string, patch: Partial<ApprovalLinkRecord>): Promise<void>;
  getApprovalLinkByHash(tokenHash: string): Promise<ApprovalLinkRecord | undefined>;
  getApprovalLink(companyId: string, linkId: string): Promise<ApprovalLinkRecord | undefined>;
  listApprovalLinks(companyId: string, proposalId: string): Promise<ApprovalLinkRecord[]>;
  /** Uses up the link and saves the decision with everything that belongs to it: all of it, or nothing. */
  saveApprovalDecision(companyId: string, linkId: string, approval: ApprovalDecision): Promise<ConsumeLinkResult>;

  // ----- refusals that happen before a tenant is resolved -----
  appendRefusal(entry: RefusalLogEntry): Promise<void>;
  listRefusals(): Promise<RefusalLogEntry[]>;

  // ----- test and inspection view (read-only snapshot) -----
  snapshot(companyId: string): Promise<StoreSnapshot>;
}

/** Test hooks a fake adapter provides to simulate crashes and transport failures. */
export type FakeHook = {
  op: "executePostConfirmedBill" | "executeCorrectConfirmedBill" | "executeApplyReturn";
  behaviour: "blockAfterWrite" | "throwAfterWrite" | "throwBeforeWrite";
};

export type FakeSeedStock = StockBatch & { shopId: string; classification?: StockClass; sourceBillKey?: string | null };

export type PortSetup = {
  companyId: string;
  name?: string;
  status?: CompanyStatus;
  shops: Array<{ shopId: string; name?: string }>;
  memberships: Array<{ subject: string; role: Role; status?: "active" | "revoked"; shopIds: string[] }>;
  linkedNumbers: Array<{ phone: string; shopId: string; subject: string }>;
  stock: FakeSeedStock[];
};
