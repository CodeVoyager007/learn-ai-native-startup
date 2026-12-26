/**
 * Everything the expiry return run keeps in our own database. Every method is
 * for one company, except listActiveCompanies, which only the schedule uses.
 */
import type { CaseEntry, Matter, StoredCaseRow } from "./case-file.ts";
import type { StartStore } from "./starter.ts";

export type ReturnLine = {
  medicine: string;
  batch: string;
  expiry: string;
  quantity: number;
  unitPricePkr: string;
  condition: "expired" | "expiring";
};

export type ReturnDraftStatus = "pending" | "approved" | "rejected" | "nothing_left" | "expired_unreviewed";

export type ReturnDraftRecord = {
  draftId: string;
  companyId: string;
  shopId: string;
  runId: string;
  matterId: string;
  /** null when no recorded bill says who supplied the batch. */
  distributor: string | null;
  lines: ReturnLine[];
  fingerprint: string;
  asOf: string;
  throughDate: string;
  version: number;
  status: ReturnDraftStatus;
  /** The one link that works now. A fresh link replaces it, which revokes the old one. */
  tokenHash: string | null;
  linkExpiresAt: number | null;
  preparedRecordId: string;
  createdAt: number;
  updatedAt: number;
};

export type OutboxPayloads = {
  "drafts.prepared": { runId: string };
  "draft.decided": { runId: string; draftId: string };
  "distributor.confirmed": { runId: string; draftId: string; distributor: string; creditPkr: string; simulated: true };
  "run.ended": { runId: string };
};

export type OutboxEvent = {
  [T in keyof OutboxPayloads]: {
    eventId: string;
    companyId: string;
    type: T;
    payload: OutboxPayloads[T];
    createdAt: number;
  };
}[keyof OutboxPayloads];

/** An event the Queue has delivered, and when. Read in this order, so a reader can continue after the last one it saw. */
export type DeliveredEvent = { eventId: string; type: OutboxEvent["type"]; runId: string; at: number };
export type EventPosition = { at: number; eventId: string };

/** Written in one transaction. Every id is fixed by the caller, so a repeat changes nothing. */
export type RunChange = {
  matters?: Matter[];
  records?: CaseEntry[];
  drafts?: ReturnDraftRecord[];
  events?: OutboxEvent[];
};

export type DraftTransition = {
  draftId: string;
  expect: { status: ReturnDraftStatus; version: number; tokenHash?: string };
  patch: Partial<
    Pick<ReturnDraftRecord, "status" | "version" | "lines" | "fingerprint" | "tokenHash" | "linkExpiresAt" | "preparedRecordId">
  > & { updatedAt: number };
  records: CaseEntry[];
  events: OutboxEvent[];
};

export interface RunStore extends StartStore {
  listActiveCompanies(): Promise<string[]>;
  /** When the run was started, in ms, or null when this company has no such run. */
  startedAt(companyId: string, runId: string): Promise<number | null>;
  listShops(companyId: string): Promise<Array<{ shopId: string; ownerSubject: string | null }>>;
  /** Returns how many of the events were new. */
  commit(companyId: string, change: RunChange): Promise<number>;
  /** Moves the draft with its records and events, or does nothing and returns false. */
  transitionDraft(companyId: string, move: DraftTransition): Promise<boolean>;
  getDraft(companyId: string, draftId: string): Promise<ReturnDraftRecord | null>;
  listDrafts(companyId: string, filter: { runId?: string; shopId?: string }): Promise<ReturnDraftRecord[]>;
  listRecords(companyId: string, matterId: string): Promise<StoredCaseRow[]>;
  listUnpublished(companyId: string, limit: number): Promise<OutboxEvent[]>;
  markPublished(companyId: string, eventIds: string[], at: number): Promise<void>;
  /** Events of these types that the Queue consumer has handled, after this position, oldest first. */
  listDelivered(companyId: string, types: OutboxEvent["type"][], after: EventPosition, limit: number): Promise<DeliveredEvent[]>;
  wasConsumed(companyId: string, eventId: string): Promise<boolean>;
  /** Marks the event handled and writes its records together. False when already handled. */
  consumeOnce(companyId: string, input: { eventId: string; at: number; records: CaseEntry[] }): Promise<boolean>;
}

/** Stops a change that names another company before it reaches any store. */
export function assertOneCompany(companyId: string, change: RunChange): void {
  for (const rows of [change.matters, change.records, change.drafts, change.events]) {
    for (const row of rows ?? []) {
      if (row.companyId !== companyId) throw new Error(`a change for ${companyId} names another company`);
    }
  }
}
