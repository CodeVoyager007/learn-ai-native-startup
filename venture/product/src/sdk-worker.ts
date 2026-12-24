import { DurableObject } from "cloudflare:workers";
import {
  Agent,
  MaxTurnsExceededError,
  RunResult,
  Runner,
  RunState,
  tool,
  type RunContext,
} from "@openai/agents";
import {
  assistantMessage,
  functionCall,
  modelResponder,
  ScriptedModel,
  type RecordedModelCall,
  type ScriptedModelResponse,
} from "@openai/agents/testing";
import { listExpiringStock, ListExpiringStockInputSchema } from "./list-expiring-stock.ts";
import type { ListExpiringStockResult, StockBatch } from "../test/fixture.ts";

/**
 * Expiry-tracking worker on the OpenAI Agents SDK (spec.md section 5).
 *
 * One read-only tool, `list_expiring_stock`; shop and as-of come from the
 * runtime job context (RunContext), never from the model. Tests use the SDK's
 * ScriptedModel that derives its turns from the recorded request (including the
 * tool result), so no API key and no network call is ever needed.
 */

const SHOP = "demo-shop-1" as const;
const DEFAULT_WITHIN_DAYS = 30;
const MAX_TURNS = 10;
const JOB_KEY = "job";
const STATE_KEY = "run-state";
const LIST_TOOL_NAME = "list_expiring_stock";
const TOOL_CALL_ID = "call-list-expiring-stock-1";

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
  readonly stock: StockBatch[];
  readonly question: string;
};

type RunInput = {
  question: string;
  stock: unknown;
  asOf: string;
  withinDays?: number;
};

type TranscriptEntry = { role: string; kind?: string; name?: string };

type RawItem = {
  type?: unknown;
  role?: unknown;
  name?: unknown;
  content?: unknown;
  arguments?: unknown;
  output?: unknown;
};

function makeJob(input: RunInput): JobState {
  return {
    shop: SHOP,
    asOf: input.asOf,
    withinDays: input.withinDays ?? DEFAULT_WITHIN_DAYS,
    stock: input.stock as StockBatch[],
    question: input.question,
  };
}

const listExpiringStockTool = tool({
  name: LIST_TOOL_NAME,
  description:
    "List batches in this shop expiring from the runtime as-of date through " +
    "asOf + withinDays (inclusive, default 30 days) and their exact worth in PKR. " +
    "Read-only; shop and as-of are set by the runtime.",
  parameters: ListExpiringStockInputSchema,
  strict: true,
  execute: async (
    input: { withinDays?: number },
    context?: RunContext<JobState>,
  ): Promise<string> => {
    const job = context?.context;
    if (job === undefined || job.asOf === "") {
      throw new Error("No runtime job context for list_expiring_stock");
    }
    const result = listExpiringStock({
      stock: job.stock,
      asOf: job.asOf,
      withinDays: input.withinDays ?? job.withinDays,
    });
    return JSON.stringify(result);
  },
});

function formatPkr(amount: string): string {
  const [whole, fraction = "00"] = amount.split(".");
  return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${fraction}`;
}

function formatAnswer(result: ListExpiringStockResult): string {
  const lines = result.items.map(
    (item) =>
      `- ${item.batch} — ${item.medicine}, expires ${item.expiry}, Rs ${formatPkr(item.lineValuePkr)}`,
  );
  return (
    `Batches expiring in the next ${result.withinDays} days from this shop's ` +
    `stock records (as of ${result.asOf}):\n` +
    `${lines.join("\n")}\n` +
    `Total worth: Rs ${formatPkr(result.totalValuePkr)} ${result.currency}.`
  );
}

function asRawItems(items: readonly unknown[]): RawItem[] {
  return items.filter(
    (item): item is RawItem => typeof item === "object" && item !== null,
  );
}

function textFromContent(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((part) => {
      if (typeof part === "string") return part;
      if (typeof part === "object" && part !== null && "text" in part) {
        const text = (part as { text?: unknown }).text;
        return typeof text === "string" ? text : "";
      }
      return "";
    })
    .filter((text) => text !== "")
    .join("\n");
}

function textFromToolOutput(output: unknown): string {
  if (typeof output === "string") return output;
  if (Array.isArray(output)) {
    return output
      .map((part) => textFromToolOutput(part))
      .filter((text) => text !== "")
      .join("\n");
  }
  if (typeof output === "object" && output !== null) {
    const record = output as { text?: unknown; content?: unknown };
    if (typeof record.text === "string") return record.text;
    if (record.content !== undefined) return textFromContent(record.content);
  }
  return JSON.stringify(output);
}

function parseJsonLoose(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function requestItems(input: string | readonly unknown[]): RawItem[] {
  if (typeof input === "string") {
    return [{ role: "user", content: input }];
  }
  return asRawItems(input);
}

function lastUserText(items: readonly RawItem[]): string {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (item.role === "user") return textFromContent(item.content);
  }
  return "";
}

function isInScope(question: string): boolean {
  return (
    /expir/i.test(question) &&
    !/\b(record|sell|sale|profit|update|change stock)\b/i.test(question)
  );
}

function respond(call: RecordedModelCall): ScriptedModelResponse {
  const items = requestItems(call.request.input);
  if (!isInScope(lastUserText(items))) {
    return [assistantMessage(REFUSAL)];
  }

  let toolResult: RawItem | undefined;
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (item.type === "function_call_result" && item.name === LIST_TOOL_NAME) {
      toolResult = item;
      break;
    }
  }
  if (toolResult === undefined) {
    return [functionCall(LIST_TOOL_NAME, {}, { callId: TOOL_CALL_ID })];
  }

  // The answer is derived from the tool's result in the transcript, not from
  // hard-coded golden values.
  const result = JSON.parse(
    textFromToolOutput(toolResult.output),
  ) as ListExpiringStockResult;
  return [assistantMessage(formatAnswer(result))];
}

function createScriptedModel(): ScriptedModel {
  return new ScriptedModel([
    modelResponder(respond),
    modelResponder(respond),
  ]);
}

function createExpiryAgent(model: ScriptedModel): Agent<JobState> {
  return new Agent<JobState>({
    name: "expiry-tracking-worker",
    instructions: SYSTEM_PROMPT,
    tools: [listExpiringStockTool],
    model,
  });
}

const runner = new Runner({ tracingDisabled: true });

type View = {
  answer: string;
  toolCalls: Array<{ name: string; input: unknown }>;
  toolResults: Array<{ name: string; output: unknown }>;
  modelTurns: number;
  transcript: TranscriptEntry[];
};

function viewFromHistory(history: readonly unknown[], modelTurns: number): View {
  const toolCalls: Array<{ name: string; input: unknown }> = [];
  const toolResults: Array<{ name: string; output: unknown }> = [];
  const transcript: TranscriptEntry[] = [];
  let answer = "";

  for (const item of asRawItems(history)) {
    if (item.type === "function_call") {
      const name = typeof item.name === "string" ? item.name : "";
      transcript.push({ role: "assistant", kind: "tool_call", name });
      const rawArgs =
        typeof item.arguments === "string"
          ? item.arguments
          : JSON.stringify(item.arguments ?? {});
      toolCalls.push({ name, input: parseJsonLoose(rawArgs) });
    } else if (item.type === "function_call_result") {
      const name = typeof item.name === "string" ? item.name : "";
      transcript.push({ role: "toolResult", kind: "tool_result", name });
      toolResults.push({
        name,
        output: parseJsonLoose(textFromToolOutput(item.output)),
      });
    } else if (item.role === "assistant") {
      transcript.push({ role: "assistant", kind: "message" });
      const text = textFromContent(item.content);
      if (text !== "") answer = text;
    } else if (item.role === "user") {
      transcript.push({ role: "user", kind: "message" });
    }
  }

  return { answer, toolCalls, toolResults, modelTurns, transcript };
}

function availableToolNames(agent: Agent<JobState>): string[] {
  return agent.tools.map((t) =>
    "name" in t && typeof t.name === "string" ? t.name : "",
  );
}

function viewFromResult(
  result: { history: readonly unknown[]; rawResponses: readonly unknown[] },
  job: JobState,
  agent: Agent<JobState>,
) {
  return {
    ...viewFromHistory(result.history, result.rawResponses.length),
    stockAfter: job.stock,
    availableTools: availableToolNames(agent),
  };
}

export class SdkWorker extends DurableObject {
  #ctx: DurableObjectState;

  constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
    super(ctx, env);
    this.#ctx = ctx;
  }

  async run(input: RunInput) {
    const job = makeJob(input);
    await this.#ctx.storage.put(JOB_KEY, job);
    await this.#ctx.storage.delete(STATE_KEY);

    const agent = createExpiryAgent(createScriptedModel());
    const result = await runner.run(agent, input.question, {
      context: job,
      maxTurns: MAX_TURNS,
    });
    await this.#ctx.storage.put(STATE_KEY, result.state.toString());
    return viewFromResult(result, job, agent);
  }

  async start(input: RunInput) {
    // One tool round only: maxTurns: 1 stops the runner after the tool result
    // is in the saved state, before a second model call.
    const job = makeJob(input);
    await this.#ctx.storage.put(JOB_KEY, job);
    await this.#ctx.storage.delete(STATE_KEY);

    const agent = createExpiryAgent(createScriptedModel());
    try {
      const result = await runner.run(agent, input.question, {
        context: job,
        maxTurns: 1,
      });
      await this.#ctx.storage.put(STATE_KEY, result.state.toString());
      const view = viewFromResult(result, job, agent);
      return {
        status: "done" as const,
        modelTurns: view.modelTurns,
        toolCalls: view.toolCalls,
      };
    } catch (error) {
      if (!(error instanceof MaxTurnsExceededError) || error.state === undefined) {
        throw error;
      }
      const paused = new RunResult(error.state);
      const view = viewFromResult(paused, job, agent);
      if (view.modelTurns !== 1 || view.toolResults.length !== 1) {
        throw new Error("SDK worker did not pause after the first tool round");
      }
      await this.#ctx.storage.put(STATE_KEY, error.state.toString());
      return {
        status: "paused" as const,
        modelTurns: view.modelTurns,
        toolCalls: view.toolCalls,
      };
    }
  }

  async resume() {
    const job = await this.#ctx.storage.get<JobState>(JOB_KEY);
    const serialized = await this.#ctx.storage.get<string>(STATE_KEY);
    if (job === undefined || serialized === undefined) {
      throw new Error("SdkWorker has no saved run state to resume");
    }

    // A fresh agent and scripted model on purpose: nothing in memory from
    // start() is relied on, only the state saved in Durable Object storage.
    const agent = createExpiryAgent(createScriptedModel());
    const state = await RunState.fromString<JobState, Agent<JobState>>(
      agent,
      serialized,
    );
    const result = await runner.run(agent, state, { maxTurns: MAX_TURNS });
    await this.#ctx.storage.put(STATE_KEY, result.state.toString());
    return viewFromResult(result, job, agent);
  }

  async result() {
    return await this.resume();
  }
}
