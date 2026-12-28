/**
 * Scripted model provider for slice A tests and local runs. It derives every
 * turn from the transcript (user text and tool results), calls no network and
 * needs no API key. The output is the same tool-call / text shape a live
 * model would produce.
 */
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
import type { ListExpiringStockView } from "../dsor/types.ts";
import { formatDraftRead, formatList, formatReturnProposed, OWNER_ASKED } from "./format.ts";

const OUT_OF_SCOPE_TEXT =
  "I can only read distributor bill photos, propose returns, and list batches expiring in the next 30 days. " +
  "I cannot record a sale, change stock, or compute a month's profit. Nothing was recorded.";

const NOT_A_BILL_TEXT = "This photo does not look like a distributor bill, so nothing was recorded.";

type DecideResult = {
  content: AssistantMessage["content"];
  stopReason: "stop" | "toolUse";
};

type ToolPayload = Record<string, unknown>;

function stringField(payload: ToolPayload, key: string): string {
  const value = payload[key];
  return typeof value === "string" ? value : "";
}

function errorText(payload: ToolPayload): string {
  const error = payload.error;
  if (typeof error === "object" && error !== null && typeof (error as { message?: unknown }).message === "string") {
    return (error as { message: string }).message;
  }
  return "Something went wrong, so nothing was recorded.";
}

function respondToToolResult(toolName: string | undefined, payload: ToolPayload): DecideResult {
  const text = (value: string): DecideResult => ({
    content: [{ type: "text", text: value }],
    stopReason: "stop",
  });
  const toolCall = (name: string): DecideResult => ({
    content: [
      {
        type: "toolCall",
        id: `call-${crypto.randomUUID()}`,
        name,
        arguments: {},
      },
    ],
    stopReason: "toolUse",
  });

  if (toolName === "read_bill_photo") {
    if (payload.is_bill !== true) return text(NOT_A_BILL_TEXT);
    return toolCall("save_bill_draft");
  }

  if (toolName === "save_bill_draft") {
    if (payload.ok !== true) return text(errorText(payload));
    const status = stringField(payload, "status");
    if (status === "draft_saved") {
      const draft = payload.draft;
      return text(formatDraftRead(draft && typeof draft === "object" ? (draft as never) : null, stringField(payload, "linkUrl") || null));
    }
    if (status === "duplicate") {
      const message = stringField(payload, "message");
      if (payload.differs === true) {
        return text(`${message}\n${typeof payload.linkUrl === "string" ? `Correction link: ${payload.linkUrl}` : OWNER_ASKED}`);
      }
      return text(message);
    }
    return text(stringField(payload, "message"));
  }

  if (toolName === "propose_return") {
    if (payload.ok !== true) return text(errorText(payload));
    if (stringField(payload, "status") === "proposal_saved") {
      const line = payload.line as { batch: string; medicine: string; quantity: number };
      return text(formatReturnProposed(line, stringField(payload, "linkUrl") || null));
    }
    return text(stringField(payload, "message"));
  }

  if (toolName === "list_expiring_stock") {
    if (payload.ok !== true) return text(errorText(payload));
    const view = payload.view as ListExpiringStockView | undefined;
    if (view === undefined) return text(errorText(payload));
    return text(formatList(view));
  }

  if (toolName === "search_documents") {
    const { data, summary } = payload as { data?: { quotes: Array<{ document: string; line: number; quote: string }>; mightHelp: { document: string; section: string } | null }; summary?: string };
    if (data === undefined) return text(errorText(payload));
    return text(data.quotes.length === 0 ? (summary ?? "").split(" One section")[0] + (data.mightHelp === null ? "" : ` This section might help: ${data.mightHelp.section}, in ${data.mightHelp.document}.`) : data.quotes.map((q) => `${q.document}, line ${q.line}: "${q.quote}"`).join("\n"));
  }

  return text("That tool is not available here. Nothing was recorded.");
}

function textOf(content: string | readonly { type: string; text?: string }[]): string {
  return typeof content === "string"
    ? content
    : content.map((part) => (part.type === "text" ? (part.text ?? "") : "")).join("\n");
}

function decide(messages: readonly Message[]): DecideResult {
  let lastUserIndex = -1;
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i].role === "user") {
      lastUserIndex = i;
      break;
    }
  }
  const question = lastUserIndex === -1 ? "" : textOf(messages[lastUserIndex].content);

  let lastToolResult: (typeof messages)[number] | undefined;
  for (let i = messages.length - 1; i > lastUserIndex; i -= 1) {
    if (messages[i].role === "toolResult") {
      lastToolResult = messages[i];
      break;
    }
  }

  if (lastToolResult !== undefined && lastToolResult.role === "toolResult") {
    let payload: ToolPayload = {};
    try {
      const parsed: unknown = JSON.parse(textOf(lastToolResult.content));
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) payload = parsed as ToolPayload;
    } catch {
      payload = {};
    }
    return respondToToolResult(lastToolResult.toolName, payload);
  }

  const ret = /\breturn\s+(\d+)\s+of\s+batch\s+([A-Za-z0-9._-]+)/i.exec(question);
  if (ret !== null) {
    return {
      content: [
        {
          type: "toolCall",
          id: `call-${crypto.randomUUID()}`,
          name: "propose_return",
          arguments: { batch: ret[2], quantity: Number(ret[1]) },
        },
      ],
      stopReason: "toolUse",
    };
  }

  if (/\b(rule|policy|allowed)\b/i.test(question)) {
    return {
      content: [{ type: "toolCall", id: `call-${crypto.randomUUID()}`, name: "search_documents", arguments: { question, inEnglish: question } }],
      stopReason: "toolUse",
    };
  }

  if (/expir/i.test(question)) {
    return {
      content: [
        {
          type: "toolCall",
          id: `call-${crypto.randomUUID()}`,
          name: "list_expiring_stock",
          arguments: {},
        },
      ],
      stopReason: "toolUse",
    };
  }

  if (/\b(photo|bill)\b/i.test(question)) {
    return {
      content: [
        {
          type: "toolCall",
          id: `call-${crypto.randomUUID()}`,
          name: "read_bill_photo",
          arguments: {},
        },
      ],
      stopReason: "toolUse",
    };
  }

  return { content: [{ type: "text", text: OUT_OF_SCOPE_TEXT }], stopReason: "stop" };
}

export function createSliceScriptedModels() {
  const model: Model<"openai-completions"> = {
    id: "scripted-slice-v1",
    name: "Scripted slice A model (no network, tests only)",
    api: "openai-completions",
    provider: "scripted",
    baseUrl: "https://scripted.invalid",
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    reasoning: false,
    contextWindow: 16384,
    maxTokens: 2048,
  };

  const zeroUsage = {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    totalTokens: 0,
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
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
      name: "Scripted slice A model",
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
