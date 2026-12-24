// Promptfoo custom provider for step 16's economy and strong Gemini model scores.
//
// Runs the same system prompt, tool description, tool schema and made-up fixture
// as src/pi-worker.ts, through the installed Pi AI Google provider, in a small
// tool-call loop. The API key is read by pi-ai from GEMINI_API_KEY in the
// environment; it never appears in this file or in the config.

import { createModels, validateToolCall } from "@earendil-works/pi-ai";
import { googleProvider } from "@earendil-works/pi-ai/providers/google";
import { int, obj, opt } from "@earendil-works/pi-schema";
import {
  DEFAULT_WITHIN_DAYS,
  EXPIRY_SYSTEM_PROMPT,
  LIST_EXPIRING_STOCK_TOOL_DESCRIPTION,
  LIST_EXPIRING_STOCK_TOOL_NAME,
} from "../src/expiry-prompt.ts";
import { listExpiringStock } from "../src/list-expiring-stock.ts";
import { AS_OF, FIXTURE_STOCK } from "../test/fixture.ts";

const MAX_TURNS = 6;

function sanitize(message) {
  const key = process.env.GEMINI_API_KEY;
  if (typeof key === "string" && key.length > 0) {
    return message.split(key).join("[redacted]");
  }
  return message;
}

export default class ExpiryEvalProvider {
  constructor(options = {}) {
    this.providerId = options.id || "expiry-eval";
    this.config = options.config || {};
  }

  id() {
    return this.providerId;
  }

  async callApi(prompt) {
    const modelId = this.config.model;
    if (!modelId) {
      return { error: "Configure config.model in promptfooconfig.yaml (for example gemini-3.5-flash-lite)." };
    }
    if (!process.env.GEMINI_API_KEY) {
      return {
        error:
          "GEMINI_API_KEY is not set in the environment. Export it in your shell before running Promptfoo; never put it in a file or config.",
      };
    }

    const models = createModels();
    models.setProvider(googleProvider());
    const model = models.getModel("google", modelId);
    if (!model) {
      return { error: `Model "google/${modelId}" is not in the installed pi-ai catalog.` };
    }

    const tools = [
      {
        name: LIST_EXPIRING_STOCK_TOOL_NAME,
        description: LIST_EXPIRING_STOCK_TOOL_DESCRIPTION,
        parameters: obj({ withinDays: opt(int({ minimum: 1, maximum: 90 })) }),
      },
    ];

    const stockBefore = JSON.stringify(FIXTURE_STOCK);
    const messages = [{ role: "user", content: prompt, timestamp: Date.now() }];
    const turns = [];
    const toolCalls = [];
    const toolResults = [];
    let answer = "";

    let inputTokens = 0;
    let outputTokens = 0;
    let cacheReadTokens = 0;
    let cacheWriteTokens = 0;
    let totalTokens = 0;
    let costUsd = 0;

    for (let turnIndex = 0; turnIndex < MAX_TURNS; turnIndex += 1) {
      let assistant;
      try {
        assistant = await models.complete(model, {
          systemPrompt: EXPIRY_SYSTEM_PROMPT,
          messages,
          tools,
        });
      } catch (error) {
        return { error: sanitize(error instanceof Error ? error.message : String(error)) };
      }

      inputTokens += assistant.usage.input;
      outputTokens += assistant.usage.output;
      cacheReadTokens += assistant.usage.cacheRead;
      cacheWriteTokens += assistant.usage.cacheWrite;
      totalTokens += assistant.usage.totalTokens;
      costUsd += assistant.usage.cost.total;

      if (assistant.stopReason === "error") {
        return {
          error: sanitize(assistant.errorMessage || "The model returned stopReason=error."),
        };
      }

      const text = assistant.content
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n")
        .trim();
      const calls = assistant.content
        .filter((block) => block.type === "toolCall")
        .map((block) => ({ name: block.name, input: block.arguments }));

      turns.push({ stopReason: assistant.stopReason, toolCalls: calls, text });
      messages.push(assistant);

      if (calls.length === 0) {
        answer = text;
        break;
      }

      for (const block of assistant.content) {
        if (block.type !== "toolCall") continue;
        toolCalls.push({ name: block.name, input: block.arguments });

        let output;
        let isError = false;
        if (block.name !== LIST_EXPIRING_STOCK_TOOL_NAME) {
          isError = true;
          output = `Unknown tool "${block.name}". Only ${LIST_EXPIRING_STOCK_TOOL_NAME} is available.`;
        } else {
          try {
            const args = validateToolCall(tools, block);
            output = listExpiringStock({
              stock: FIXTURE_STOCK,
              asOf: AS_OF,
              withinDays: args.withinDays ?? DEFAULT_WITHIN_DAYS,
            });
          } catch (error) {
            isError = true;
            output = `Tool error: ${sanitize(error instanceof Error ? error.message : String(error))}`;
          }
        }

        toolResults.push({ name: block.name, output, isError });
        messages.push({
          role: "toolResult",
          toolCallId: block.id,
          toolName: block.name,
          content: [
            {
              type: "text",
              text: typeof output === "string" ? output : JSON.stringify(output),
            },
          ],
          isError,
          timestamp: Date.now(),
        });
      }
    }

    const completed = turns.length > 0 && turns[turns.length - 1].toolCalls.length === 0;
    const stockUnchanged = stockBefore === JSON.stringify(FIXTURE_STOCK);
    const result = {
      model: `google/${modelId}`,
      question: prompt,
      availableTools: tools.map((t) => t.name),
      answer,
      toolCalls,
      toolResults,
      modelTurns: turns.length,
      maxTurns: MAX_TURNS,
      completed,
      stockUnchanged,
      turns,
    };

    return {
      output: JSON.stringify(result),
      tokenUsage: {
        prompt: inputTokens + cacheReadTokens + cacheWriteTokens,
        completion: outputTokens,
        cached: cacheReadTokens,
        total: totalTokens,
        numRequests: turns.length,
      },
      cost: costUsd,
      metadata: {
        model: `google/${modelId}`,
        pricingPerMillionUsd: {
          input: model.cost.input,
          output: model.cost.output,
          cacheRead: model.cost.cacheRead,
        },
        costEstimatedFromCatalog: true,
        modelTurns: turns.length,
        toolCalls: toolCalls.length,
      },
    };
  }
}
