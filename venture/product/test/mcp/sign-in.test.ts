/** Step 21: how an AI app signs a person in. Everyone here is made up. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { openCustomerAuth } from "../../src/customer/runtime.ts";
import { env } from "cloudflare:test";
import config from "../../cloudflare.config.ts?raw";
import { BASE, overrideCustomer, twoCompanies } from "../tenant/world.ts";
import { callTool, CALLBACK, rpc, signInMcp } from "./client.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.useRealTimers();
});

describe("step 21 sign-in", () => {
  it("sends an AI app without a token to the sign-in details, and serves them", async () => {
    const w = await twoCompanies();
    const refused = await rpc(w, null, "tools/list");
    expect(refused.status).toBe(401);
    const where = /resource_metadata="([^"]+)"/.exec(refused.headers.get("www-authenticate") ?? "")![1];
    const resource = await w.call(new URL(where).pathname);
    expect(resource.json).toMatchObject({ resource: `${BASE}/mcp`, authorization_servers: [`${BASE}/api/auth`] });
    const server = await w.call("/.well-known/oauth-authorization-server/api/auth");
    expect(server.json).toMatchObject({
      issuer: `${BASE}/api/auth`, authorization_endpoint: `${BASE}/api/auth/oauth2/authorize`, token_endpoint: `${BASE}/api/auth/oauth2/token`,
      registration_endpoint: `${BASE}/api/auth/oauth2/register`, code_challenge_methods_supported: ["S256"],
    });
  });

  // Claude hung up after about 10 seconds: one token call asks the database over 20 questions,
  // and each one crossed the world because the Worker ran near Claude, not near the database.
  it("runs next to the database, so an AI app gets its token before it gives up", () => {
    expect(config).toMatch(/placement: \{ region: "aws:ap-southeast-1" \}/);
  });

  it("signs in an AI app that uses a client secret, as Claude does", async () => {
    const w = await twoCompanies();
    const { token, refresh } = await signInMcp(w, w.ownerA, true, "client_secret_post");
    expect(refresh).toBeTruthy();
    expect((await callTool(w, token, "list_expiring_stock")).status).toBe(200);
  });

  it("refuses an expired, changed or made-up token, and the app's own cookie", async () => {
    const w = await twoCompanies();
    const { token } = await signInMcp(w, w.ownerA);
    expect((await callTool(w, token, "list_expiring_stock")).status).toBe(200);
    const [head, body, signature] = token.split(".");
    const claims = JSON.parse(atob(body.replaceAll("-", "+").replaceAll("_", "/")));
    expect(claims.aud).toContain(`${BASE}/mcp`);
    const forged = btoa(JSON.stringify({ ...claims, sub: w.ownerB.userId })).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
    for (const bad of [`${head}.${forged}.${signature}`, `${head}.${body}.`, "made-up"]) expect((await callTool(w, bad, "list_expiring_stock")).status).toBe(401);
    const cookie = await w.call("/mcp", { cookie: w.ownerA.cookie, noOrigin: true, body: { jsonrpc: "2.0", id: 1, method: "tools/list" } });
    expect(cookie.status).toBe(401);

    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 2 * 60 * 60 * 1000 });
    const late = await callTool(w, token, "list_expiring_stock");
    expect(late.status).toBe(401);
    expect(late.text).not.toContain("ALPHA-1");
  });

  it("asks the person first, and gives no token when they say no", async () => {
    const w = await twoCompanies();
    expect(await signInMcp(w, w.ownerA, false)).toMatchObject({ refused: "access_denied", token: "" });
    const page = await w.call("/connect");
    expect(page.status).toBe(200);
    expect(page.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
  });

  it("sends a signed-out person to the sign-in page and then on to the question", async () => {
    const w = await twoCompanies();
    const { clientId } = await signInMcp(w, w.ownerA, false);
    const query = new URLSearchParams({ response_type: "code", client_id: clientId, redirect_uri: CALLBACK, code_challenge: "x".repeat(43), code_challenge_method: "S256", state: "s", resource: `${BASE}/mcp`, scope: "openid" });
    const asked = await w.call(`/api/auth/oauth2/authorize?${query}`, { redirect: "manual" });
    const login = new URL(asked.headers.get("location")!, BASE);
    expect(login.pathname).toBe("/app");
    const signedIn = await w.call("/api/auth/sign-in/email", { body: { email: w.ownerA.email, password: "made-up owner-a password", oauth_query: login.search.slice(1) } });
    expect(new URL(signedIn.json.url, BASE).pathname).toBe("/connect");
  });

  it("never sends a code to an address the app did not register", async () => {
    const w = await twoCompanies();
    const { clientId } = await signInMcp(w, w.ownerA, false);
    const query = new URLSearchParams({ response_type: "code", client_id: clientId, redirect_uri: "https://evil.example/steal", code_challenge: "x".repeat(43), code_challenge_method: "S256", state: "s", resource: `${BASE}/mcp` });
    const asked = await w.call(`/api/auth/oauth2/authorize?${query}`, { cookie: w.ownerA.cookie, redirect: "manual" });
    expect(asked.headers.get("location") ?? "").not.toContain("evil.example");
  });

  it("refuses a signed-in person who has no shop, and keeps the rest of the sign-in server closed", async () => {
    const w = await twoCompanies();
    const stranger = await w.signUp("stranger");
    const { token } = await signInMcp(w, stranger);
    const refused = await rpc(w, token, "tools/list");
    expect(refused.status).toBe(403);
    for (const path of ["admin/oauth2/resources", "oauth2/create-client", "oauth2/get-clients", "token"]) {
      expect((await w.call(`/api/auth/${path}`, { cookie: w.ownerA.cookie })).status).toBe(404);
    }
    // The route list stops the last one first, so ask the sign-in server itself too: no token without the person's yes.
    const { auth } = openCustomerAuth(env as unknown as Cloudflare.Env, true);
    expect((await auth.handler(new Request(`${BASE}/api/auth/token`, { headers: { cookie: w.ownerA.cookie } }))).status).toBe(404);
  });
});
