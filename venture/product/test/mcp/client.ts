/** An MCP client for tests: signs in the way Claude and ChatGPT do, then calls /mcp. Made-up people only. */
import { BASE, type Person, type TenantWorld } from "../tenant/world.ts";

export const CALLBACK = "https://ai-app.example/callback";
const RESOURCE = `${BASE}/mcp`;
const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");

/** ChatGPT registers without a secret ("none"). Claude asks for one and sends it back with the code. */
export type ClientKind = "none" | "client_secret_post";

export async function register(w: TenantWorld, name = "Made-up AI app", kind: ClientKind = "none") {
  const made = await w.call("/api/auth/oauth2/register", {
    body: { client_name: name, redirect_uris: [CALLBACK], token_endpoint_auth_method: kind, grant_types: ["authorization_code", "refresh_token"], response_types: ["code"] },
    headers: { "cf-connecting-ip": `192.0.2.${1 + Math.floor(Math.random() * 250)}` },
  });
  if (made.status >= 300) throw new Error(`register failed: ${made.status} ${made.text}`);
  return { clientId: made.json.client_id as string, secret: made.json.client_secret as string | undefined };
}

/** Register, authorize, consent, then swap the code for tokens. */
export async function signInMcp(w: TenantWorld, person: Person, accept = true, kind: ClientKind = "none") {
  const { clientId, secret } = await register(w, undefined, kind);
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  const query = new URLSearchParams({
    response_type: "code", client_id: clientId, redirect_uri: CALLBACK, code_challenge: challenge,
    code_challenge_method: "S256", state: "made-up-state", resource: RESOURCE, scope: "openid offline_access",
  });
  const asked = await w.call(`/api/auth/oauth2/authorize?${query}`, { cookie: person.cookie, redirect: "manual" });
  const consentPage = new URL(asked.headers.get("location") ?? asked.json?.url, BASE);
  if (consentPage.pathname !== "/connect") throw new Error(`no consent page: ${asked.status} ${consentPage}`);
  const agreed = await w.call("/api/auth/oauth2/consent", { cookie: person.cookie, body: { accept, oauth_query: consentPage.search.slice(1) } });
  const back = new URL(agreed.json.url);
  const code = back.searchParams.get("code");
  if (code === null) return { clientId, refused: back.searchParams.get("error"), token: "", refresh: "" };
  const swapped = await w.call("/api/auth/oauth2/token", {
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: CALLBACK, client_id: clientId, code_verifier: verifier, resource: RESOURCE, ...(secret ? { client_secret: secret } : {}) }).toString(),
    headers: { "content-type": "application/x-www-form-urlencoded" },
  });
  if (swapped.status !== 200) throw new Error(`token failed: ${swapped.status} ${swapped.text}`);
  return { clientId, refused: null, token: swapped.json.access_token as string, refresh: swapped.json.refresh_token as string };
}

export async function rpc(w: TenantWorld, token: string | null, method: string, params: unknown = {}) {
  const answer = await w.call("/mcp", {
    body: { jsonrpc: "2.0", id: 1, method, params },
    headers: { accept: "application/json, text/event-stream", ...(token === null ? {} : { authorization: `Bearer ${token}` }) },
    noOrigin: true,
  });
  const data = answer.json ?? JSON.parse(/^data: (.*)$/m.exec(answer.text)?.[1] ?? "null");
  return { status: answer.status, headers: answer.headers, text: answer.text, result: data?.result, error: data?.error };
}

export const callTool = (w: TenantWorld, token: string, name: string, args: unknown = {}) => rpc(w, token, "tools/call", { name, arguments: args });
/** Step 23: asks, then says yes with the code, the way an app without forms does. A refusal comes back as it is. */
export async function confirmTool(w: TenantWorld, token: string, name: string, args: Record<string, unknown> = {}) {
  const asked = await callTool(w, token, name, args);
  const code = asked.result?.structuredContent?.needsConfirmation?.confirmationCode as string | undefined;
  return code === undefined ? asked : callTool(w, token, name, { ...args, confirmationCode: code });
}
export const textOf = (answer: { result?: any }): string => (answer.result?.content ?? []).map((c: { text?: string }) => c.text ?? "").join("\n");
