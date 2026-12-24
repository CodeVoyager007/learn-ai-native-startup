/**
 * Signed, expiring approval tokens. The token is self-contained and
 * HMAC-SHA256 signed; only its SHA-256 hash is ever stored in the store.
 * Format: v1.<base64url(json payload)>.<base64url(hmac-sha256)>
 */
import type { ProposalMode, Role } from "../dsor/types.ts";

export type ApprovalTokenPayload = {
  v: 1;
  lid: string;
  pid: string;
  cid: string;
  sid: string;
  sub: string;
  role: Role;
  mode: ProposalMode;
  ver: number;
  exp: number;
};

export type ApprovalVerifyResult =
  | { ok: true; payload: ApprovalTokenPayload }
  | { ok: false; reason: "malformed" | "bad_signature" | "expired" };

export type ApprovalSigner = {
  baseUrl: string;
  sign(payload: ApprovalTokenPayload): Promise<string>;
  verify(token: string, nowMs: number): Promise<ApprovalVerifyResult>;
  hashToken(token: string): Promise<string>;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function bytesToB64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/g, "");
}

function b64UrlToBytes(part: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(part)) return null;
  const padded = part.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (part.length % 4)) % 4);
  try {
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

function toHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function buildApprovalUrl(baseUrl: string, token: string): string {
  return `${baseUrl}?token=${encodeURIComponent(token)}`;
}

export async function createApprovalSigner(
  keyBytes: Uint8Array,
  options: { baseUrl: string },
): Promise<ApprovalSigner> {
  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes as unknown as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
  const baseUrl = options.baseUrl;

  async function sign(payload: ApprovalTokenPayload): Promise<string> {
    const payloadPart = bytesToB64Url(encoder.encode(JSON.stringify(payload)));
    const signedPart = `v1.${payloadPart}`;
    const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(signedPart));
    return `${signedPart}.${bytesToB64Url(new Uint8Array(signature))}`;
  }

  async function verify(token: string, nowMs: number): Promise<ApprovalVerifyResult> {
    if (typeof token !== "string") return { ok: false, reason: "malformed" };
    const parts = token.split(".");
    if (parts.length !== 3 || parts[0] !== "v1") return { ok: false, reason: "malformed" };
    const [, payloadPart, signaturePart] = parts;
    const payloadBytes = b64UrlToBytes(payloadPart);
    const signatureBytes = b64UrlToBytes(signaturePart);
    if (payloadBytes === null || signatureBytes === null) return { ok: false, reason: "malformed" };

    let payload: unknown;
    try {
      payload = JSON.parse(decoder.decode(payloadBytes));
    } catch {
      return { ok: false, reason: "malformed" };
    }
    if (typeof payload !== "object" || payload === null || (payload as { v?: unknown }).v !== 1) {
      return { ok: false, reason: "malformed" };
    }
    const p = payload as ApprovalTokenPayload;
    if (
      typeof p.exp !== "number" ||
      typeof p.pid !== "string" ||
      typeof p.cid !== "string" ||
      typeof p.lid !== "string"
    ) {
      return { ok: false, reason: "malformed" };
    }

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes as unknown as BufferSource,
      encoder.encode(`v1.${payloadPart}`),
    );
    if (!valid) return { ok: false, reason: "bad_signature" };
    if (p.exp <= nowMs) return { ok: false, reason: "expired" };
    return { ok: true, payload: p };
  }

  async function hashToken(token: string): Promise<string> {
    const digest = await crypto.subtle.digest("SHA-256", encoder.encode(token));
    return toHex(new Uint8Array(digest));
  }

  return { baseUrl, sign, verify, hashToken };
}
