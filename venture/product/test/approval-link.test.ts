import { describe, expect, it } from "vitest";
import { buildApprovalUrl, createApprovalSigner, type ApprovalTokenPayload } from "../src/approvals/link.ts";

const BASE_URL = "https://approval.expiry-tracking.invalid/confirm";

function payload(over: Partial<ApprovalTokenPayload> = {}): ApprovalTokenPayload {
  return {
    v: 1,
    lid: "link-demo-1",
    pid: "proposal-demo-1",
    cid: "test-company",
    sid: "test-shop",
    sub: "demo-owner",
    role: "owner",
    mode: "bill",
    ver: 1,
    exp: 1_800_000_000_000,
    ...over,
  };
}

async function signer() {
  // Key material is generated at run time; no key material lives in the repo.
  const key = crypto.getRandomValues(new Uint8Array(32));
  return createApprovalSigner(key, { baseUrl: BASE_URL });
}

describe("signed, expiring approval link", () => {
  it("signs a payload and verifies it back unchanged", async () => {
    const s = await signer();
    const p = payload();
    const token = await s.sign(p);
    expect(token.startsWith("v1.")).toBe(true);
    expect(token).not.toContain("=");
    expect(token).not.toContain("+");
    expect(token).not.toContain("/");
    const verified = await s.verify(token, p.exp - 1);
    expect(verified).toEqual({ ok: true, payload: p });
  });

  it("builds the approval URL with the token as a query parameter", async () => {
    const s = await signer();
    const token = await s.sign(payload());
    const url = buildApprovalUrl(BASE_URL, token);
    expect(url).toBe(`${BASE_URL}?token=${encodeURIComponent(token)}`);
    expect(s.baseUrl).toBe(BASE_URL);
  });

  it("rejects a tampered payload", async () => {
    const s = await signer();
    const token = await s.sign(payload());
    const { tokenPart, signature } = split(token);
    const raw = JSON.parse(new TextDecoder().decode(fromB64Url(tokenPart)));
    raw.pid = "proposal-other";
    const forged = `v1.${toB64Url(new TextEncoder().encode(JSON.stringify(raw)))}.${signature}`;
    const res = await s.verify(forged, 1_800_000_000_000);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.reason).toBe("bad_signature");
  });

  it("rejects a tampered signature and a token signed with another key", async () => {
    const s1 = await signer();
    const s2 = await signer();
    const token = await s1.sign(payload());
    const { tokenPart, signature } = split(token);
    const flipped = signature.startsWith("A") ? `B${signature.slice(1)}` : `A${signature.slice(1)}`;
    const res = await s1.verify(`v1.${tokenPart}.${flipped}`, 1_800_000_000_000);
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.reason).toBe("bad_signature");

    const other = await s2.verify(token, 1_800_000_000_000);
    expect(other.ok).toBe(false);
    if (!other.ok) expect(other.reason).toBe("bad_signature");
  });

  it("rejects malformed tokens without throwing", async () => {
    const s = await signer();
    for (const bad of ["", "not-a-token", "v1.onlytwo", "v2.abc.def", "v1.!!!.???", "v1.a.b.c"]) {
      const res = await s.verify(bad, 1_800_000_000_000);
      expect(res.ok, bad).toBe(false);
      if (!res.ok) expect(res.reason).toBe("malformed");
    }
  });

  it("expires at the expiry instant", async () => {
    const s = await signer();
    const p = payload({ exp: 1_800_000_000_000 });
    const token = await s.sign(p);
    const before = await s.verify(token, p.exp - 1);
    expect(before.ok).toBe(true);
    const at = await s.verify(token, p.exp);
    expect(at.ok).toBe(false);
    if (!at.ok) expect(at.reason).toBe("expired");
    const after = await s.verify(token, p.exp + 1);
    expect(after.ok).toBe(false);
    if (!after.ok) expect(after.reason).toBe("expired");
  });

  it("hashes tokens deterministically so only the hash is stored", async () => {
    const s = await signer();
    // Hash material is computed at run time from a fixed test string; not a secret.
    const sample = ["approval", "hash", "sample"].join("-");
    const a = await s.hashToken(sample);
    const b = await s.hashToken(sample);
    expect(a).toBe(b);
    expect(a).toMatch(/^[0-9a-f]{64}$/);
    expect(a).not.toContain(sample);
  });
});

function split(token: string): { tokenPart: string; signature: string } {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("unexpected token shape");
  return { tokenPart: parts[1], signature: parts[2] };
}

function toB64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/g, "");
}

function fromB64Url(s: string): Uint8Array {
  const padded = s.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (s.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}
