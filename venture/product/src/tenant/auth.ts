/**
 * Sign-in: Better Auth with its organization plugin, its tables in our own Neon.
 * A company is a Better Auth organization with the same id, and a person's user id
 * is their subject in the ledger.
 */
import { Pool } from "@neondatabase/serverless";
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { organization } from "better-auth/plugins/organization";
import { memberAc, ownerAc } from "better-auth/plugins/organization/access";
import { AS_SIGN_IN } from "../neon-roles.ts";

export function createAuth(options: { database: BetterAuthOptions["database"]; secret: string; baseUrl: string }) {
  return betterAuth({
    appName: "Expiry tracking",
    baseURL: options.baseUrl,
    trustedOrigins: [options.baseUrl],
    secret: options.secret,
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
    plugins: [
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
export type AuthHandle = { auth: Auth; close(): Promise<void> };

/**
 * Better Auth needs real transactions and stays in its own role for a whole connection,
 * so it skips Neon's pooler, which shares connections. Open one per request, then close it.
 */
export function openAuth(options: { databaseUrl: string; secret: string; baseUrl: string }): AuthHandle {
  const url = new URL(options.databaseUrl);
  url.hostname = url.hostname.replace("-pooler.", ".");
  const pool = new Pool({ connectionString: url.toString(), max: 1 });
  const connect = pool.connect.bind(pool);
  const database = {
    async connect() {
      const client = await connect();
      try {
        await client.query(AS_SIGN_IN);
      } catch (error) {
        client.release(true);
        throw error;
      }
      return client;
    },
    end: () => pool.end(),
  };
  return {
    auth: createAuth({ database: database as unknown as Pool, secret: options.secret, baseUrl: options.baseUrl }),
    close: () => pool.end(),
  };
}
