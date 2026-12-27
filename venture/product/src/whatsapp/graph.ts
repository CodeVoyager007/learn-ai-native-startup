/** Meta's WhatsApp Cloud API: the signature check, reading a photo and sending a text. */
import { z } from "zod";

const GRAPH = "https://graph.facebook.com/v27.0";
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
/** The access token goes only to Meta's own hosts. */
const MEDIA_HOST = /(^|\.)(fbsbx\.com|facebook\.com|whatsapp\.net)$/;

export type Media = { bytes: Uint8Array; mime: string };

export type WhatsAppSender = {
  /** Throws SendRefused when Meta certainly did not accept it. Any other error means we cannot know. */
  sendText(to: string, text: string): Promise<void>;
  fetchMedia(id: string): Promise<Media>;
};

export class SendRefused extends Error {}

export async function validSignature(appSecret: string, body: Uint8Array, header: string | null): Promise<boolean> {
  const hex = /^sha256=([0-9a-f]{64})$/i.exec(header ?? "")?.[1];
  if (hex === undefined) return false;
  const signature = Uint8Array.from(hex.match(/../g)!, (pair) => Number.parseInt(pair, 16));
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(appSecret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"],
  );
  return crypto.subtle.verify("HMAC", key, signature, body as unknown as BufferSource);
}

const MediaInfo = z.object({ url: z.url(), mime_type: z.string(), file_size: z.coerce.number() });

const META_TIMEOUT_MS = 20_000;

export function graphSender(options: { accessToken: string; phoneNumberId: string; timeoutMs?: number }): WhatsAppSender {
  const limit = () => AbortSignal.timeout(options.timeoutMs ?? META_TIMEOUT_MS);
  const headers = { authorization: `Bearer ${options.accessToken}` };
  return {
    async sendText(to, text) {
      const response = await fetch(`${GRAPH}/${options.phoneNumberId}/messages`, {
        method: "POST",
        signal: limit(),
        headers: { ...headers, "content-type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: text } }),
      });
      await response.body?.cancel();
      if (response.status >= 400 && response.status < 500) throw new SendRefused(`Meta answered ${response.status}`);
      if (!response.ok) throw new Error(`Meta answered ${response.status}`);
    },
    async fetchMedia(id) {
      const query = new URLSearchParams({ phone_number_id: options.phoneNumberId });
      const answer = await fetch(`${GRAPH}/${encodeURIComponent(id)}?${query}`, { headers, signal: limit() });
      if (!answer.ok) throw new Error(`Meta answered ${answer.status} for the photo's address`);
      const info = MediaInfo.parse(await answer.json());
      const url = new URL(info.url);
      if (url.protocol !== "https:" || !MEDIA_HOST.test(url.hostname)) throw new Error("the photo's address is not Meta's");
      if (!PHOTO_TYPES.has(info.mime_type) || info.file_size > MAX_PHOTO_BYTES) throw new Error("the photo's type or size is not supported");
      const file = await fetch(url, { headers, signal: limit() });
      if (!file.ok) throw new Error(`Meta answered ${file.status} for the photo`);
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (bytes.length > MAX_PHOTO_BYTES) throw new Error("the photo is too large");
      return { bytes, mime: info.mime_type };
    },
  };
}
