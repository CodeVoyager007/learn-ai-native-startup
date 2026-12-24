/**
 * Slice A Durable Object: one object per conversation, named
 * company:<companyId>:conversation:<conversationId>.
 *
 * It holds the Pi Durable harness (scripted model, the five slice tools and
 * the durable approval task), the fake DSoR adapter, the door, and a durable
 * outbox standing in for WhatsApp messages. Nothing here creates a cloud
 * resource; state lives in the Durable Object's own SQLite storage.
 */
import { DurableObject } from "cloudflare:workers";
import { BACKGROUND_CONTEXT } from "@earendil-works/chord/context";
import { createRegistry, defineExtension, Harness, ROOT_CONVERSATION_ID, section } from "@earendil-works/pi-durable";
import { openDurableObjectSqliteStorage } from "@earendil-works/pi-durable/storage/sqlite/cloudflare";
import type { Harness as HarnessType, Task, TaskId, Wake } from "@earendil-works/pi-durable";
import { createApprovalSigner } from "../approvals/link.ts";
import { Door } from "../dsor/door.ts";
import { FakeAdapter, type FakeAdapterState } from "../dsor/fake-adapter.ts";
import type { FakeHook } from "../dsor/port.ts";
import type { OpenApprovalResult, StoreSnapshot, SubmitApprovalInput, TenantContext } from "../dsor/types.ts";
import { ADMITTED_RULES_BUNDLE } from "../ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../ksor/rules.ts";
import { createConfirmBillTool } from "../tools/confirm-bill.ts";
import { createListExpiringStockTool } from "../tools/list-expiring-stock.ts";
import { createReadBillPhotoTool } from "../tools/read-bill-photo.ts";
import { createRecordReturnTool } from "../tools/record-return.ts";
import { createSaveBillDraftTool } from "../tools/save-bill-draft.ts";
import {
  ApprovalSignal,
  approvalTaskInput,
  createApprovalTask,
  type ApprovalTaskInput,
  type ApprovalTaskState,
} from "./approval-task.ts";
import { describeReturnDrafts, surfaceReturnDrafts } from "../expiry-run/owner-review.ts";
import { expiryRuntime } from "../expiry-run/runtime.ts";
import { SliceHost, type OutboxState } from "./host.ts";
import { SLICE_SYSTEM_PROMPT } from "./prompt.ts";
import type {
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
} from "./protocol.ts";
import { createSliceScriptedModels } from "./scripted-model.ts";
import { SliceJobDoc } from "./state.ts";

const ALARM_HEARTBEAT_MS = 60_000;
const DEFAULT_APPROVAL_TTL_MS = 24 * 60 * 60 * 1000;

const CONFIG_KEY = "slice:config";
const ADAPTER_KEY = "slice:adapter-state";
const SIGNER_KEY = "slice:signer-key";
const CLOCK_BASE_KEY = "slice:clock-base";
const CLOCK_OFFSET_KEY = "slice:clock-offset";
const OUTBOX_KEY = "slice:outbox";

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

export class SliceWorker extends DurableObject implements SliceRpc {
  #ctx: DurableObjectState;
  #harness!: HarnessType;
  #modelRef!: { provider: string; modelId: string };
  #host!: SliceHost;
  #approvalTask!: Task<ApprovalTaskInput, ApprovalTaskState, null, object>;
  #configured = false;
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

      const savedOutbox = (await ctx.storage.get(OUTBOX_KEY)) as OutboxState | undefined;
      this.#host = new SliceHost({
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

      const extension = defineExtension({
        name: "expiry-slice",
        sections: [section("slice", () => SLICE_SYSTEM_PROMPT, { tag: false })],
        tools: [
          createReadBillPhotoTool(this.#host),
          createSaveBillDraftTool(this.#host, this.#approvalTask),
          createConfirmBillTool(this.#host),
          createRecordReturnTool(this.#host, this.#approvalTask),
          createListExpiringStockTool(this.#host),
        ],
        tasks: [this.#approvalTask],
      });
      const registry = createRegistry();
      registry.install(extension);

      const { models, modelRef } = createSliceScriptedModels();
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
    this.#host.setRuntime(config, adapter, door);
    this.#configured = true;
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
    const heartbeat = Date.now() + ALARM_HEARTBEAT_MS;
    const at = wake.at === undefined ? heartbeat : Math.min(heartbeat, wake.at);
    await this.#ctx.storage.setAlarm(at);
  }

  override async alarm(): Promise<void> {
    await this.#arm({ ...this.#harness.wake(), active: true });
    this.#harness.resume();
    await this.#waitUntilResting(2000);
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
      agent: { model: this.#modelRef, instructions: SLICE_SYSTEM_PROMPT },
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
            role: "owner",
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
      refusals: await adapter.listRefusals(),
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
      const adapter = this.#host.adapter;
      adapter.setHook(this.#host.config.companyId, input.hook);
      await adapter.flush();
      await this.#persistAdapter(adapter.exportState());
      return { ok: true as const };
    });
  }

  // ---------- RPC: the conversation ----------

  async receiveMessage(input: ReceiveMessageInput): Promise<ReceiveMessageResult> {
    return await this.#withLock(async () => {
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

      await this.#harness.commit(async (tx) => {
        const job = await tx.doc(SliceJobDoc);
        job.from = input.from;
        job.photoRef = input.photoRef ?? null;
      }, BACKGROUND_CONTEXT);

      const root = await this.#root();
      const outboxBefore = this.#host.outbox.length;

      await this.#arm({ ...this.#harness.wake(), active: true });
      const submission = await root.submit({ type: "input", content: input.text }, BACKGROUND_CONTEXT);
      const settled = await submission.wait(BACKGROUND_CONTEXT);
      const reply =
        settled.status === "done" && settled.type === "input"
          ? await this.#readAnswerText(settled.answer)
          : "";

      const appended = this.#host.outbox.slice(outboxBefore);
      if (!appended.some((message) => message.kind === "draft_link")) {
        await this.#host.appendOutbox({
          to: input.from,
          proposalId: null,
          kind: "info",
          text: reply,
          dedupeKey: `info:${crypto.randomUUID()}`,
        });
      }

      await this.#surfaceReturnDrafts(input.from, resolved.tenant);

      await this.#waitUntilResting(2000);
      await this.#arm(this.#harness.wake());
      return { reply };
    });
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
        dedupeKey: `return-drafts:${crypto.randomUUID()}`,
      });
    } catch (error) {
      console.error("return drafts were not shown", error instanceof Error ? error.message : "unknown error");
    }
  }

  async openApprovalLink(input: { token: string }): Promise<OpenApprovalResult> {
    return await this.#withLock(async () => {
      return await this.#host.door.openApprovalLink(input.token, { asOf: this.#host.config.asOf });
    });
  }

  async submitApproval(input: SubmitApprovalRpcInput): Promise<SubmitApprovalRpcResult> {
    return await this.#withLock(async () => {
      const config = this.#host.config;
      const door = this.#host.door;
      const adapter = this.#host.adapter;

      const submitInput: SubmitApprovalInput = { decision: input.decision };
      if (input.lines !== undefined) submitInput.lines = input.lines;
      if (input.returnQuantity !== undefined) submitInput.returnQuantity = input.returnQuantity;

      let result;
      try {
        result = await door.submitApprovalLink(input.token, submitInput, { asOf: config.asOf });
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
        return { status: "error", error: result.error };
      }

      const proposal = await adapter.getProposal(result.companyId, result.proposalId);
      const taskIdValue = result.taskId ?? proposal?.taskId ?? null;
      if (taskIdValue === null) {
        return {
          status: "error",
          error: {
            code: "PROPOSAL_NOT_PENDING",
            message: "This approval request has no waiting approval task.",
            retry: "none",
          },
        };
      }
      const taskId = taskIdValue as unknown as TaskId<null>;

      await this.#arm({ ...this.#harness.wake(), active: true });
      const delivered = await this.#harness.signal(
        taskId,
        ApprovalSignal,
        result.signalKey,
        { decision: input.decision },
        BACKGROUND_CONTEXT,
      );
      if (delivered === "invalid") {
        return {
          status: "error",
          error: {
            code: "VALIDATION_ERROR",
            message: "The approval decision could not be delivered.",
            retry: "none",
          },
        };
      }
      if (delivered === "closed" || delivered === "not_found") {
        return {
          status: "error",
          error: {
            code: "OUTCOME_UNKNOWN",
            message: "The approval could not be delivered to the waiting run.",
            retry: "after_reconciliation",
          },
        };
      }

      if (input.wait === false) {
        return { status: result.status, reply: null };
      }

      await this.#harness.waitForTask(taskId, BACKGROUND_CONTEXT);
      await this.#waitUntilResting(2000);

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

  async resendApproval(input: ResendApprovalRpcInput): Promise<ResendApprovalRpcResult> {
    return await this.#withLock(async () => {
      const config = this.#host.config;
      const adapter = this.#host.adapter;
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

      const before = await adapter.getProposal(config.companyId, input.proposalId);
      const oldTaskId = before?.taskId ?? null;

      const result = await door.resendApproval(resolved.tenant, input.proposalId);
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

      const root = await this.#root();
      await this.#arm({ ...this.#harness.wake(), active: true });
      const newTaskId = await root.commit(
        async (tx) =>
          await tx.createTask(this.#approvalTask, approvalTaskInput(link, input.from, config.companyId), {
            ownership: { kind: "conversation" },
          }),
        BACKGROUND_CONTEXT,
      );

      const proposal = await adapter.getProposal(config.companyId, proposalId);
      if (proposal !== undefined) {
        proposal.taskId = Number(newTaskId);
        await adapter.saveProposal(proposal);
      }
      await this.#host.appendOutbox({
        to: input.from,
        proposalId,
        kind: "draft_link",
        text: link.url,
        dedupeKey: `draft_link:${proposalId}:v${link.version}`,
      });
      await this.#waitUntilResting(2000);
      await this.#arm(this.#harness.wake());
      return { ok: true as const, reply: `Here is a new approval link: ${link.url}`, token: link.token };
    });
  }
}
