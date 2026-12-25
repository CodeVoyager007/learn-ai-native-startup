/** The customer door's addresses. Anything not listed here is not public. */
import { handleWhatsApp, WHATSAPP_PATH } from "../whatsapp/webhook.ts";
import { handleApi } from "./api.ts";
import { appPage } from "./pages.ts";
import { APPROVALS_PATH, customerCore, openCustomerAuth } from "./runtime.ts";

/** Better Auth's own company routes take a company ID, so they stay closed. Ours are in api.ts. */
const SIGN_IN_ROUTES = new Set([
  "POST /api/auth/sign-up/email", "POST /api/auth/sign-in/email", "POST /api/auth/sign-out", "GET /api/auth/get-session",
]);

/** Null when the address is not one of ours. */
export async function handleCustomer(request: Request, env: Cloudflare.Env, ctx: ExecutionContext): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  const page = request.method === "GET" && (pathname === "/app" || pathname === APPROVALS_PATH);
  const signIn = SIGN_IN_ROUTES.has(`${request.method} ${pathname}`);
  const api = pathname.startsWith("/api/v1/");
  if (!page && !signIn && !api && pathname !== WHATSAPP_PATH) return null;

  const core = await customerCore(env);
  if (core === null) return null;
  if (page) return appPage();
  if (pathname === WHATSAPP_PATH) return core.whatsapp === null ? null : handleWhatsApp(request, env, core.whatsapp);

  const { auth, close } = openCustomerAuth(env);
  try {
    return signIn ? await auth.handler(request) : await handleApi(request, env, core, auth);
  } finally {
    ctx.waitUntil(close());
  }
}
