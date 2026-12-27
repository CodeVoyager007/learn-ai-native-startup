/** The customer door's addresses. Anything not listed here is not public. */
import { handleMcp } from "../mcp/server.ts";
import { MCP_PATH } from "../tenant/auth.ts";
import { handleWhatsApp, WHATSAPP_PATH } from "../whatsapp/webhook.ts";
import { handleApi } from "./api.ts";
import { handlePublicApi, isPublicApi } from "./public-api.ts";
import { appPage } from "./pages.ts";
import { APPROVALS_PATH, customerCore, openCustomerAuth } from "./runtime.ts";

/** Better Auth's own company routes take a company ID, so they stay closed. Ours are in api.ts. */
const SIGN_IN_ROUTES = new Set([
  "POST /api/auth/sign-up/email", "POST /api/auth/sign-in/email", "POST /api/auth/sign-out", "POST /api/auth/revoke-other-sessions", "GET /api/auth/get-session",
]);

/** What an AI app needs to sign a person in: find us, register itself, ask the person, get a token. */
const CONNECT_ROUTES = new Set([
  "GET /.well-known/oauth-protected-resource", "GET /.well-known/oauth-protected-resource/mcp",
  "GET /.well-known/oauth-authorization-server/api/auth", "GET /api/auth/.well-known/openid-configuration", "GET /api/auth/jwks",
  "POST /api/auth/oauth2/register", "GET /api/auth/oauth2/authorize", "GET /api/auth/oauth2/public-client",
  "POST /api/auth/oauth2/consent", "POST /api/auth/oauth2/token", "POST /api/auth/oauth2/revoke",
]);
/** These also carry on an AI app's sign-in, when a person had to sign in first. */
const CONTINUES = new Set(["/api/auth/sign-in/email", "/api/auth/sign-up/email"]);
const PAGES = new Set(["/app", "/connect", APPROVALS_PATH]);

/** Null when the address is not one of ours. */
export async function handleCustomer(request: Request, env: Cloudflare.Env, ctx: ExecutionContext): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  const page = request.method === "GET" && PAGES.has(pathname);
  const route = `${request.method} ${pathname}`;
  const connect = CONNECT_ROUTES.has(route);
  const signIn = connect || SIGN_IN_ROUTES.has(route);
  const mcp = pathname === MCP_PATH;
  const api = pathname.startsWith("/api/v1/");
  if (!page && !signIn && !api && !mcp && pathname !== WHATSAPP_PATH) return null;

  const core = await customerCore(env);
  if (core === null) return null;
  if (page) return appPage(pathname === APPROVALS_PATH);
  if (pathname === WHATSAPP_PATH) return core.whatsapp === null ? null : handleWhatsApp(request, env, core.whatsapp);

  if (isPublicApi(pathname)) return handlePublicApi(request, env, core);

  const handle = openCustomerAuth(env, connect || mcp || CONTINUES.has(pathname));
  const { auth, close } = handle;
  try {
    if (mcp) return await handleMcp(request, env, core, auth);
    return signIn ? await auth.handler(request) : await handleApi(request, env, core, handle);
  } finally {
    ctx.waitUntil(close());
  }
}
