/**
 * Asks the person before a tool does something that cannot be undone. An app that can show a form
 * gets one. Any other app gets the question and a code, and must call again with it.
 * Both are sealed for one person, shop, tool and set of values, for 10 minutes. The question and
 * the code decide nothing about who may act: the role is checked again on the second call.
 */
import { CLIENT_CAPABILITIES_META_KEY, createRequestStateCodec, inputRequired, inputResponse, type CallToolResult, type InputRequiredResult, type ServerContext } from "@modelcontextprotocol/server";
import { z } from "zod";
import { sha256HexOf } from "../dsor/canonical.ts";
import { resultOf, type SharedTool, type ToolCall } from "../tools/shared.ts";

const TTL_SECONDS = 10 * 60;
const KEY = "confirm";

/** How the question was put. A form is shown by the app itself. A code only comes back from the AI app. */
export type AskedBy = "form" | "code";
type Seal = { via: AskedBy; what: string };
export type Confirmation = { proceed: true; yesFrom?: AskedBy } | { proceed: false; outcome: "asked" | "refused"; askedBy?: AskedBy; value: CallToolResult | InputRequiredResult };

/** A sealed state says who asked, in a form nobody else can use or change. */
export const codecFor = ({ core, tenant }: ToolCall) =>
  createRequestStateCodec<Seal>({
    key: core.confirmKey,
    ttlSeconds: TTL_SECONDS,
    bind: () => JSON.stringify([tenant.companyId, tenant.shopId, tenant.subject]),
  });

export type Capabilities = { elicitation?: { form?: unknown; url?: unknown }; extensions?: Record<string, unknown> };
/** What the app says it can do. The 2026-07-28 protocol says it with every request; older apps say nothing here. */
export const capabilitiesOf = (ctx: ServerContext): Capabilities =>
  ((ctx.mcpReq.envelope as Record<string, unknown> | undefined)?.[CLIENT_CAPABILITIES_META_KEY] as Capabilities | undefined) ?? {};

const showsForms = ({ elicitation }: Capabilities) => elicitation !== undefined && (elicitation.form !== undefined || elicitation.url === undefined);

const HOW =
  " This cannot be undone from the chat, so the person is asked first. If the answer has needsConfirmation, nothing has happened yet: show them its question word for word, " +
  "and only if they say yes call again with the same values and its confirmationCode. Never answer for them.";

/** The tool as the connector offers it: the shared tool, plus the second call for apps without forms. */
export function asOffered(tool: SharedTool): Pick<SharedTool, "description" | "input" | "output"> {
  if (tool.confirm === undefined) return tool;
  return {
    description: tool.description + HOW,
    input: tool.input.extend({
      confirmationCode: z.string().max(2000).optional().describe("Only after the person said yes to the question: the code from needsConfirmation. Leave out the first time."),
    }),
    output: tool.output.partial().extend({ needsConfirmation: z.object({ question: z.string(), confirmationCode: z.string() }).optional() }),
  };
}

const plain = (text: string, isError: boolean): CallToolResult => ({ content: [{ type: "text", text }], ...(isError ? { isError } : { structuredContent: {} }) });
const no = (text: string): Confirmation => ({ proceed: false, outcome: "refused", value: plain(text, true) });

export async function confirmed(tool: SharedTool, call: ToolCall, given: Record<string, unknown>, ctx: ServerContext): Promise<Confirmation & { args: Record<string, unknown> }> {
  const { confirmationCode, ...args } = given;
  return { ...(await decide(tool, call, args, confirmationCode as string | undefined, ctx)), args };
}

async function decide(tool: SharedTool, call: ToolCall, args: Record<string, unknown>, code: string | undefined, ctx: ServerContext): Promise<Confirmation> {
  if (tool.confirm === undefined) return { proceed: true };
  const asked = await tool.confirm(call, args);
  if (!asked.ok) return no(asked.message);
  const { question } = asked;
  if (question === null) return { proceed: true };

  const codec = codecFor(call);
  const what = await sha256HexOf({ tool: tool.name, args });

  if (showsForms(capabilitiesOf(ctx))) {
    // The seal, its age and its owner were checked before this handler ran.
    const seal = ctx.mcpReq.requestState<Seal>();
    if (seal !== undefined) {
      if (seal.via !== "form" || seal.what !== what) return no("That answer was for a different request. Nothing was done. Ask again.");
      const answer = inputResponse(ctx.mcpReq.inputResponses, KEY);
      if (answer.kind === "elicit") {
        if (answer.action === "accept") return { proceed: true, yesFrom: "form" };
        return { proceed: false, outcome: "asked", askedBy: "form", value: plain(answer.action === "decline" ? "The person said no. Nothing was done." : "The person did not answer. Nothing was done.", false) };
      }
    }
    return {
      proceed: false, outcome: "asked", askedBy: "form",
      value: inputRequired({
        inputRequests: { [KEY]: inputRequired.elicit({ message: question, requestedSchema: { type: "object", properties: {} } }) },
        requestState: await codec.mint({ via: "form", what }, ctx),
      }),
    };
  }

  if (code === undefined) {
    return {
      proceed: false, outcome: "asked", askedBy: "code",
      value: resultOf({
        ok: true,
        summary: "Nothing has been done yet. Show the person the question in needsConfirmation word for word. Only if they say yes, call this tool again with the same values and the confirmationCode. It works for 10 minutes.",
        data: { needsConfirmation: { question, confirmationCode: await codec.mint({ via: "code", what }, ctx) } },
      }),
    };
  }
  let seal: Seal;
  try {
    seal = await codec.verify(code, ctx);
  } catch {
    return no("This confirmation code is not valid for this request, or it is older than 10 minutes. Nothing was done. Call again without a code to ask the person again.");
  }
  return seal.via === "code" && seal.what === what ? { proceed: true, yesFrom: "code" } : no("This confirmation code was for a different request. Nothing was done. Call again without a code to ask the person again.");
}
