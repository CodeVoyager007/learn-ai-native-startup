/**
 * What the customer door needs from outside: sign-in, the ledger door, number links, the
 * models and WhatsApp. The founder sets the secrets; a half-finished set-up fails loudly.
 */
import type { MutableModels } from "@earendil-works/pi-ai/models";
import { createApprovalSigner, type ApprovalSigner } from "../approvals/link.ts";
import { NeonDeletionLedger, type DeletionLedger } from "../deletion/ledger.ts";
import { Door } from "../dsor/door.ts";
import { NativeNeonAdapter } from "../dsor/native-neon-adapter.ts";
import type { DsorPort } from "../dsor/port.ts";
import { ADMITTED_RULES_BUNDLE } from "../ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../ksor/rules.ts";
import { NeonWorkerStates, type WorkerStates } from "../platform/workers.ts";
import { NeonDocumentStore, type DocumentStore } from "../search/documents.ts";
import { workersAiEmbedder } from "../search/embed.ts";
import type { Embedder } from "../search/vectors.ts";
import { createGeminiModels, createGeminiPhotoReader } from "../slice/gemini.ts";
import type { RecordedPhotoRead } from "../slice/photo-reader.ts";
import { NeonAccessStore, type AccessStore } from "../tenant/access.ts";
import { NeonApiKeyStore, type ApiKeyStore } from "../tenant/api-keys.ts";
import { openAuth, type AuthHandle } from "../tenant/auth.ts";
import { graphSender, type Media, type WhatsAppSender } from "../whatsapp/graph.ts";
import { NeonUsageStore, type UsageStore } from "../usage.ts";
import { NeonNumberStore, type NumberStore } from "../whatsapp/numbers.ts";

export const APPROVALS_PATH = "/approvals";
const LINK_TTL_MS = 24 * 60 * 60 * 1000;
const MIN_KEY_LENGTH = 32;

export type WhatsAppSetup = { appSecret: string; verifyToken: string; phoneNumberId: string; sender: WhatsAppSender };

export type CustomerCore = {
  port: DsorPort;
  door: Door;
  signer: ApprovalSigner;
  numbers: NumberStore;
  usage: UsageStore;
  access: AccessStore;
  deletion: DeletionLedger;
  apiKeys: ApiKeyStore;
  workers: WorkerStates;
  documents: DocumentStore;
  /** Sends text to the model as it is. Use embedderFor, which checks and counts. */
  embed: Embedder;
  /** Shops with made-up data only. Every other shop is treated as real. */
  testShops: ReadonlySet<string>;
  /** Seals the questions asked in a chat. Made from the approval key, but not usable as it. */
  confirmKey: Uint8Array;
  baseUrl: string;
  now(): number;
  models: MutableModels;
  modelRef: { provider: string; modelId: string };
  readPhoto(photo: Media): Promise<RecordedPhotoRead>;
  /** Null until the WhatsApp secrets are set. The app works without it. */
  whatsapp: WhatsAppSetup | null;
};

const NEEDED = ["DATABASE_URL", "BETTER_AUTH_SECRET", "EXPIRY_APPROVAL_KEY", "PUBLIC_BASE_URL", "GEMINI_API_KEY"] as const;
const WHATSAPP = ["WHATSAPP_ACCESS_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "WHATSAPP_APP_SECRET", "WHATSAPP_VERIFY_TOKEN"] as const;
type Secrets = Partial<Record<(typeof NEEDED)[number] | (typeof WHATSAPP)[number] | "TEST_SHOPS", string>>;

type Override = { core(): Promise<CustomerCore>; auth(connector: boolean): AuthHandle };
let override: Override | null = null;

/** Tests only: replaces Neon, the models and the secrets with made-up ones. */
export function overrideCustomer(next: Override | null): void {
  override = next;
}

/** Names what is missing, never a value. Null when the customer door is not set up here at all. */
function secretsOf(env: Cloudflare.Env): Record<(typeof NEEDED)[number], string> & Secrets | null {
  const secrets = env as unknown as Secrets;
  if (!secrets.BETTER_AUTH_SECRET) return null;
  const missing = NEEDED.filter((name) => !secrets[name]);
  if (missing.length > 0) throw new Error(`the customer door needs ${missing.join(", ")}`);
  for (const name of ["BETTER_AUTH_SECRET", "EXPIRY_APPROVAL_KEY"] as const) {
    if (secrets[name]!.length < MIN_KEY_LENGTH) throw new Error(`${name} needs at least ${MIN_KEY_LENGTH} characters`);
  }
  return secrets as Record<(typeof NEEDED)[number], string> & Secrets;
}

function whatsappSetup(secrets: Secrets): WhatsAppSetup | null {
  const missing = WHATSAPP.filter((name) => !secrets[name]);
  if (missing.length === WHATSAPP.length) return null;
  if (missing.length > 0) throw new Error(`WhatsApp needs ${missing.join(", ")}`);
  const phoneNumberId = secrets.WHATSAPP_PHONE_NUMBER_ID!;
  return {
    appSecret: secrets.WHATSAPP_APP_SECRET!,
    verifyToken: secrets.WHATSAPP_VERIFY_TOKEN!,
    phoneNumberId,
    sender: graphSender({ accessToken: secrets.WHATSAPP_ACCESS_TOKEN!, phoneNumberId }),
  };
}

async function keyFor(secret: string, use: string): Promise<Uint8Array> {
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", text.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, text.encode(use)));
}

export async function customerCore(env: Cloudflare.Env): Promise<CustomerCore | null> {
  if (override !== null) return override.core();
  const secrets = secretsOf(env);
  if (secrets === null) return null;
  const baseUrl = new URL(secrets.PUBLIC_BASE_URL).origin;
  const now = () => Date.now();
  const port = new NativeNeonAdapter({ connectionString: secrets.DATABASE_URL });
  const signer = await createApprovalSigner(new TextEncoder().encode(secrets.EXPIRY_APPROVAL_KEY), {
    baseUrl: `${baseUrl}${APPROVALS_PATH}`,
  });
  return {
    port, signer, baseUrl, now,
    confirmKey: await keyFor(secrets.EXPIRY_APPROVAL_KEY, "mcp-confirmation:v1"),
    door: new Door({ port, signer, now, rules: await loadAdmittedRules(ADMITTED_RULES_BUNDLE), approvalTtlMs: LINK_TTL_MS }),
    numbers: new NeonNumberStore(secrets.DATABASE_URL),
    usage: new NeonUsageStore(secrets.DATABASE_URL),
    access: new NeonAccessStore(secrets.DATABASE_URL),
    deletion: new NeonDeletionLedger(secrets.DATABASE_URL),
    apiKeys: new NeonApiKeyStore(secrets.DATABASE_URL),
    workers: new NeonWorkerStates(secrets.DATABASE_URL),
    documents: new NeonDocumentStore(secrets.DATABASE_URL),
    embed: workersAiEmbedder(env.AI as unknown as Parameters<typeof workersAiEmbedder>[0]),
    testShops: new Set((secrets.TEST_SHOPS ?? "").split(",").map((id) => id.trim()).filter(Boolean)),
    ...createGeminiModels(secrets.GEMINI_API_KEY),
    readPhoto: createGeminiPhotoReader(secrets.GEMINI_API_KEY),
    whatsapp: whatsappSetup(secrets),
  };
}

export async function requireCustomerCore(env: Cloudflare.Env): Promise<CustomerCore> {
  const core = await customerCore(env);
  if (core === null) throw new Error("the customer door is not set up in this environment");
  return core;
}

export function openCustomerAuth(env: Cloudflare.Env, connector = false): AuthHandle {
  if (override !== null) return override.auth(connector);
  const secrets = secretsOf(env);
  if (secrets === null) throw new Error("the customer door is not set up in this environment");
  return openAuth({
    databaseUrl: secrets.DATABASE_URL,
    secret: secrets.BETTER_AUTH_SECRET,
    baseUrl: new URL(secrets.PUBLIC_BASE_URL).origin,
    connector,
  });
}
