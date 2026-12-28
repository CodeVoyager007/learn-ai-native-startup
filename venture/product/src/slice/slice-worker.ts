/**
 * Slice A Durable Object: one object per conversation, named
 * company:<companyId>:conversation:<conversationId>.
 *
 * It holds the Pi Durable harness (scripted model, the five slice tools and
 * the durable approval task), the fake DSoR adapter, the door, and a durable
 * outbox standing in for WhatsApp messages. Nothing here creates a cloud
 * resource; state lives in the Durable Object's own SQLite storage.
 */
import { embedderFor } from "../search/embed.ts";
import { approversLine, asksWhoApproves } from "../search/approvers.ts";
import { asksAboutSale, SALE_QUESTION, saleReply } from "../search/sale.ts";
import { searchDocuments } from "../search/search.ts";
import { createSearchDocumentsTool } from "../tools/search-documents.ts";
import { planMessage } from "../platform/context.ts";
import { underContract } from "../platform/guard.ts";
import { routeModel, type ModelEntry } from "../platform/models.ts";
import { NotAllowed, requireActive, WORKERS, type Activity, type WorkerId } from "../platform/workers.ts";
import { thingsIn, wipeAll } from "../deletion/wipe.ts";
import { DurableObject } from "cloudflare:workers";
import { BACKGROUND_CONTEXT } from "@earendil-works/chord/context";
import { createRegistry, defineExtension, Harness, ROOT_CONVERSATION_ID, section } from "@earendil-works/pi-durable";
import { openDurableObjectSqliteStorage } from "@earendil-works/pi-durable/storage/sqlite/cloudflare";
import type { Harness as HarnessType, Task, TaskId, Wake } from "@earendil-works/pi-durable";
import { createApprovalSigner } from "../approvals/link.ts";
import { customerCore, type CustomerCore } from "../customer/runtime.ts";
import { Door } from "../dsor/door.ts";
import { FakeAdapter, type FakeAdapterState } from "../dsor/fake-adapter.ts";
import type { FakeHook } from "../dsor/port.ts";
import type { ApprovalLinkInfo, OpenApprovalResult, SignedIn, StoreSnapshot, SubmitApprovalInput, SubmitApprovalResult, TenantContext } from "../dsor/types.ts";
import { ADMITTED_RULES_BUNDLE } from "../ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../ksor/rules.ts";
import { problemOf } from "../log.ts";
import { createListExpiringStockTool } from "../tools/list-expiring-stock.ts";
import { createReadBillPhotoTool } from "../tools/read-bill-photo.ts";
import { createProposeReturnTool } from "../tools/propose-return.ts";
import { createSaveBillDraftTool } from "../tools/save-bill-draft.ts";
import {
  ApprovalSignal,
  approvalTaskInput,
  createApprovalTask,
  REJECTED_TEXT,
  tellDecision,
  type ApprovalTaskInput,
  type ApprovalTaskState,
} from "./approval-task.ts";
import { describeReturnDrafts, surfaceReturnDrafts } from "../expiry-run/owner-review.ts";
import { expiryRuntime } from "../expiry-run/runtime.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import { correlationOf, outcomeOf, usageRow, type UsageRow } from "../usage.ts";
import { SendRefused, type Media } from "../whatsapp/graph.ts";
import { mayApprove } from "../tenant/roles.ts";
import { formatReturnProposed } from "./format.ts";
import { SliceHost, type ApprovalCompletion, type OutboxState } from "./host.ts";
import type { RecordedPhotoRead } from "./photo-reader.ts";
import { LIVE_SYSTEM_PROMPT, SLICE_SYSTEM_PROMPT } from "./prompt.ts";
import type {
  IssueLinkInput,
  ProposeReturnInput,
  ProposeReturnResult,
  ResendApprovalRpcInput,
  ResendApprovalRpcResult,
  ReceiveMessageInput,
  ReceiveMessageResult,
  SliceConfig,
  SliceRpc,
  SliceStateView,
  SliceTaskInfo,
  SliceTranscriptEntry,
  SubmitApprovalRpcInput,
  SubmitApprovalRpcResult,
  WhatsAppInput,
} from "./protocol.ts";
import { createSliceScriptedModels } from "./scripted-model.ts";
import { SliceJobDoc } from "./state.ts";

const ALARM_HEARTBEAT_MS = 60_000;
const WORKER = "chat-assistant" satisfies WorkerId;
const PAUSED_REPLY = "I am paused right now, so nothing was read or saved. Please try again later. Your stock list and approvals in the app still work.";
const READER_DOWN_REPLY = "The AI that reads bills is not answering right now, so nothing was read or saved. Please send the photo again later.";
const NO_MODEL_REPLY = "I can't use the AI for your shop yet, so I sent nothing to it and saved nothing. The app still shows your stock list and approvals.";
const DEFAULT_APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;

const CONFIG_KEY = "slice:config";
const ADAPTER_KEY = "slice:adapter-state";
const SIGNER_KEY = "slice:signer-key";
const CLOCK_BASE_KEY = "slice:clock-base";
const CLOCK_OFFSET_KEY = "slice:clock-offset";
const OUTBOX_KEY = "slice:outbox";
const NAME_KEY = "live:name";
const USAGE_KEY = "usage:waiting";
/** One key for each decision that is not yet known to be finished. Its value counts the tries. */
const DECIDING = "deciding:";
const MAX_DECISION_TRIES = 30; // one a minute
const LONGEST_REVIEW_MIN = 60;
const PHOTO_PART_BYTES = 1024 * 1024; // one stored value holds at most 2 MB
const WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_TEXT = 4000;

const UNLINKED_REPLY =
  "This number is not linked to a shop. Nothing was recorded. Ask the shop owner for a linking code.";

function textOf(content: string | readonly { type: string; text?: string }[]): string {
  return typeof content === "string"
    ? content
    : content.map((part) => (part.type === "text" ? (part.text ?? "") : "")).join("\n");
}

function emptyStoreSnapshot(): StoreSnapshot {
  return {
    companyId: "",
    companies: [],
    memberships: [],
    linkedNumbers: {},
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
    refusals: [],
    events: [],
  };
}

type ReturnLine = { batch: string; medicine: string; expiry: string; quantity: number };
const lineOf = ({ batch, medicine, expiry, quantity }: ReturnLine): ReturnLine => ({ batch, medicine, expiry, quantity });

/** WhatsApp refuses long texts, so they are cut at line ends. */
export function splitText(text: string, max = MAX_TEXT): string[] {
  const parts: string[] = [];
  let rest = text;
  while (rest.length > max) {
    const line = rest.lastIndexOf("\n", max);
    const cut = line > 0 ? line : max;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^\n/, "");
  }
  return rest === "" ? parts : [...parts, rest];
}

export class SliceWorker extends DurableObject implements SliceRpc {
  #ctx: DurableObjectState;
  #harness!: HarnessType;
  #modelRef!: { provider: string; modelId: string };
  #host!: SliceHost;
  #approvalTask!: Task<ApprovalTaskInput, ApprovalTaskState, null, object>;
  #configured = false;
  /** Set where the real ledger, models and WhatsApp are used. Null in step 18's local tests. */
  #core: CustomerCore | null = null;
  #fake: FakeAdapter | null = null;
  #instructions = SLICE_SYSTEM_PROMPT;
  #deliveries: Promise<void> = Promise.resolve();
  #clockBaseMs = Date.now();
  #clockOffsetMs = 0;
  #lockChain: Promise<void> = Promise.resolve();
  #adapterChain: Promise<void> = Promise.resolve();

  constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
    super(ctx, env);
    this.#ctx = ctx;
    void ctx.blockConcurrencyWhile(async () => {
      const fallback = Date.now() + ALARM_HEARTBEAT_MS;
      const current = await ctx.storage.getAlarm();
      if (current === null || current > fallback) await ctx.storage.setAlarm(fallback);

      const savedConfig = (await ctx.storage.get(CONFIG_KEY)) as SliceConfig | undefined;
      const savedAdapter = (await ctx.storage.get(ADAPTER_KEY)) as FakeAdapterState | undefined;
      const savedKey = (await ctx.storage.get(SIGNER_KEY)) as number[] | undefined;
      const savedBase = (await ctx.storage.get(CLOCK_BASE_KEY)) as number | undefined;
      const savedOffset = (await ctx.storage.get(CLOCK_OFFSET_KEY)) as number | undefined;
      if (typeof savedBase === "number") this.#clockBaseMs = savedBase;
      if (typeof savedOffset === "number") this.#clockOffsetMs = savedOffset;

      if (savedConfig === undefined) this.#core = await customerCore(env);
      if (this.#core !== null) this.#instructions = LIVE_SYSTEM_PROMPT;

      const savedOutbox = (await ctx.storage.get(OUTBOX_KEY)) as OutboxState | undefined;
      for (const message of savedOutbox?.messages ?? []) {
        if (message.delivery === "sending") message.delivery = "unknown";
      }
      this.#host = new SliceHost({
        sends: this.#core !== null,
        onAppend: () => void this.#deliver(),
        outbox: savedOutbox ?? { messages: [], keys: [] },
        persistOutbox: async (state) => {
          await this.#ctx.storage.put(OUTBOX_KEY, state);
        },
        now: () => this.#clockNow(),
      });
      this.#approvalTask = createApprovalTask(this.#host);

      if (savedConfig !== undefined && savedAdapter !== undefined && savedKey !== undefined) {
        await this.#activate(savedConfig, { ...savedAdapter, hooks: {} }, new Uint8Array(savedKey));
      }

      if (this.#core !== null) {
        const name = ctx.id.name ?? ((await ctx.storage.get(NAME_KEY)) as string | undefined);
        if (name !== undefined) {
          await ctx.storage.put(NAME_KEY, name);
          this.#goLive(this.#core, name);
        }
      }

      const extension = defineExtension({
        name: "expiry-slice",
        sections: [section("slice", () => this.#instructions, { tag: false })],
        tools: [
          underContract(WORKER, createReadBillPhotoTool(this.#host)),
          underContract(WORKER, createSaveBillDraftTool(this.#host, this.#approvalTask)),
          underContract(WORKER, createProposeReturnTool(this.#host, this.#approvalTask)),
          underContract(WORKER, createListExpiringStockTool(this.#host)),
          underContract(WORKER, createSearchDocumentsTool(this.#host)),
        ],
        tasks: [this.#approvalTask],
      });
      const registry = createRegistry();
      registry.install(extension);

      const { models, modelRef } = this.#core ?? createSliceScriptedModels();
      this.#modelRef = modelRef;

      const storage = await openDurableObjectSqliteStorage(ctx.storage);
      this.#harness = await Harness.open(
        storage,
        {
          models,
          registry,
          settings: { extensions: [extension] },
          onWake: (wake) => {
            void this.#arm(wake).catch(() => ctx.abort("Alarm write failed"));
          },
          now: () => this.#clockNow(),
        },
        BACKGROUND_CONTEXT,
      );
      await this.#arm(this.#harness.wake());
      this.#harness.resume();
    });
  }

  #clockNow(): number {
    if (this.#core !== null) return this.#core.now();
    return this.#clockBaseMs + this.#clockOffsetMs;
  }

  async #activate(config: SliceConfig, state: FakeAdapterState, key: Uint8Array): Promise<void> {
    const adapter = new FakeAdapter({
      state,
      onPersist: (next) => this.#persistAdapter(next),
    });
    const signer = await createApprovalSigner(key, { baseUrl: config.approvalBaseUrl });
    const rules = await loadAdmittedRules(ADMITTED_RULES_BUNDLE);
    const door = new Door({
      port: adapter,
      rules,
      signer,
      now: () => this.#clockNow(),
      approvalTtlMs: config.approvalTtlMs ?? DEFAULT_APPROVAL_TTL_MS,
    });
    this.#fake = adapter;
    this.#host.setRuntime(
      {
        companyId: config.companyId,
        asOf: config.asOf,
        withinDays: config.withinDays,
        conversation: this.#ctx.id.name ?? "",
        readPhoto: async (photoRef) => config.photoReads[photoRef],
        phoneOf: async (subject) => (subject === config.ownerSubject ? config.linkedNumber : null),
      },
      adapter,
      door,
    );
    this.#configured = true;
  }

  /** The company is in this object's own name, which our code made from the linked number's member. */
  #goLive(core: CustomerCore, name: string): void {
    const companyId = /^company:([A-Za-z0-9_-]+):conversation:/.exec(name)?.[1];
    if (companyId === undefined) throw new Error("this conversation's name has no company");
    this.#host.setRuntime(
      {
        companyId,
        get asOf() {
          return karachiDate(core.now());
        },
        withinDays: 30,
        conversation: name,
        readPhoto: (photoRef) => this.#readPhoto(core, photoRef),
        phoneOf: async (subject) => (await core.numbers.phoneOf(companyId, subject))?.phone ?? null,
        searchDocuments: (question, correlationId) =>
          searchDocuments({ documents: core.documents, embed: embedderFor(core, companyId, { correlationId, job: "question" }) }, companyId, question),
      },
      core.port,
      core.door,
    );
    this.#configured = true;
  }

  // ---------- photos and WhatsApp ----------

  async #savePhoto(photoRef: string, photo: Media): Promise<void> {
    const { storage } = this.#ctx;
    if ((await storage.get(`photo:${photoRef}`)) !== undefined) return;
    const parts = Math.ceil(photo.bytes.length / PHOTO_PART_BYTES);
    for (let i = 0; i < parts; i += 1) {
      await storage.put(`photo-part:${photoRef}:${i}`, photo.bytes.slice(i * PHOTO_PART_BYTES, (i + 1) * PHOTO_PART_BYTES));
    }
    await storage.put(`photo:${photoRef}`, { mime: photo.mime, parts, size: photo.bytes.length });
  }

  /** Read once and kept, so the draft is saved from exactly what was shown. */
  async #readPhoto(core: CustomerCore, photoRef: string): Promise<RecordedPhotoRead | undefined> {
    const { storage } = this.#ctx;
    const kept = (await storage.get(`photo-read:${photoRef}`)) as RecordedPhotoRead | undefined;
    if (kept !== undefined) return kept;
    const info = (await storage.get(`photo:${photoRef}`)) as { mime: string; parts: number; size: number } | undefined;
    if (info === undefined) return undefined;
    const bytes = new Uint8Array(info.size);
    for (let i = 0; i < info.parts; i += 1) {
      bytes.set((await storage.get(`photo-part:${photoRef}:${i}`)) as Uint8Array, i * PHOTO_PART_BYTES);
    }
    let read: RecordedPhotoRead;
    try {
      read = await core.readPhoto({ bytes, mime: info.mime });
    } catch (error) {
      await storage.put(`photo-failed:${photoRef}:${crypto.randomUUID()}`, core.now());
      throw error;
    }
    await storage.put(`photo-read:${photoRef}`, read);
    return read;
  }

  // ---------- usage ----------

  /** Kept here until the ledger has them, so a database that is down loses no row and breaks no job. */
  async #recordUsage(rows: UsageRow[]): Promise<void> {
    const core = this.#core;
    if (core === null) return;
    const { storage } = this.#ctx;
    const waiting = [...((await storage.get(USAGE_KEY)) as UsageRow[] | undefined) ?? [], ...rows];
    if (waiting.length === 0) return;
    if (rows.length > 0) await storage.put(USAGE_KEY, waiting);
    try {
      await core.usage.add(this.#host.config.companyId, waiting);
      const written = new Set(waiting.map((row) => row.usageId));
      const left = (((await storage.get(USAGE_KEY)) as UsageRow[] | undefined) ?? []).filter((row) => !written.has(row.usageId));
      await (left.length === 0 ? storage.delete(USAGE_KEY) : storage.put(USAGE_KEY, left));
    } catch (error) {
      console.error("usage rows are still waiting", problemOf(error));
      await this.#arm(this.#harness.wake());
    }
  }

  /** One row for each model call of this message, read from Pi's own record of the calls. */
  async #recordTurn(correlationId: string, photoRef: string | undefined): Promise<void> {
    const core = this.#core;
    if (core === null) return;
    const { companyId } = this.#host.config;
    const { storage } = this.#ctx;
    const job = photoRef === undefined ? "question" : "bill";
    const itemId = photoRef === undefined
      ? null
      : ((await core.port.listProposals(companyId)).find((p) => p.correlationId === correlationId)?.proposalId ?? null);
    const same = {
      companyId, correlationId, job, itemId, worker: WORKER, workerVersion: WORKERS[WORKER].version, dataClass: core.testShops.has(companyId) ? "made_up" : "shop",
    } as const;
    const rows: UsageRow[] = [];
    if (photoRef !== undefined) {
      const read = (await storage.get(`photo-read:${photoRef}`)) as RecordedPhotoRead | undefined;
      if (read?.usage !== undefined) rows.push(usageRow({ ...same, ...read.usage, usageId: `${correlationId}:photo`, work: "read_photo", at: core.now() }));
      for (const [key, at] of await storage.list<number>({ prefix: `photo-failed:${photoRef}:` })) {
        rows.push(usageRow({ ...same, usageId: `${correlationId}:photo-failed:${key.slice(-36)}`, work: "read_photo", failed: true, at }));
      }
    }
    const conversation = await this.#harness.conversation(ROOT_CONVERSATION_ID, BACKGROUND_CONTEXT);
    const newest = await conversation?.entries({ order: "descending" }, 200, undefined, BACKGROUND_CONTEXT);
    calls: for (const entry of newest?.items ?? []) {
      for (const [n, message] of (entry.model ?? []).entries()) {
        if (message.role === "user") break calls;
        if (message.role !== "assistant") continue;
        const { input, cacheRead, cacheWrite, output, cost } = message.usage;
        rows.push(usageRow({
          ...same, usageId: `${correlationId}:chat:${entry.id}:${n}`, work: "chat", model: message.model, tokensIn: input + cacheRead + cacheWrite, tokensOut: output,
          listUsd: cost.total, failed: message.stopReason === "error" || message.stopReason === "aborted", at: message.timestamp,
        }));
      }
    }
    await this.#recordUsage(rows);
    console.log(JSON.stringify({ event: "job", company: companyId, job, item: itemId, calls: rows.length, correlationId }));
  }

  /** Sends what is waiting, one at a time and at most once each. */
  #deliver(): Promise<void> {
    const core = this.#core;
    if (core === null || core.whatsapp === null) return Promise.resolve();
    const { sender } = core.whatsapp;
    const run = this.#deliveries.then(async () => {
      for (const { id, to, text } of this.#host.outbox.filter((m) => m.delivery === "waiting")) {
        const last = await core.numbers.lastInbound(to);
        // The phone may have moved to another shop since this was written. Then it is no longer ours to message.
        const ours = (await core.port.resolveLinkedNumber(to))?.companyId === this.#host.config.companyId;
        // WhatsApp allows free text only within 24 hours of the person's own message.
        if (!ours || last === null || core.now() - last >= WINDOW_MS) {
          await this.#host.setDelivery(id, "held");
          continue;
        }
        await this.#host.setDelivery(id, "sending");
        try {
          for (const part of splitText(text)) await sender.sendText(to, part);
          await this.#host.setDelivery(id, "sent");
        } catch (error) {
          await this.#host.setDelivery(id, error instanceof SendRefused ? "refused" : "unknown");
          console.error("a WhatsApp message was not confirmed as sent", problemOf(error));
        }
      }
    });
    this.#deliveries = run.catch(async (error) => {
      console.error("WhatsApp messages are still waiting", problemOf(error));
      await this.#arm(this.#harness.wake());
    });
    return this.#deliveries;
  }

  #persistAdapter(state: FakeAdapterState): Promise<void> {
    // Hooks are transient test controls; a revived object starts without them.
    const stored: FakeAdapterState = { ...state, hooks: {} };
    const run = this.#adapterChain.then(async () => {
      await this.#ctx.storage.put(ADAPTER_KEY, stored);
    });
    this.#adapterChain = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }

  #withLock<T>(fn: () => Promise<T>): Promise<T> {
    const run = this.#lockChain.then(fn, fn);
    this.#lockChain = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }

  async #arm(wake: Wake): Promise<void> {
    const { storage } = this.#ctx;
    const waitingRows = (await storage.get(USAGE_KEY)) !== undefined;
    const deciding = (await storage.list({ prefix: DECIDING, limit: 1 })).size > 0;
    const unsent = this.#core?.whatsapp != null && this.#host.outbox.some((m) => m.delivery === "waiting");
    // Read again after the waits above, so an older call never puts a newer alarm aside.
    const now = this.#harness?.wake() ?? wake;
    // A minute's heartbeat only while something is unfinished. A link that waits for a person rings at its end.
    const unfinished = wake.active || now.active || waitingRows || deciding || unsent;
    const times = [...(unfinished ? [Date.now() + ALARM_HEARTBEAT_MS] : []), ...(now.at === undefined ? [] : [now.at])];
    if (times.length === 0) await storage.deleteAlarm();
    else await storage.setAlarm(Math.min(...times));
  }

  override async alarm(): Promise<void> {
    await this.#arm({ ...this.#harness.wake(), active: true });
    this.#harness.resume();
    await this.#waitUntilResting(2000);
    await this.#deliver();
    await this.#recordUsage([]);
    if ((await this.#ctx.storage.list({ prefix: DECIDING, limit: 1 })).size > 0) await this.#withLock(() => this.#finishDecisions());
    await this.#arm(this.#harness.wake());
  }

  /** Decisions whose task ended, or never heard them. Each one is finished here, once. */
  async #finishDecisions(): Promise<void> {
    const { storage } = this.#ctx;
    for (const [key, tries] of await storage.list<number>({ prefix: DECIDING })) {
      const proposalId = key.slice(DECIDING.length);
      try {
        if (await this.#finishDecision(proposalId)) {
          await storage.delete(key);
          continue;
        }
      } catch (error) {
        console.error("a decision is still unfinished", problemOf(error));
      }
      if (tries + 1 < MAX_DECISION_TRIES) await storage.put(key, tries + 1);
      else {
        await storage.delete(key);
        console.error(JSON.stringify({ event: "decision_not_finished", item: proposalId, tries: tries + 1 }));
      }
    }
    await this.#deliver();
  }

  /** True when nothing is left to do. The door makes a repeat safe: a posting that exists is found, never written again. */
  async #finishDecision(proposalId: string): Promise<boolean> {
    const { config, adapter } = this.#host;
    const proposal = await adapter.getProposal(config.companyId, proposalId);
    if (proposal?.status !== "approved" && proposal?.status !== "rejected") return true;
    const approved = proposal.status === "approved";

    if (proposal.taskId !== null) {
      const taskId = proposal.taskId as TaskId<null>;
      const task = await this.#harness.getTask(taskId, BACKGROUND_CONTEXT);
      if (task !== undefined && task.state.status !== "terminal") {
        const key = proposal.signalKey ?? `${proposalId}:v${proposal.approvalVersion}`;
        await this.#arm({ ...this.#harness.wake(), active: true });
        const heard = await this.#harness.signal(taskId, ApprovalSignal, key, { decision: approved ? "approve" : "reject" }, BACKGROUND_CONTEXT);
        if (heard === "delivered" || heard === "duplicate") return !approved;
        // The deadline came first. The task is ending, so the next try does its work.
        if (heard === "closed") return false;
      }
    }
    const outcome: ApprovalCompletion = approved
      ? await this.#host.completeApproved({ companyId: config.companyId, proposalId })
      : { kind: "rejected", text: REJECTED_TEXT };
    const to = (await config.phoneOf(proposal.subject)) ?? "";
    await tellDecision(this.#host, { to, proposalId, version: proposal.approvalVersion }, outcome);
    return outcome.again !== true;
  }

  async #waitUntilResting(timeoutMs: number): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      this.#harness.resume();
      const inspection = await this.#harness.inspect(BACKGROUND_CONTEXT);
      const now = this.#clockNow();
      const busy = inspection.tasks.some(
        (task) =>
          task.state.kind !== "sleeping" ||
          (task.state.kind === "sleeping" && task.state.until !== undefined && task.state.until <= now),
      );
      const wake = this.#harness.wake();
      if (!busy && !wake.active) return;
      if (Date.now() >= deadline) return;
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
  }

  async #root() {
    return await this.#harness.root(BACKGROUND_CONTEXT, {
      agent: { model: this.#modelRef, instructions: this.#instructions },
    });
  }

  async #readAnswerText(answerId: number): Promise<string> {
    const conversation = await this.#harness.conversation(ROOT_CONVERSATION_ID, BACKGROUND_CONTEXT);
    if (conversation === undefined) return "";
    const { items } = await conversation.entries({ order: "ascending" }, 1000, undefined, BACKGROUND_CONTEXT);
    const entry = items.find((item) => item.id === answerId);
    if (entry === undefined || entry.model === undefined) return "";
    const parts: string[] = [];
    for (const message of entry.model) {
      if (message.role !== "assistant") continue;
      for (const block of message.content) {
        if (block.type === "text") parts.push(block.text);
      }
    }
    return parts.join("\n");
  }

  async #readTranscript(): Promise<SliceTranscriptEntry[]> {
    const conversation = await this.#harness.conversation(ROOT_CONVERSATION_ID, BACKGROUND_CONTEXT);
    if (conversation === undefined) return [];
    const { items } = await conversation.entries({ order: "ascending" }, 1000, undefined, BACKGROUND_CONTEXT);
    const transcript: SliceTranscriptEntry[] = [];
    for (const entry of items) {
      for (const message of entry.model ?? []) {
        if (message.role === "user") {
          transcript.push({ role: "user", text: textOf(message.content) });
        } else if (message.role === "assistant") {
          for (const block of message.content) {
            if (block.type === "toolCall") {
              transcript.push({ role: "assistant", toolName: block.name });
            } else if (block.type === "text") {
              transcript.push({ role: "assistant", text: block.text });
            }
          }
        } else if (message.role === "toolResult") {
          transcript.push({ role: "toolResult", toolName: message.toolName, text: textOf(message.content) });
        }
      }
    }
    return transcript;
  }

  // ---------- RPC: setup and inspection ----------

  async configure(config: SliceConfig): Promise<{ ok: true }> {
    if (this.#core !== null) throw new Error("configure is only for local tests on the made-up ledger");
    return await this.#withLock(async () => {
      const adapter = new FakeAdapter({
        onPersist: (next) => this.#persistAdapter(next),
      });
      adapter.seedCompany({
        companyId: config.companyId,
        name: config.companyName ?? config.companyId,
        status: "active",
        shops: [{ shopId: config.shopId, name: config.shopName ?? config.shopId }],
        memberships: [
          {
            subject: config.ownerSubject,
            role: "owner",
            status: "active",
            shopIds: [config.shopId],
          },
        ],
        linkedNumbers: [
          {
            phone: config.linkedNumber,
            shopId: config.shopId,
            subject: config.ownerSubject,
          },
        ],
        stock: config.stock.map((row) => ({
          medicine: row.medicine,
          batch: row.batch,
          expiry: row.expiry,
          quantity: row.quantity,
          unitPricePkr: row.unitPricePkr,
          shopId: config.shopId,
          classification: row.classification ?? "saleable",
        })),
      });
      await adapter.flush();

      this.#clockBaseMs = config.clockMs ?? Date.now();
      this.#clockOffsetMs = 0;
      await this.#ctx.storage.put(CLOCK_BASE_KEY, this.#clockBaseMs);
      await this.#ctx.storage.put(CLOCK_OFFSET_KEY, this.#clockOffsetMs);
      await this.#ctx.storage.put(CONFIG_KEY, config);

      const key = crypto.getRandomValues(new Uint8Array(32));
      await this.#ctx.storage.put(SIGNER_KEY, Array.from(key));

      const state = adapter.exportState();
      await this.#persistAdapter(state);
      await this.#activate(config, state, key);
      await this.#host.resetOutbox();
      return { ok: true as const };
    });
  }

  async describeState(): Promise<SliceStateView> {
    await this.#host.waitForDecideToSettle(200);
    if (this.#configured) await this.#waitUntilResting(250);
    const inspection = await this.#harness.inspect(BACKGROUND_CONTEXT);
    const liveTasks: SliceTaskInfo[] = inspection.tasks.map((task) => ({
      id: Number(task.record.id),
      kind: task.record.kind,
      state: task.state.kind,
    }));
    const wake = this.#harness.wake();
    const transcript = await this.#readTranscript();
    if (!this.#configured) {
      return {
        conversationName: this.#ctx.id.name ?? "",
        nowMs: this.#clockNow(),
        wake,
        store: emptyStoreSnapshot(),
        refusals: [],
        outbox: this.#host.outbox,
        transcript,
        liveTasks,
      };
    }
    const config = this.#host.config;
    const adapter = this.#host.adapter;
    return {
      conversationName: this.#ctx.id.name ?? "",
      nowMs: this.#clockNow(),
      wake,
      store: await adapter.snapshot(config.companyId),
      refusals: this.#fake === null ? [] : await adapter.listRefusals(),
      outbox: this.#host.outbox,
      transcript,
      liveTasks,
    };
  }

  async advanceClock(input: { ms: number }): Promise<{ nowMs: number }> {
    return await this.#withLock(async () => {
      this.#clockOffsetMs += input.ms;
      await this.#ctx.storage.put(CLOCK_OFFSET_KEY, this.#clockOffsetMs);
      await this.#arm({ ...this.#harness.wake(), active: true });
      return { nowMs: this.#clockNow() };
    });
  }

  async testSetStoreHook(input: { hook: FakeHook | null }): Promise<{ ok: true }> {
    return await this.#withLock(async () => {
      const adapter = this.#fake;
      if (adapter === null) throw new Error("hooks are only for the made-up ledger");
      adapter.setHook(this.#host.config.companyId, input.hook);
      await adapter.flush();
      await this.#persistAdapter(adapter.exportState());
      return { ok: true as const };
    });
  }

  // ---------- RPC: the conversation ----------

  async receiveMessage(input: ReceiveMessageInput): Promise<ReceiveMessageResult> {
    return await this.#withLock(() => this.#converse({ ...input, turn: crypto.randomUUID() }));
  }

  /** Called by the phone's inbox, perhaps twice for one message. The message id makes the second a no-op. */
  async receiveWhatsApp(input: WhatsAppInput): Promise<void> {
    if (this.#core === null) throw new Error("the customer door is not set up here");
    await this.#withLock(async () => {
      const { messageId, from, text, photo } = input;
      if (photo !== undefined) await this.#savePhoto(messageId, photo);
      const result = await this.#converse({ from, text, turn: messageId, ...(photo === undefined ? {} : { photoRef: messageId }) });
      if (result.refused) {
        await this.#host.appendOutbox({ to: from, proposalId: null, kind: "refusal", text: result.reply, dedupeKey: `refusal:${messageId}` });
      }
      await this.#deliver();
    });
  }

  async #converse(input: ReceiveMessageInput & { turn: string }): Promise<ReceiveMessageResult> {
      this.#host.turn = input.turn;
      const door = this.#host.door;
      const resolved = await door.resolveCaller(input.from);
      if (!resolved.ok) {
        if (resolved.error.code === "UNAUTHENTICATED") {
          await door.logRefusal(input.from, "unlinked_number", resolved.error.code);
          return { reply: UNLINKED_REPLY, refused: true };
        }
        await door.logRefusal(input.from, "forbidden_caller", resolved.error.code);
        return { reply: resolved.error.message, refused: true };
      }
      if (resolved.tenant.companyId !== this.#host.config.companyId) {
        throw new Error("this conversation belongs to another company");
      }

      // Is this worker on, and may its model see this shop's data? If not, nothing is sent and the person is told.
      const model = await this.#modelFor(resolved.tenant.companyId, input.photoRef === undefined ? "chat" : "read_photo");
      if (typeof model === "string") return { reply: model, refused: true };

      const correlationId = await correlationOf(this.#host.config.conversation, input.turn);
      await this.#harness.commit(async (tx) => {
        const job = await tx.doc(SliceJobDoc);
        job.correlationId = correlationId;
        job.from = input.from;
        job.photoRef = input.photoRef ?? null;
      }, BACKGROUND_CONTEXT);

      // Selling and expiry is answered by code, word for word, and no AI sees the question (src/search/sale.ts).
      if (this.#core !== null && input.photoRef === undefined && asksAboutSale(input.text) && (await door.may(resolved.tenant, "search_documents"))) {
        const answer = await this.#host.config.searchDocuments!({ question: input.text, inEnglish: SALE_QUESTION }, correlationId);
        const reply = saleReply({ found: answer.found, sale: answer.sale ?? "no shop rule" });
        await this.#host.appendOutbox({ to: input.from, proposalId: null, kind: "info", text: reply, dedupeKey: `info:${input.turn}` });
        this.#host.turn = undefined;
        return { reply };
      }

      const root = await this.#root();
      await this.#arm({ ...this.#harness.wake(), active: true });
      const submission = await root.submit({ type: "input", content: planMessage(input.text, model.maxCharsIn), requestId: input.turn }, BACKGROUND_CONTEXT);
      const settled = await submission.wait(BACKGROUND_CONTEXT);
      const said =
        settled.status === "done" && settled.type === "input"
          ? await this.#readAnswerText(settled.answer)
          : "";
      // Our own words, because a model that got no photo may call it "not a bill".
      const reply = (await this.#photoUnread(input.photoRef)) ? READER_DOWN_REPLY : await this.#withApprovers(resolved.tenant.companyId, input, said);

      const answered = this.#host.outbox.some((m) => m.turn === input.turn && m.kind === "draft_link" && m.to === input.from);
      if (!answered) {
        await this.#host.appendOutbox({
          to: input.from,
          proposalId: null,
          kind: "info",
          text: reply === "" ? "I could not answer that. Please try again in a few minutes." : reply,
          dedupeKey: `info:${input.turn}`,
        });
      }

      // The job is done and answered, so a failure to count it must not make it look failed.
      await this.#recordTurn(correlationId, input.photoRef).catch((error) => console.error("a job was not counted", correlationId, problemOf(error)));
      await this.#surfaceReturnDrafts(input.from, resolved.tenant);

      await this.#waitUntilResting(2000);
      await this.#arm(this.#harness.wake());
      this.#host.turn = undefined;
      return { reply };
  }

  /** The shop's real approvers, added by code once the AI is done, so no AI sees a name. A failure leaves the answer as it is. */
  async #withApprovers(companyId: string, { text, photoRef }: ReceiveMessageInput, said: string): Promise<string> {
    if (this.#core === null || photoRef !== undefined || said === "" || !asksWhoApproves(text)) return said;
    try {
      return `${said}\n\n${approversLine(await this.#core.access.approvers(companyId))}`;
    } catch (error) {
      console.error("the approvers were not added", problemOf(error));
      return said;
    }
  }

  /** The reader never answered for this photo. There is no other model to try, by the founder's policy. */
  async #photoUnread(photoRef: string | undefined): Promise<boolean> {
    if (this.#core === null || photoRef === undefined) return false;
    const { storage } = this.#ctx;
    if ((await storage.get(`photo-read:${photoRef}`)) !== undefined) return false;
    return (await storage.list({ prefix: `photo-failed:${photoRef}:`, limit: 1 })).size > 0;
  }

  async #modelFor(companyId: string, activity: Activity): Promise<ModelEntry | string> {
    const core = this.#core;
    const dataClass = core === null || core.testShops.has(companyId) ? "made_up" : "shop";
    if (core !== null) {
      try {
        await requireActive(core.workers, WORKER);
      } catch (error) {
        if (error instanceof NotAllowed) return PAUSED_REPLY;
        throw error;
      }
    }
    return routeModel({ worker: WORKER, activity, dataClass }) ?? NO_MODEL_REPLY;
  }

  /** Shows waiting return drafts with fresh links. A failure here never breaks the chat. */
  async #surfaceReturnDrafts(to: string, tenant: TenantContext): Promise<void> {
    try {
      const runtime = await expiryRuntime(this.env as Cloudflare.Env);
      if (runtime === null) return;
      const drafts = await surfaceReturnDrafts(runtime, tenant);
      if (drafts.length === 0) return;
      await this.#host.appendOutbox({
        to,
        proposalId: null,
        kind: "return_drafts",
        text: describeReturnDrafts(drafts),
        dedupeKey: `return-drafts:${this.#host.turn ?? crypto.randomUUID()}`,
      });
    } catch (error) {
      console.error("return drafts were not shown", problemOf(error));
    }
  }

  async openApprovalLink(input: { token: string; signedIn: SignedIn }): Promise<OpenApprovalResult> {
    return await this.#withLock(async () => {
      const opened = await this.#host.door.openApprovalLink(input.token, { asOf: this.#host.config.asOf, signedIn: input.signedIn });
      if (this.#core !== null && opened.status === "open") {
        const key = `opened:${opened.view.proposalId}`;
        if ((await this.#ctx.storage.get(key)) === undefined) await this.#ctx.storage.put(key, this.#core.now());
      }
      return opened;
    });
  }

  /** For the founder's deletion of a shop. Nothing works in this object until it starts again. */
  wipe(): Promise<number> {
    return this.#withLock(async () => {
      await this.#deliveries;
      return wipeAll(this.#ctx.storage);
    });
  }

  holds(): Promise<number> {
    return thingsIn(this.#ctx.storage);
  }

  async submitApproval(input: SubmitApprovalRpcInput): Promise<SubmitApprovalRpcResult> {
    return await this.#withLock(async () => {
      const config = this.#host.config;
      const door = this.#host.door;
      const adapter = this.#host.adapter;

      const submitInput: SubmitApprovalInput = { decision: input.decision };
      if (input.lines !== undefined) submitInput.lines = input.lines;
      if (input.returnQuantity !== undefined) submitInput.returnQuantity = input.returnQuantity;

      // Noted first: if this object stops now, the alarm finds the decision and finishes it.
      const deciding = await door.proposalOf(input.token);
      const noted = deciding === null ? null : `${DECIDING}${deciding}`;
      if (noted !== null) {
        await this.#ctx.storage.put(noted, 0);
        await this.#arm({ ...this.#harness.wake(), active: true });
      }

      let result;
      try {
        result = await door.submitApprovalLink(input.token, submitInput, { asOf: config.asOf, signedIn: input.signedIn });
      } catch (error) {
        return {
          status: "error" as const,
          error: {
            code: "ADAPTER_UNAVAILABLE" as const,
            message: error instanceof Error ? error.message : "The ledger could not be reached.",
            retry: "after_reconciliation" as const,
          },
        };
      }
      if (result.status === "error") {
        // A link used before may belong to a decision that was never finished.
        if (noted !== null) await this.#finishDecisions();
        return { status: "error", error: result.error };
      }
      await this.#recordDecision(result).catch((error) => console.error("a decision was not counted", problemOf(error)));

      const taskId = result.taskId as TaskId<null> | null;
      await this.#arm({ ...this.#harness.wake(), active: true });
      const delivered =
        taskId === null
          ? "not_found"
          : await this.#harness.signal(taskId, ApprovalSignal, result.signalKey, { decision: input.decision }, BACKGROUND_CONTEXT);
      if (delivered !== "delivered" && delivered !== "duplicate") {
        // No task is waiting, so the decision is finished here.
        await this.#finishDecisions();
      } else if (input.wait === false) {
        // The answer to the approver comes back on the page; this tells the sender on WhatsApp.
        return { status: result.status, reply: null };
      } else {
        await this.#harness.waitForTask(taskId as TaskId<null>, BACKGROUND_CONTEXT);
        await this.#waitUntilResting(2000);
        await this.#deliver();
        const after = await adapter.getProposal(result.companyId, result.proposalId);
        // Still "approved" means the stock list was not confirmed. The alarm tries again.
        if (noted !== null && after?.status !== "approved") await this.#ctx.storage.delete(noted);
        await this.#arm(this.#harness.wake());
      }

      const finalMessages = this.#host.outbox.filter(
        (message) =>
          message.proposalId === result.proposalId &&
          (message.kind === "bill_recorded" ||
            message.kind === "return_recorded" ||
            message.kind === "rejected" ||
            message.kind === "unknown"),
      );
      const last = finalMessages[finalMessages.length - 1];
      return { status: result.status, reply: last?.text ?? null };
    });
  }

  /** Whether the person had to correct it, and about how long they looked. */
  async #recordDecision(result: Exclude<SubmitApprovalResult, { status: "error" }>): Promise<void> {
    const core = this.#core;
    if (core === null) return;
    const { proposal, proposalId, companyId } = result;
    const openedAt = (await this.#ctx.storage.get(`opened:${proposalId}`)) as number | undefined;
    const changed = proposal.mode === "return" && proposal.confirmed?.returnLine?.quantity !== (proposal.draft as { quantity?: number }).quantity;
    await this.#recordUsage([usageRow({
      usageId: `${proposalId}:review`, companyId, correlationId: proposal.correlationId ?? (await correlationOf(proposalId)), itemId: proposalId,
      job: proposal.mode === "return" ? "return" : "bill", work: "review", at: core.now(),
      outcome: result.status === "rejected" ? "rejected" : changed ? "corrected" : outcomeOf(result.corrections),
      reviewMinutes: openedAt === undefined ? null : Math.min(LONGEST_REVIEW_MIN, Math.round((core.now() - openedAt) / 6000) / 10),
    })]);
    await this.#ctx.storage.delete(`opened:${proposalId}`);
  }

  async resendApproval(input: ResendApprovalRpcInput): Promise<ResendApprovalRpcResult> {
    return await this.#withLock(async () => {
      const door = this.#host.door;

      const resolved = await door.resolveCaller(input.from);
      if (!resolved.ok) {
        await door.logRefusal(
          input.from,
          resolved.error.code === "UNAUTHENTICATED" ? "unlinked_number" : "forbidden_caller",
          resolved.error.code,
        );
        return { ok: false as const, error: resolved.error };
      }
      return this.#reissue(resolved.tenant, input.proposalId, { notify: input.from, sendLinkTo: input.from });
    });
  }

  /** A fresh link for a signed-in owner or reviewer. They get it on the page, so no message is sent. */
  async issueApprovalLink({ signedIn, proposalId }: IssueLinkInput): Promise<ResendApprovalRpcResult> {
    return await this.#withLock(async () => {
      const { config, adapter } = this.#host;
      const membership = signedIn.companyId === config.companyId ? await adapter.getMembership(config.companyId, signedIn.subject) : undefined;
      const proposal = await adapter.getProposal(config.companyId, proposalId);
      if (membership === undefined || proposal === undefined) {
        return { ok: false as const, error: { code: "PROPOSAL_NOT_FOUND" as const, message: "That approval request was not found for this shop.", retry: "none" as const } };
      }
      const tenant: TenantContext = {
        companyId: config.companyId, shopId: proposal.shopId, subject: signedIn.subject, role: membership.role,
        auth: { method: "session", detail: "signed-in session" },
      };
      const notify = (await config.phoneOf(proposal.subject)) ?? "";
      return this.#reissue(tenant, proposalId, { notify, sendLinkTo: "" });
    });
  }

  /** A return proposed from Claude or ChatGPT, in the person's own conversation object. */
  async proposeReturn({ signedIn, shopId, batch, quantity, correlationId }: ProposeReturnInput): Promise<ProposeReturnResult> {
    return await this.#withLock(async () => {
      const { config, adapter, door } = this.#host;
      const membership = signedIn.companyId === config.companyId ? await adapter.getMembership(config.companyId, signedIn.subject) : undefined;
      if (membership === undefined) return { ok: false as const, message: "You are not allowed to act for this shop." };
      const tenant: TenantContext = {
        companyId: config.companyId, shopId, subject: signedIn.subject, role: membership.role,
        auth: { method: "oauth", detail: "connector in an AI app" },
      };
      // An AI app may repeat a call, so the same return that is still waiting is given back.
      const same = (await adapter.listProposals(config.companyId)).find(
        (p) =>
          p.mode === "return" && p.status === "pending_approval" && p.shopId === shopId && p.conversation !== undefined &&
          p.expiresAt > this.#clockNow() && "batch" in p.draft &&
          p.draft.batch.trim().toLowerCase() === batch.trim().toLowerCase() && p.draft.quantity === quantity,
      );
      if (same !== undefined) {
        if (!(await door.may(tenant, "record_return"))) return { ok: false as const, message: "Your role does not allow that." };
        return {
          ok: true as const, status: "already_waiting" as const, itemId: same.proposalId,
          line: lineOf(same.draft as ReturnLine), youMayApprove: mayApprove(tenant, same.subject),
        };
      }

      const result = await door.recordReturn(tenant, { batch, quantity }, { asOf: config.asOf });
      if (!result.ok) return { ok: false as const, message: result.error.message };
      const { data } = result;
      if (data.status === "refused") return { ok: false as const, message: data.message };
      const { link, line, proposalId } = data;
      await this.#waitForDecision(link, (await config.phoneOf(tenant.subject)) ?? "", correlationId);
      if (link.approver !== tenant.subject) {
        await this.#host.appendOutbox({
          to: (await config.phoneOf(link.approver)) ?? "",
          proposalId,
          kind: "draft_link",
          text: formatReturnProposed(line, link.url),
          dedupeKey: `draft_link:${proposalId}:v${link.version}`,
        });
      }
      await this.#waitUntilResting(2000);
      await this.#arm(this.#harness.wake());
      return { ok: true as const, status: "waiting_for_approval" as const, itemId: proposalId, line: lineOf(line), youMayApprove: mayApprove(tenant, tenant.subject) };
    });
  }

  /** Starts the task that sleeps until this link is used or expires, and notes it on the proposal. */
  async #waitForDecision(link: ApprovalLinkInfo, notify: string, correlationId?: string): Promise<void> {
    const { config, adapter } = this.#host;
    const root = await this.#root();
    await this.#arm({ ...this.#harness.wake(), active: true });
    const taskId = await root.commit(
      async (tx) =>
        await tx.createTask(this.#approvalTask, approvalTaskInput(link, notify, config.companyId), {
          ownership: { kind: "conversation" },
        }),
      BACKGROUND_CONTEXT,
    );
    const proposal = await adapter.getProposal(config.companyId, link.proposalId);
    if (proposal !== undefined) {
      proposal.taskId = Number(taskId);
      proposal.conversation = config.conversation;
      if (correlationId !== undefined) proposal.correlationId = correlationId;
      await adapter.saveProposal(proposal);
    }
  }

  async #reissue(
    tenant: TenantContext,
    requested: string,
    to: { notify: string; sendLinkTo: string },
  ): Promise<ResendApprovalRpcResult> {
      const { config, adapter, door } = this.#host;
      const before = await adapter.getProposal(config.companyId, requested);
      const oldTaskId = before?.taskId ?? null;

      const result = await door.resendApproval(tenant, requested);
      if (!result.ok) {
        return { ok: false as const, error: result.error };
      }
      const { proposalId, link } = result.data;

      if (oldTaskId !== null) {
        const oldTask = await this.#harness.getTask(oldTaskId as TaskId<null>, BACKGROUND_CONTEXT);
        if (oldTask !== undefined && oldTask.state.status !== "terminal") {
          await this.#harness.abortTask(oldTaskId as TaskId<null>, BACKGROUND_CONTEXT);
          await this.#harness.waitForTask(oldTaskId as TaskId<null>, BACKGROUND_CONTEXT);
        }
      }

      await this.#waitForDecision(link, to.notify);
      await this.#host.appendOutbox({
        to: to.sendLinkTo,
        proposalId,
        kind: "draft_link",
        text: link.url,
        dedupeKey: `draft_link:${proposalId}:v${link.version}`,
      });
      await this.#waitUntilResting(2000);
      await this.#arm(this.#harness.wake());
      return { ok: true as const, reply: `Here is a new approval link: ${link.url}`, token: link.token, url: link.url };
  }
}
