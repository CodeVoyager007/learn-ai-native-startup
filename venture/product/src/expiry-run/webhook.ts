/**
 * SIMULATED distributor confirmation webhook (step 19). No real distributor
 * sends this. The signature is hex HMAC-SHA256 over "<timestamp>.<raw body>".
 *
 * This receiver only remembers events while it lives. onAccepted must be
 * idempotent by companyId and eventId, and says "duplicate" for one it had before.
 */
import { isValidMoney } from "../money.ts";

export type DistributorConfirmation = {
  eventId: string;
  companyId: string;
  runId: string;
  distributor: string;
  returnDraftId: string;
  creditPkr: string;
  simulated: true;
};

export type WebhookReceiverOptions = {
  secretFor(companyId: string): Promise<Uint8Array | null>;
  nowSeconds(): number;
  onAccepted(event: DistributorConfirmation): Promise<void | "duplicate">;
};

/** How far a signed timestamp may be from now, in either direction. */
export const WEBHOOK_TOLERANCE_SECONDS = 300;

const encoder = new TextEncoder();

function hexToBytes(hex: string): Uint8Array | null {
  if (!/^[0-9a-f]{64}$/i.test(hex)) return null;
  const out = new Uint8Array(32);
  for (let i = 0; i < out.length; i += 1) out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function signatureMatches(
  secret: Uint8Array,
  signature: Uint8Array,
  signedText: string,
): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    "raw",
    secret as unknown as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  return crypto.subtle.verify(
    "HMAC",
    key,
    signature as unknown as BufferSource,
    encoder.encode(signedText),
  );
}

function parseObject(raw: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(raw);
    return typeof value === "object" && value !== null && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

function toConfirmation(body: Record<string, unknown>): DistributorConfirmation | null {
  const { eventId, companyId, runId, distributor, returnDraftId, creditPkr, simulated } = body;
  if (typeof eventId !== "string" || eventId === "") return null;
  if (typeof companyId !== "string" || companyId === "") return null;
  if (typeof runId !== "string" || !runId.startsWith(`company:${companyId}:expiry-return:`)) return null;
  if (typeof distributor !== "string" || distributor === "") return null;
  if (typeof returnDraftId !== "string" || returnDraftId === "") return null;
  if (typeof creditPkr !== "string" || !isValidMoney(creditPkr)) return null;
  if (simulated !== true) return null;
  return { eventId, companyId, runId, distributor, returnDraftId, creditPkr, simulated };
}

function reply(httpStatus: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status: httpStatus,
    headers: { "content-type": "application/json" },
  });
}

export function createWebhookReceiver(options: WebhookReceiverOptions): {
  handle(request: Request): Promise<Response>;
} {
  // Holds the work itself, so a duplicate that arrives mid-way waits for the result.
  const seen = new Map<string, Promise<void | "duplicate">>();
  const refused = () => reply(401, { status: "refused" });

  async function handle(request: Request): Promise<Response> {
    if (request.method !== "POST") return reply(405, { status: "method_not_allowed" });

    const timestamp = request.headers.get("x-sim-timestamp") ?? "";
    const signature = hexToBytes(request.headers.get("x-sim-signature") ?? "");
    if (!/^\d{1,12}$/.test(timestamp) || signature === null) return refused();
    if (Math.abs(options.nowSeconds() - Number(timestamp)) > WEBHOOK_TOLERANCE_SECONDS) return refused();

    // The company id only picks which secret to check; nothing is trusted yet.
    const raw = await request.text();
    const body = parseObject(raw);
    if (body === null || typeof body.companyId !== "string") return refused();
    const secret = await options.secretFor(body.companyId);
    if (secret === null) return refused();
    if (!(await signatureMatches(secret, signature, `${timestamp}.${raw}`))) return refused();

    const event = toConfirmation(body);
    if (event === null) return reply(400, { status: "invalid_event" });

    // Keyed per company, so one sender can never block another's event id.
    const key = JSON.stringify([event.companyId, event.eventId]);
    const earlier = seen.get(key);
    const work = earlier ?? options.onAccepted(event);
    if (earlier === undefined) seen.set(key, work);
    let outcome: void | "duplicate";
    try {
      outcome = await work;
    } catch {
      // Forget a failed event so the sender's retry is processed.
      if (seen.get(key) === work) seen.delete(key);
      return reply(500, { status: "failed", eventId: event.eventId });
    }
    return reply(200, {
      status: earlier === undefined && outcome !== "duplicate" ? "accepted" : "duplicate",
      eventId: event.eventId,
    });
  }

  return { handle };
}
