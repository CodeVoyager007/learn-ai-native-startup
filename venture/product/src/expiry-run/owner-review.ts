/**
 * The owner's side of the run. Each chat gives a fresh 24-hour link per draft,
 * which replaces the old one. On approval the door checks authority and reads
 * stock again; a draft that no longer matches is rebuilt, never approved blind.
 * Approving records the decision only. It does not change stock or send anything.
 */
import { buildApprovalUrl, type ApprovalTokenPayload } from "../approvals/link.ts";
import { formatDisplayDate } from "../dates.ts";
import { sha256HexOf } from "../dsor/canonical.ts";
import type { SignedIn, TenantContext } from "../dsor/types.ts";
import type { CaseEntry } from "./case-file.ts";
import { draftPreparedData, linesFor } from "./prepare.ts";
import type { OutboxEvent, ReturnDraftRecord } from "./run-store.ts";
import { LINK_TTL_MS, type ExpiryRuntime } from "./runtime.ts";

export type SurfacedDraft = Pick<ReturnDraftRecord, "draftId" | "distributor" | "lines"> & {
  token: string;
  url: string;
  expiresAt: number;
};

export async function surfaceReturnDrafts(runtime: ExpiryRuntime, tenant: TenantContext): Promise<SurfacedDraft[]> {
  const { store, signer } = runtime;
  const { companyId, shopId, subject, role } = tenant;
  const pending = (await store.listDrafts(companyId, { shopId })).filter((draft) => draft.status === "pending");
  if (pending.length === 0 || !(await runtime.door.mayReviewReturns(tenant))) return [];

  const surfaced: SurfacedDraft[] = [];
  for (const { draftId, distributor, lines, version } of pending) {
    const now = runtime.now();
    const expiresAt = now + LINK_TTL_MS;
    const token = await signer.sign({
      v: 1, lid: crypto.randomUUID(), pid: draftId, cid: companyId, sid: shopId, sub: subject, role, mode: "return", ver: version, exp: expiresAt,
    });
    const moved = await store.transitionDraft(companyId, {
      draftId,
      expect: { status: "pending", version },
      patch: { tokenHash: await signer.hashToken(token), linkExpiresAt: expiresAt, updatedAt: now },
      records: [],
      events: [],
    });
    if (moved) surfaced.push({ draftId, distributor, lines, token, url: buildApprovalUrl(signer.baseUrl, token), expiresAt });
  }
  return surfaced;
}

export function describeReturnDrafts(drafts: readonly SurfacedDraft[]): string {
  const parts = drafts.map(({ distributor, lines, url }) =>
    [
      `DRAFT return for ${distributor ?? "distributor not known"} (credit amount unknown):`,
      ...lines.map((line) => `- ${line.medicine}, batch ${line.batch}, ${line.quantity} pcs, ${line.condition === "expired" ? "expired" : "expires"} ${formatDisplayDate(line.expiry)}`),
      `Check it here (link works for 24 hours): ${url}`,
    ].join("\n"),
  );
  return [...parts, "Nothing has been sent to any distributor."].join("\n\n");
}

type Opened = { payload: ApprovalTokenPayload; tokenHash: string; draft: ReturnDraftRecord };

/** The link names one person, who must be the one signed in. */
async function open(runtime: ExpiryRuntime, token: string, person: SignedIn): Promise<Opened | "link_not_valid" | "already_decided"> {
  const verified = await runtime.signer.verify(token, runtime.now());
  if (!verified.ok || verified.payload.mode !== "return") return "link_not_valid";
  const { payload } = verified;
  if (payload.cid !== person.companyId || payload.sub !== person.subject) return "link_not_valid";
  const draft = await runtime.store.getDraft(payload.cid, payload.pid);
  if (draft === null || draft.shopId !== payload.sid) return "link_not_valid";
  if (draft.status !== "pending") return "already_decided";
  const tokenHash = await runtime.signer.hashToken(token);
  if (draft.tokenHash !== tokenHash) return "link_not_valid";
  return { payload, tokenHash, draft };
}

/** For the review page. Looking never decides anything. */
export async function openReturnDraft(
  runtime: ExpiryRuntime,
  token: string,
  person: SignedIn,
): Promise<{ status: "open"; draft: ReturnDraftRecord } | { status: "link_not_valid" | "already_decided" }> {
  const opened = await open(runtime, token, person);
  return typeof opened === "string" ? { status: opened } : { status: "open", draft: opened.draft };
}

export type DraftDecision = {
  status: "approved" | "rejected" | "stale_rebuilt" | "nothing_left" | "link_not_valid" | "already_decided" | "forbidden";
};

export async function decideReturnDraft(
  runtime: ExpiryRuntime,
  token: string,
  decision: "approve" | "reject",
  person: SignedIn,
): Promise<DraftDecision> {
  const opened = await open(runtime, token, person);
  if (typeof opened === "string") return { status: opened };
  const { payload, tokenHash, draft } = opened;
  const { companyId, shopId, runId, draftId, distributor, matterId, version } = draft;
  const tenant: TenantContext = {
    companyId, shopId, subject: payload.sub, role: payload.role, auth: { method: "approval_link", detail: payload.lid },
  };
  const now = runtime.now();
  const record = (id: string, type: CaseEntry["type"], data: Record<string, unknown>, extra: Partial<CaseEntry> = {}): CaseEntry => ({
    recordId: `${matterId}:${draftId}:${id}`, matterId, companyId, shopId, type, data,
    occurredAt: new Date(now).toISOString(), recordedAt: now, ...extra,
  });
  const decided: OutboxEvent = {
    eventId: `${draftId}:decided`, companyId, type: "draft.decided", payload: { runId, draftId }, createdAt: now,
  };
  const expect = { status: "pending" as const, version, tokenHash };
  const closed = { tokenHash: null, linkExpiresAt: null, updatedAt: now };

  if (decision === "reject") {
    if (!(await runtime.door.mayReviewReturns(tenant))) return { status: "forbidden" };
    const moved = await runtime.store.transitionDraft(companyId, {
      draftId, expect, patch: { ...closed, status: "rejected" },
      records: [record("rejected", "owner_rejected", { draftId, version, by: payload.sub })],
      events: [decided],
    });
    return { status: moved ? "rejected" : "already_decided" };
  }

  // The same window as the draft, so only a real stock change makes it stale.
  const fresh = await runtime.door.listReturnCandidates(tenant, { asOf: draft.asOf });
  if (!fresh.ok) {
    if (fresh.error.code === "FORBIDDEN" || fresh.error.code === "TENANT_SUSPENDED") return { status: "forbidden" };
    throw new Error(`the door refused the stock check: ${fresh.error.code}`);
  }
  const basis = {
    ksorVersions: fresh.data.ruleCitations, dsorDecisionId: fresh.decisionId, evidenceId: fresh.data.evidenceId,
  };
  const lines = linesFor(fresh.data, distributor);
  const fingerprint = await sha256HexOf(lines);

  if (fingerprint !== draft.fingerprint) {
    const next = version + 1;
    const status = lines.length === 0 ? "nothing_left" : "pending";
    const prepared = record(`v${next}`, "draft_prepared",
      { ...draftPreparedData({ draftId, distributor, lines, version: next }), reason: "stock changed before approval" },
      { ...basis, supersedesId: draft.preparedRecordId });
    const moved = await runtime.store.transitionDraft(companyId, {
      draftId, expect,
      patch: { ...closed, status, version: next, lines, fingerprint, preparedRecordId: prepared.recordId },
      records: [prepared],
      events: status === "nothing_left" ? [decided] : [],
    });
    if (!moved) return { status: "already_decided" };
    return { status: status === "nothing_left" ? "nothing_left" : "stale_rebuilt" };
  }

  const moved = await runtime.store.transitionDraft(companyId, {
    draftId, expect, patch: { ...closed, status: "approved" },
    records: [record("approved", "owner_approved", { draftId, version, by: payload.sub, credit: "unknown" }, basis)],
    events: [decided],
  });
  return { status: moved ? "approved" : "already_decided" };
}
