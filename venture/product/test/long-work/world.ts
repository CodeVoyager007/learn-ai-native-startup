/** Two made-up shops with the expiry run behind the connector, and a client that speaks the 2026-07-28 protocol. */
import { introspectWorkflowInstance } from "cloudflare:test";
import { overrideExpiryRuntime, type ExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { expiryRunId } from "../../src/expiry-run/starter.ts";
import { cloudflareInstanceId } from "../../src/expiry-run/workflow-id.ts";
import { signInMcp } from "../mcp/client.ts";
import { MemoryRunStore } from "../step19-memory-store.ts";
import { testEnv, twoCompanies, type TenantWorld } from "../tenant/world.ts";

export const TASKS = "io.modelcontextprotocol/tasks";
export const EVENTS = "io.modelcontextprotocol/events";
/** What an app says it can do. An app that can show a form says elicitation. */
export const FORMS = { elicitation: { form: {} } };
export const EVERYTHING = { ...FORMS, extensions: { [TASKS]: {}, [EVENTS]: {} } };

export async function longWorld() {
  const w = await twoCompanies();
  const store = new MemoryRunStore();
  store.seedCompany(w.a, [{ shopId: "main", ownerSubject: w.ownerA.userId }]);
  store.seedCompany(w.b, [{ shopId: "main", ownerSubject: w.ownerB.userId }]);
  const runtime: ExpiryRuntime = {
    store, workers: w.workers, usage: w.usage, door: w.core.door, signer: w.core.signer, now: () => w.clock.now, signedIn: async () => null, webhookSecretFor: async () => null,
  };
  overrideExpiryRuntime(async () => runtime);
  const owner = (await signInMcp(w, w.ownerA)).token;
  const other = (await signInMcp(w, w.ownerB)).token;
  const runId = expiryRunId(w.a, "2026-12");
  const watch = () => introspectWorkflowInstance(testEnv.EXPIRY_RETURN, cloudflareInstanceId(runId));
  return { ...w, store, runtime, owner, other, runId, watch };
}
export type LongWorld = Awaited<ReturnType<typeof longWorld>>;

/** One request the way a 2026-07-28 app sends it, with what the app can do in every request. */
export async function modern(w: TenantWorld, token: string, method: string, params: Record<string, unknown> = {}, capabilities: unknown = {}) {
  const name = (params.name ?? params.uri ?? params.taskId) as string | undefined;
  const answer = await w.call("/mcp", {
    noOrigin: true,
    headers: {
      accept: "application/json, text/event-stream", authorization: `Bearer ${token}`,
      "mcp-protocol-version": "2026-07-28", "mcp-method": method, ...(name === undefined ? {} : { "mcp-name": name }),
    },
    body: {
      jsonrpc: "2.0", id: crypto.randomUUID(), method,
      params: {
        ...params,
        _meta: {
          "io.modelcontextprotocol/protocolVersion": "2026-07-28",
          "io.modelcontextprotocol/clientInfo": { name: "made-up-app", version: "1.0.0" },
          "io.modelcontextprotocol/clientCapabilities": capabilities,
        },
      },
    },
  });
  const data = answer.json ?? JSON.parse(/^data: (.*)$/m.exec(answer.text)?.[1] ?? "null");
  return { status: answer.status, text: answer.text, result: data?.result, error: data?.error };
}

export const ask = (w: TenantWorld, token: string, name: string, args: unknown, capabilities: unknown = FORMS) =>
  modern(w, token, "tools/call", { name, arguments: args }, capabilities);

/** The person's answer to the form, sent back with the sealed state exactly as the app received it. */
export const reply = (w: TenantWorld, token: string, name: string, args: unknown, requestState: string, action = "accept", capabilities: unknown = FORMS) =>
  modern(w, token, "tools/call", { name, arguments: args, requestState, inputResponses: { confirm: { action, content: {} } } }, capabilities);
