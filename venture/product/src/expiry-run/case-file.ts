/**
 * The case file (SSoR) for one shop's month. Records are only ever added; a
 * correction is a new record that supersedes the old one. The origin comes from
 * the record type here, so a writer can never raise its own trust. The case file
 * records what happened; it never authorizes an action.
 */
import type { CaseOrigin, RuleCitation } from "../dsor/types.ts";

export type CaseKind = "episode" | "claim" | "decision";

const CASE_TYPES = {
  run_started: { kind: "episode", origin: "observed" },
  stock_checked: { kind: "episode", origin: "observed" },
  prepare_decided: { kind: "decision", origin: "observed" },
  draft_prepared: { kind: "claim", origin: "observed" },
  waiting_on_owner: { kind: "claim", origin: "observed" },
  owner_approved: { kind: "decision", origin: "confirmed" },
  owner_rejected: { kind: "decision", origin: "confirmed" },
  /** From outside the company, simulated in step 19. */
  distributor_confirmed: { kind: "claim", origin: "reported" },
  /** Anything a model concluded. */
  worker_note: { kind: "claim", origin: "inferred" },
  run_ended: { kind: "episode", origin: "observed" },
} as const satisfies Record<string, { kind: CaseKind; origin: CaseOrigin }>;

export type ExpiryCaseType = keyof typeof CASE_TYPES;

export type Matter = {
  matterId: string;
  companyId: string;
  shopId: string;
  runId: string;
  period: string;
  openedAt: number;
};

/** What a writer may say. There is no origin here on purpose. */
export type CaseEntry = {
  recordId: string;
  matterId: string;
  companyId: string;
  shopId: string;
  type: ExpiryCaseType;
  data: Record<string, unknown>;
  supersedesId?: string;
  /** When it was true, as an ISO time. */
  occurredAt: string;
  /** When we wrote it down, in ms. */
  recordedAt: number;
  ksorVersions?: RuleCitation[];
  dsorDecisionId?: string;
  evidenceId?: string;
};

export type CaseRow = {
  recordId: string;
  matterId: string;
  companyId: string;
  shopId: string;
  type: ExpiryCaseType;
  kind: CaseKind;
  origin: CaseOrigin;
  data: Record<string, unknown>;
  supersedesId: string | null;
  occurredAt: string;
  recordedAt: number;
  ksorVersions: RuleCitation[];
  dsorDecisionId: string | null;
  evidenceId: string | null;
};

/** superseded is worked out from later records, never written on the old one. */
export type StoredCaseRow = CaseRow & { superseded: boolean };

export function matterIdOf(runId: string, shopId: string): string {
  return `${runId}:shop:${shopId}`;
}

export function toCaseRow(entry: CaseEntry): CaseRow {
  const { kind, origin } = CASE_TYPES[entry.type];
  return {
    recordId: entry.recordId,
    matterId: entry.matterId,
    companyId: entry.companyId,
    shopId: entry.shopId,
    type: entry.type,
    kind,
    origin,
    data: entry.data,
    supersedesId: entry.supersedesId ?? null,
    occurredAt: entry.occurredAt,
    recordedAt: entry.recordedAt,
    ksorVersions: entry.ksorVersions ?? [],
    dsorDecisionId: entry.dsorDecisionId ?? null,
    evidenceId: entry.evidenceId ?? null,
  };
}

export type ResumedDraft = {
  draftId: string;
  distributor: string | null;
  lines: unknown[];
  status: "pending" | "approved" | "rejected" | "nothing_left" | "expired_unreviewed";
};

export type ResumedMatter = {
  runId: string | null;
  status: "preparing" | "waiting_on_owner" | "ended";
  waitingSince: string | null;
  outcome: string | null;
  drafts: ResumedDraft[];
};

/** Where the matter stands, from its records alone: no chat history, no other table. */
export function resumeMatter(records: readonly StoredCaseRow[]): ResumedMatter {
  const matter: ResumedMatter = { runId: null, status: "preparing", waitingSince: null, outcome: null, drafts: [] };
  const drafts = new Map<string, ResumedDraft>();
  for (const { type, data, superseded, occurredAt } of records) {
    if (superseded) continue;
    if (type === "run_started") matter.runId = String(data.runId);
    if (type === "draft_prepared") {
      const lines = Array.isArray(data.lines) ? data.lines : [];
      drafts.set(String(data.draftId), {
        draftId: String(data.draftId),
        distributor: typeof data.distributor === "string" ? data.distributor : null,
        lines,
        status: lines.length === 0 ? "nothing_left" : "pending",
      });
    }
    if (type === "waiting_on_owner") {
      matter.status = "waiting_on_owner";
      matter.waitingSince = occurredAt;
    }
    if (type === "owner_approved" || type === "owner_rejected") {
      const draft = drafts.get(String(data.draftId));
      if (draft !== undefined) draft.status = type === "owner_approved" ? "approved" : "rejected";
    }
    if (type === "run_ended") {
      matter.status = "ended";
      matter.outcome = String(data.status);
      for (const draft of drafts.values()) if (draft.status === "pending") draft.status = "expired_unreviewed";
    }
  }
  matter.drafts = [...drafts.values()];
  return matter;
}
