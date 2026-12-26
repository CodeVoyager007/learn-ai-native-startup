/**
 * Prepares one shop's return drafts and closes the run. Internal only: nothing
 * is sent and stock never changes. Every id is fixed by the run, the shop and
 * the distributor, so repeating a step writes nothing twice.
 */
import { sha256Hex, sha256HexOf } from "../dsor/canonical.ts";
import type { ReturnCandidatesView } from "../dsor/types.ts";
import { matterIdOf, type CaseEntry, type ExpiryCaseType } from "./case-file.ts";
import type { ReturnDraftRecord, ReturnLine } from "./run-store.ts";
import type { ExpiryRuntime } from "./runtime.ts";
import type { StartedBy } from "./starter.ts";

export type ShopRun = {
  runId: string;
  companyId: string;
  period: string;
  shopId: string;
  ownerSubject: string;
  asOf: string;
  startedBy?: StartedBy;
};

export type ShopStock = { view: ReturnCandidatesView; decisionId: string };

export function distributorKey(distributor: string | null): string {
  return distributor === null ? "" : distributor.trim().toLowerCase();
}

/** The lines for one distributor, in the door's order. */
export function linesFor(view: ReturnCandidatesView, distributor: string | null): ReturnLine[] {
  return view.items
    .filter((item) => distributorKey(item.distributor) === distributorKey(distributor))
    .map(({ medicine, batch, expiry, quantity, unitPricePkr, condition }) => ({
      medicine, batch, expiry, quantity, unitPricePkr, condition,
    }));
}

export function draftPreparedData(draft: Pick<ReturnDraftRecord, "draftId" | "distributor" | "lines" | "version">) {
  return { ...draft, status: "draft", credit: "unknown", rule: "selection is a draft, not an approved KSoR rule" };
}

/** The schedule acts for the shop's owner; the door checks that membership again in the database. */
export async function readShopStock(runtime: ExpiryRuntime, run: ShopRun): Promise<ShopStock> {
  const result = await runtime.door.listReturnCandidates(
    {
      companyId: run.companyId,
      shopId: run.shopId,
      subject: run.ownerSubject,
      role: "owner",
      auth: { method: "scheduled_run", detail: run.runId },
    },
    { asOf: run.asOf },
  );
  if (!result.ok) throw new Error(`the door refused the stock read: ${result.error.code}`);
  return { view: result.data, decisionId: result.decisionId };
}

function writer(runtime: ExpiryRuntime, run: Pick<ShopRun, "runId" | "companyId" | "shopId">) {
  const matterId = matterIdOf(run.runId, run.shopId);
  const now = runtime.now();
  const record = (id: string, type: ExpiryCaseType, data: Record<string, unknown>, extra: Partial<CaseEntry> = {}): CaseEntry => ({
    recordId: `${matterId}:${id}`,
    matterId,
    companyId: run.companyId,
    shopId: run.shopId,
    type,
    data,
    occurredAt: new Date(now).toISOString(),
    recordedAt: now,
    ...extra,
  });
  return { matterId, now, record };
}

const NO_LONGER = "The person who started this run may no longer start runs for this shop, so it stopped before making any drafts.";

/**
 * Asked again in the database before each step that matters, because a run can outlive someone's place in the shop.
 * A run from the monthly schedule was started by nobody: readShopStock checks the owner instead.
 */
export async function starterMayStill(runtime: ExpiryRuntime, run: ShopRun): Promise<boolean> {
  if (run.startedBy === undefined) return true;
  return runtime.door.may(
    { companyId: run.companyId, shopId: run.shopId, subject: run.startedBy.subject, role: "owner", auth: { method: "scheduled_run", detail: run.runId } },
    "start_expiry_run",
  );
}

const startedData = ({ runId, period, startedBy }: ShopRun) =>
  ({ runId, period, ...(startedBy ? { startedBy: startedBy.subject, requestId: startedBy.requestId } : {}) });
const matterFor = (run: ShopRun, matterId: string, openedAt: number) =>
  ({ matterId, companyId: run.companyId, shopId: run.shopId, runId: run.runId, period: run.period, openedAt });

/** Writes down why this shop's run stopped. closeRun announces the ending. */
export async function recordStopped(runtime: ExpiryRuntime, run: ShopRun): Promise<string> {
  const { matterId, now, record } = writer(runtime, run);
  await runtime.store.commit(run.companyId, {
    matters: [matterFor(run, matterId, now)],
    records: [record("started", "run_started", startedData(run)), record("ended", "run_ended", { status: "stopped", reason: NO_LONGER, drafts: 0, approved: 0 })],
  });
  return NO_LONGER;
}

/** Written before any draft exists, with the rules and stock evidence it relied on. */
export async function recordPrepareDecision(runtime: ExpiryRuntime, run: ShopRun, stock: ShopStock): Promise<void> {
  const { matterId, now, record } = writer(runtime, run);
  const { asOf, throughDate, items, evidenceId, ruleCitations } = stock.view;
  const basis = { evidenceId, dsorDecisionId: stock.decisionId, ksorVersions: ruleCitations };
  await runtime.store.commit(run.companyId, {
    matters: [matterFor(run, matterId, now)],
    records: [
      record("started", "run_started", startedData(run)),
      record("stock", "stock_checked", { asOf, throughDate, batches: items.length }, basis),
      record("decision", "prepare_decided", { decision: items.length === 0 ? "prepare nothing" : "prepare one draft per distributor" }, basis),
    ],
  });
}

export async function saveDrafts(runtime: ExpiryRuntime, run: ShopRun, { view }: ShopStock): Promise<{ drafts: number }> {
  const { matterId, now, record } = writer(runtime, run);
  const distributors = new Map(view.items.map((item) => [distributorKey(item.distributor), item.distributor]));
  const drafts: ReturnDraftRecord[] = [];
  const records: CaseEntry[] = [];
  // Named distributors first, unknown last.
  for (const key of [...distributors.keys()].sort((a, b) => (a === "" ? 1 : b === "" ? -1 : a.localeCompare(b)))) {
    const distributor = distributors.get(key) ?? null;
    const lines = linesFor(view, distributor);
    const draftId = `rdraft-${(await sha256Hex(JSON.stringify([matterId, key]))).slice(0, 32)}`;
    const prepared = record(`${draftId}:v1`, "draft_prepared", draftPreparedData({ draftId, distributor, lines, version: 1 }));
    records.push(prepared);
    drafts.push({
      draftId, companyId: run.companyId, shopId: run.shopId, runId: run.runId, matterId, distributor, lines,
      fingerprint: await sha256HexOf(lines), asOf: view.asOf, throughDate: view.throughDate, version: 1,
      status: "pending", tokenHash: null, linkExpiresAt: null, preparedRecordId: prepared.recordId, createdAt: now, updatedAt: now,
    });
  }
  if (drafts.length === 0) return { drafts: 0 };
  records.push(record("waiting", "waiting_on_owner", { runId: run.runId, drafts: drafts.length }));
  await runtime.store.commit(run.companyId, {
    records,
    drafts,
    events: [{
      eventId: `${matterId}:prepared`, companyId: run.companyId, type: "drafts.prepared", payload: { runId: run.runId }, createdAt: now,
    }],
  });
  return { drafts: drafts.length };
}

export async function prepareShopDrafts(runtime: ExpiryRuntime, run: ShopRun): Promise<{ drafts: number }> {
  const stock = await readShopStock(runtime, run);
  await recordPrepareDecision(runtime, run, stock);
  return saveDrafts(runtime, run, stock);
}

export type RunStatus = "reviewed" | "expired_unreviewed" | "nothing_to_return";

/** The result comes from the drafts, never from whether a wake-up arrived. Needs every draft closed. */
function resultOf(drafts: readonly ReturnDraftRecord[]): RunStatus {
  if (drafts.length === 0) return "nothing_to_return";
  return drafts.some((draft) => draft.status === "expired_unreviewed") ? "expired_unreviewed" : "reviewed";
}

/**
 * True when a review already ended, false while a draft still waits for the owner.
 * A restarted run repeats its steps, but nobody will send its review event again.
 */
export async function reviewAlreadyOver(
  runtime: ExpiryRuntime,
  run: { runId: string; companyId: string },
): Promise<boolean> {
  const drafts = await runtime.store.listDrafts(run.companyId, { runId: run.runId });
  return drafts.length > 0 && drafts.every((draft) => draft.status !== "pending");
}

/** Closes what the owner never decided, then writes the ending into each shop's case file. */
export async function closeRun(
  runtime: ExpiryRuntime,
  run: { runId: string; companyId: string; shopIds: string[] },
): Promise<{ status: RunStatus; drafts: number; approved: number }> {
  const { store } = runtime;
  const { runId, companyId } = run;
  for (const draft of await store.listDrafts(companyId, { runId })) {
    if (draft.status !== "pending") continue;
    await store.transitionDraft(companyId, {
      draftId: draft.draftId,
      expect: { status: "pending", version: draft.version },
      patch: { status: "expired_unreviewed", tokenHash: null, linkExpiresAt: null, updatedAt: runtime.now() },
      records: [],
      events: [],
    });
  }
  const drafts = await store.listDrafts(companyId, { runId });
  const records = run.shopIds.map((shopId) => {
    const mine = drafts.filter((draft) => draft.shopId === shopId);
    const approved = mine.filter((draft) => draft.status === "approved").length;
    return writer(runtime, { runId, companyId, shopId }).record("ended", "run_ended", { status: resultOf(mine), drafts: mine.length, approved });
  });
  await store.commit(companyId, {
    records,
    events: [{ eventId: `${runId}:ended`, companyId, type: "run.ended", payload: { runId }, createdAt: runtime.now() }],
  });
  return {
    status: resultOf(drafts),
    drafts: drafts.length,
    approved: drafts.filter((draft) => draft.status === "approved").length,
  };
}
