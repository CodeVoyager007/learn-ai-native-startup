/**
 * Sign-in: Better Auth with its organization plugin, its tables in our own Neon.
 * A company is a Better Auth organization with the same id, and a person's user id
 * is their subject in the ledger.
 */
import { Pool } from "@neondatabase/serverless";
import { mcp } from "@better-auth/mcp";
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { jwt } from "better-auth/plugins/jwt";
import { organization } from "better-auth/plugins/organization";
import { memberAc, ownerAc } from "better-auth/plugins/organization/access";
import { signInLog } from "../log.ts";
import { AS_SIGN_IN } from "../neon-roles.ts";

export const MCP_PATH = "/mcp";
export const mcpResource = (baseUrl: string) => `${baseUrl}${MCP_PATH}`;

/**
 * Lets Claude, ChatGPT and other AI apps sign a person in (OAuth 2.1). An app may register itself,
 * but it gets nothing until a signed-in person agrees on our own page. Its token names the person,
 * never a company, and works only at /mcp.
 */
const connectorPlugins = (baseUrl: string) => [
  jwt({ disableSettingJwtHeader: true, schema: { jwks: { modelName: "auth_jwks" } } }),
  mcp({
    loginPage: "/app",
    consentPage: "/connect",
    resource: mcpResource(baseUrl),
    scopes: ["openid", "offline_access"],
    allowDynamicClientRegistration: true,
    allowUnauthenticatedClientRegistration: true,
    clientRegistrationDefaultApplicationType: "infer",
    schema: {
      oauthClient: { modelName: "auth_oauth_client" },
      oauthResource: { modelName: "auth_oauth_resource" },
      oauthClientResource: { modelName: "auth_oauth_client_resource" },
      oauthRefreshToken: { modelName: "auth_oauth_refresh_token" },
      oauthAccessToken: { modelName: "auth_oauth_access_token" },
      oauthConsent: { modelName: "auth_oauth_consent" },
      oauthClientAssertion: { modelName: "auth_oauth_client_assertion" },
    },
  }),
];

type AuthOptions = {
  database: BetterAuthOptions["database"];
  secret: string;
  baseUrl: string;
  /** Adds sign-in for AI apps. Left out elsewhere, because it reads the database each time it starts. */
  connector?: boolean;
};

export function createAuth(options: AuthOptions) {
  return betterAuth({
    appName: "Expiry tracking",
    baseURL: options.baseUrl,
    trustedOrigins: [options.baseUrl],
    secret: options.secret,
    logger: { log: signInLog },
    database: options.database,
    user: { modelName: "auth_user" },
    session: { modelName: "auth_session" },
    account: { modelName: "auth_account" },
    verification: { modelName: "auth_verification" },
    emailAndPassword: { enabled: true, minPasswordLength: 10 },
    // Kept in the database, because each request may run in a different Worker.
    rateLimit: {
      enabled: true,
      storage: "database",
      modelName: "auth_rate_limit",
      customRules: {
        "/sign-up/email": { window: 60, max: 10 },
        "/sign-in/email": { window: 60, max: 5 },
      },
    },
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    // Tokens for AI apps come only from the OAuth routes.
    disabledPaths: ["/token"],
    plugins: [
      ...(options.connector ? connectorPlugins(options.baseUrl) : []),
      organization({
        creatorRole: "owner",
        // Better Auth's own rights. Ours are in roles.ts, checked before these.
        roles: { owner: ownerAc, reviewer: memberAc, viewer: memberAc },
        organizationLimit: 1,
        cancelPendingInvitationsOnReInvite: true,
        schema: {
          organization: { modelName: "auth_organization" },
          member: { modelName: "auth_member" },
          invitation: { modelName: "auth_invitation" },
        },
      }),
    ],
  });
}

export type Auth = ReturnType<typeof createAuth>;
export type AuthHandle = {
  auth: Auth;
  /** Names the signed-in person for the access log, which the database writes with each change after this. */
  actAs(userId: string): void;
  close(): Promise<void>;
};

/**
 * Better Auth needs real transactions and stays in its own role for a whole connection,
 * so it skips Neon's pooler, which shares connections. Open one per request, then close it.
 */
export function openAuth(options: { databaseUrl: string; secret: string; baseUrl: string; connector?: boolean }): AuthHandle {
  const url = new URL(options.databaseUrl);
  url.hostname = url.hostname.replace("-pooler.", ".");
  const pool = new Pool({ connectionString: url.toString(), max: 1 });
  const connect = pool.connect.bind(pool);
  let actor = "";
  const database = {
    async connect() {
      const client = await connect();
      try {
        await client.query(AS_SIGN_IN);
        if (actor !== "") await client.query("select set_config('app.actor', $1, false)", [actor]);
      } catch (error) {
        client.release(true);
        throw error;
      }
      return client;
    },
    end: () => pool.end(),
  };
  return {
    auth: createAuth({ database: database as unknown as Pool, secret: options.secret, baseUrl: options.baseUrl, connector: options.connector }),
    actAs: (userId) => {
      actor = userId;
    },
    close: () => pool.end(),
  };
}
