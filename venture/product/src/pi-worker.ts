import { DurableObject } from "cloudflare:workers";
import { BACKGROUND_CONTEXT } from "@earendil-works/chord/context";
import type { JsonValue } from "@earendil-works/chord/json";
import {
  createAssistantMessageEventStream,
  type AssistantMessage,
  type AssistantMessageEventStream,
  type Message,
  type Model,
  type SimpleStreamOptions,
  type TranscriptContext,
} from "@earendil-works/pi-ai";
import { createModels, createProvider } from "@earendil-works/pi-ai/models";
import {
  createRegistry,
  defineDoc,
  defineExtension,
  defineTool,
  Harness,
  section,
  type Harness as HarnessType,
  type Wake,
} from "@earendil-works/pi-durable";
import { openDurableObjectSqliteStorage } from "@earendil-works/pi-durable/storage/sqlite/cloudflare";
import { int, obj, opt } from "@earendil-works/pi-schema";
import { listExpiringStock } from "./list-expiring-stock.ts";
import type { ListExpiringStockResult, StockBatch } from "../test/fixture.ts";

/**
 * Expiry-tracking worker on Pi Durable (spec.md section 5).
 *
 * One read-only tool, `list_expiring_stock`; shop and as-of come from the
 * runtime's job document, never from the model. Tests use a scripted provider
 * that derives its turns from the transcript (including the tool result), so no
 * API key and no network call is ever needed.
 */

const SHOP = "demo-shop-1" as const;
const DEFAULT_WITHIN_DAYS = 30;
const ALARM_HEARTBEAT_MS = 60_000;

const SYSTEM_PROMPT =
  "You are Ledger Desk's expiry-tracking worker for one shop. Your only job is to " +
  "answer which batches in this shop expire in the next 30 days and what they are " +
  "worth, using the read-only list_expiring_stock tool. The shop and as-of date " +
  "are supplied by the runtime, never by you. Never invent numbers or list batches " +
  "outside the tool result. Politely refuse anything else, such as recording a " +
  "sale, changing stock, or computing profit.";

const REFUSAL =
  "I can only list batches expiring in the next 30 days from this shop's stock " +
  "records and their worth. I cannot record a sale, change stock, or compute a " +
  "month's figures.";

type JobState = {
  readonly shop: string;
  readonly asOf: string;
  readonly withinDays: number;
  readonly stock: JsonValue;
  readonly question: string;
};

// Session-scoped job state: runtime context (shop, as-of, stock). The tool reads
// this document; model arguments cannot affect it.
const JobDoc = defineDoc<{
  shop: string;
  asOf: string;
  withinDays: number;
  stock: JsonValue;
  question: string;
}>({
  kind: "app.expiry-job",
  version: 1,
  scope: "session",
  initial: () => ({
    shop: "",
    asOf: "",
    withinDays: DEFAULT_WITHIN_DAYS,
    stock: [],
    question: "",
  }),
  checkpointWhen: () => false,
});

const ListExpiringStockParameters = obj({
  withinDays: opt(int({ minimum: 1, maximum: 90 })),
});

const listExpiringStockTool = defineTool({
  name: "list_expiring_stock",
  description:
    "List batches in this shop expiring from the runtime as-of date through " +
    "asOf + withinDays (inclusive, default 30 days) and their exact worth in PKR. " +
    "Read-only; shop and as-of are set by the runtime.",
  parameters: ListExpiringStockParameters,
  replay: "safe",
  execute: async (args, api, context) => {
    const job = await api.snapshot(JobDoc, context);
    if (job === undefined || job.asOf === "") {
      throw new Error("No runtime job context for list_expiring_stock");
    }
    const result = listExpiringStock({
      stock: job.stock as unknown as readonly StockBatch[],
      asOf: job.asOf,
      withinDays: args.withinDays ?? job.withinDays,
    });
    return {
      output: [{ type: "text", text: JSON.stringify(result) }],
    };
  },
});

const ExpiryExtension = defineExtension({
  name: "expiry-tracking",
  sections: [section("job", () => SYSTEM_PROMPT, { tag: false })],
  tools: [listExpiringStockTool],
});

function createScriptedModels() {
  const model: Model<"openai-completions"> = {
    id: "scripted-expiry-v1",
    name: "Scripted expiry model (no network, tests only)",
    api: "openai-completions",
    provider: "scripted",
    baseUrl: "https://scripted.invalid",
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    reasoning: false,
    contextWindow: 8192,
    maxTokens: 1024,
  };

  const zeroUsage = {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    totalTokens: 0,
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
  };

  const textOf = (
    content: string | readonly { type: string; text?: string }[],
  ): string =>
    typeof content === "string"
      ? content
      : content
          .map((part) => (part.type === "text" ? (part.text ?? "") : ""))
          .join("\n");

  const formatPkr = (amount: string): string => {
    const [whole, fraction = "00"] = amount.split(".");
    return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${fraction}`;
  };

  const decide = (messages: readonly Message[]): {
    content: AssistantMessage["content"];
    stopReason: "stop" | "toolUse";
  } => {
    const lastUser = [...messages]
      .reverse()
      .find((message) => message.role === "user");
    const question = lastUser ? textOf(lastUser.content) : "";
    const inScope =
      /expir/i.test(question) &&
      !/\b(record|sell|sale|profit|update|change stock)\b/i.test(question);

    if (!inScope) {
      return {
        content: [{ type: "text", text: REFUSAL }],
        stopReason: "stop",
      };
    }

    const toolResult = [...messages]
      .reverse()
      .find((message) => message.role === "toolResult");
    if (toolResult === undefined) {
      return {
        content: [
          {
            type: "toolCall",
            id: "call-list-expiring-stock-1",
            name: "list_expiring_stock",
            arguments: {},
          },
        ],
        stopReason: "toolUse",
      };
    }

    // The answer is derived from the tool's result in the transcript, not from
    // hard-coded golden values.
    const result = JSON.parse(
      textOf(toolResult.content),
    ) as ListExpiringStockResult;
    const lines = result.items.map(
      (item) =>
        `- ${item.batch} — ${item.medicine}, expires ${item.expiry}, Rs ${formatPkr(item.lineValuePkr)}`,
    );
    return {
      content: [
        {
          type: "text",
          text:
            `Batches expiring in the next ${result.withinDays} days from this shop's ` +
            `stock records (as of ${result.asOf}):\n` +
            `${lines.join("\n")}\n` +
            `Total worth: Rs ${formatPkr(result.totalValuePkr)} ${result.currency}.`,
        },
      ],
      stopReason: "stop",
    };
  };

  const stream = (
    modelRef: Model<"openai-completions">,
    context: TranscriptContext,
    _options?: SimpleStreamOptions,
  ): AssistantMessageEventStream => {
    const events = createAssistantMessageEventStream();
    const { content, stopReason } = decide(context.messages);
    const message: AssistantMessage = {
      role: "assistant",
      content,
      api: modelRef.api,
      provider: modelRef.provider,
      model: modelRef.id,
      usage: zeroUsage,
      stopReason,
      timestamp: Date.now(),
    };
    events.push({
      type: "start",
      partial: { ...message, content: [], stopReason: "pending" },
    });
    events.push({ type: "done", reason: stopReason, message });
    return events;
  };

  const models = createModels();
  models.setProvider(
    createProvider({
      id: "scripted",
      name: "Scripted expiry model",
      auth: {
        apiKey: {
          name: "Scripted test key",
          resolve: async () => ({ auth: { apiKey: "scripted" } }),
        },
      },
      models: [model],
      api: { stream, streamSimple: stream },
    }),
  );
  return { models, modelRef: { provider: "scripted", modelId: model.id } };
}

type Transcript = {
  answer: string;
  toolCalls: Array<{ name: string; input: unknown }>;
  toolResults: Array<{ name: string; output: unknown }>;
  modelTurns: number;
  transcript: Array<{ role: string; kind?: string; name?: string }>;
};

async function readTranscript(harness: HarnessType): Promise<Transcript> {
  const root = await harness.root(BACKGROUND_CONTEXT);
  const { items } = await root.entries(
    { order: "ascending" },
    1000,
    undefined,
    BACKGROUND_CONTEXT,
  );

  const toolCalls: Array<{ name: string; input: unknown }> = [];
  const toolResults: Array<{ name: string; output: unknown }> = [];
  const transcript: Array<{ role: string; kind?: string; name?: string }> = [];
  let modelTurns = 0;
  let answer = "";

  for (const entry of items) {
    for (const message of entry.model ?? []) {
      transcript.push({
        role: message.role,
        kind: entry.kind,
        name: message.role === "toolResult" ? message.toolName : undefined,
      });
      if (message.role === "assistant") {
        modelTurns += 1;
        for (const block of message.content) {
          if (block.type === "toolCall") {
            toolCalls.push({ name: block.name, input: block.arguments });
          } else if (block.type === "text") {
            answer = block.text;
          }
        }
      } else if (message.role === "toolResult") {
        const text = message.content
          .map((block) => (block.type === "text" ? block.text : ""))
          .join("\n");
        let output: unknown = text;
        try {
          output = JSON.parse(text);
        } catch {
          // Keep the plain text when the tool did not return JSON.
        }
        toolResults.push({ name: message.toolName, output });
      }
    }
  }

  return { answer, toolCalls, toolResults, modelTurns, transcript };
}

async function createHarness(
  storage: Awaited<ReturnType<typeof openDurableObjectSqliteStorage>>,
  onWake: (wake: Wake) => void,
) {
  const { models, modelRef } = createScriptedModels();
  const registry = createRegistry();
  registry.install(ExpiryExtension);
  const harness = await Harness.open(
    storage,
    {
      models,
      registry,
      settings: { extensions: [ExpiryExtension] },
      onWake,
    },
    BACKGROUND_CONTEXT,
  );
  return { harness, modelRef };
}

type RunInput = {
  question: string;
  stock: unknown;
  asOf: string;
  withinDays?: number;
};

export class PiWorker extends DurableObject {
  #ctx: DurableObjectState;
  #harness!: HarnessType;
  #modelRef!: { provider: string; modelId: string };

  constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
    super(ctx, env);
    this.#ctx = ctx;
    void ctx.blockConcurrencyWhile(async () => {
      const fallback = Date.now() + ALARM_HEARTBEAT_MS;
      const current = await ctx.storage.getAlarm();
      if (current === null || current > fallback) await ctx.storage.setAlarm(fallback);
      const storage = await openDurableObjectSqliteStorage(ctx.storage);
      const onWake = (wake: Wake) => {
        void this.#arm(wake).catch(() => ctx.abort("Alarm write failed"));
      };
      const opened = await createHarness(storage, onWake);
      this.#harness = opened.harness;
      this.#modelRef = opened.modelRef;
      await this.#arm(this.#harness.wake());
      this.#harness.resume();
    });
  }

  async #arm(wake: Wake): Promise<void> {
    // Always keep an alarm armed: the test runtime wakes the paused run through
    // the Durable Object alarm.
    const heartbeat = Date.now() + ALARM_HEARTBEAT_MS;
    const at = wake.at === undefined ? heartbeat : Math.min(heartbeat, wake.at);
    await this.#ctx.storage.setAlarm(at);
  }

  override async alarm(): Promise<void> {
    await this.#arm({ ...this.#harness.wake(), active: true });
    this.#harness.resume();
  }

  async #begin(input: RunInput, maxTurns?: number): Promise<void> {
    const root = await this.#harness.root(BACKGROUND_CONTEXT, {
      agent: {
        model: this.#modelRef,
        instructions: SYSTEM_PROMPT,
        maxTurns,
      },
    });
    await this.#harness.commit(
      async (tx) => {
        const draft = await tx.doc(JobDoc);
        draft.shop = SHOP;
        draft.asOf = input.asOf;
        draft.withinDays = input.withinDays ?? DEFAULT_WITHIN_DAYS;
        draft.stock = input.stock as JsonValue;
        draft.question = input.question;
      },
      BACKGROUND_CONTEXT,
    );
    await this.#arm({ ...this.#harness.wake(), active: true });
    await root.submit(
      { type: "input", content: input.question },
      BACKGROUND_CONTEXT,
    );
  }

  async #jobState(): Promise<JobState | undefined> {
    return (await this.#harness.snapshot(JobDoc, BACKGROUND_CONTEXT)) as
      | JobState
      | undefined;
  }

  async run(input: RunInput) {
    await this.#begin(input);
    const root = await this.#harness.root(BACKGROUND_CONTEXT);
    await root.waitForIdle(BACKGROUND_CONTEXT);

    const agent = await root.agent(BACKGROUND_CONTEXT);
    const view = await readTranscript(this.#harness);
    return {
      ...view,
      stockAfter: (await this.#jobState())?.stock,
      availableTools: agent.tools.map((tool) => tool.name),
    };
  }

  async start(input: RunInput) {
    // One tool round only: maxTurns: 1 ends the run after the tool results are
    // durable, leaving the context ready for a continue on resume().
    await this.#begin(input, 1);
    const root = await this.#harness.root(BACKGROUND_CONTEXT);
    await root.waitForIdle(BACKGROUND_CONTEXT);
    const view = await readTranscript(this.#harness);
    if (view.modelTurns !== 1 || view.toolResults.length !== 1) {
      throw new Error("Pi worker did not pause after the first tool round");
    }
    await this.#arm({ ...this.#harness.wake(), active: true });
    return {
      status: "paused" as const,
      modelTurns: view.modelTurns,
      toolCalls: view.toolCalls,
    };
  }

  async resume() {
    const root = await this.#harness.root(BACKGROUND_CONTEXT);
    const submission = await root.submit(
      { type: "continue" },
      BACKGROUND_CONTEXT,
    );
    await submission.wait(BACKGROUND_CONTEXT);
    const view = await readTranscript(this.#harness);
    return {
      ...view,
      stockAfter: (await this.#jobState())?.stock,
    };
  }

  async result() {
    return await this.resume();
  }
}
