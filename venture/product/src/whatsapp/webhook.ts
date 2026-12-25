/**
 * Meta's calls. The signature is checked on the raw bytes before anything is read. Each
 * message is then handed to its phone's inbox object, which stores it before we answer
 * 200, because Meta can send the same message again.
 */
import { z } from "zod";
import { sha256Hex } from "../dsor/canonical.ts";
import type { WhatsAppSetup } from "../customer/runtime.ts";
import type { WhatsAppInbox } from "./inbox-object.ts";
import { validSignature } from "./graph.ts";

export const WHATSAPP_PATH = "/channels/whatsapp";

export type InboundMessage = { id: string; from: string; type: string; text: string; mediaId: string | null };

const Message = z.object({
  id: z.string().min(1).max(500),
  // Meta leaves this out for some people; without a number there is nobody to match.
  from: z.string().min(1).max(100).optional(),
  type: z.string(),
  text: z.object({ body: z.string() }).optional(),
  image: z.object({ id: z.string().min(1), caption: z.string().optional() }).optional(),
});
const Delivery = z.object({
  object: z.literal("whatsapp_business_account"),
  entry: z.array(z.object({
    changes: z.array(z.object({
      field: z.string(),
      value: z.object({
        metadata: z.object({ phone_number_id: z.string() }).optional(),
        messages: z.array(z.unknown()).optional(),
      }),
    })),
  })),
});

async function same(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([sha256Hex(a), sha256Hex(b)]);
  return x === y;
}

export async function handleWhatsApp(request: Request, env: Cloudflare.Env, setup: WhatsAppSetup): Promise<Response> {
  if (request.method === "GET") {
    const query = new URL(request.url).searchParams;
    const known = query.get("hub.mode") === "subscribe" && (await same(query.get("hub.verify_token") ?? "", setup.verifyToken));
    return known ? new Response(query.get("hub.challenge") ?? "") : new Response("Forbidden", { status: 403 });
  }
  if (request.method !== "POST") return new Response(null, { status: 405 });

  const raw = new Uint8Array(await request.arrayBuffer());
  if (!(await validSignature(setup.appSecret, raw, request.headers.get("x-hub-signature-256")))) {
    return new Response("Unauthorized", { status: 401 });
  }
  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder().decode(raw));
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const delivery = Delivery.safeParse(body);
  // Signed by Meta but not about messages: accept it, or Meta repeats it for days.
  if (!delivery.success) return new Response("ok");

  for (const { field, value } of delivery.data.entry.flatMap((entry) => entry.changes)) {
    if (field !== "messages" || value.metadata?.phone_number_id !== setup.phoneNumberId) continue;
    for (const item of value.messages ?? []) {
      const { data: message } = Message.safeParse(item);
      if (message?.from === undefined) continue;
      const inbox = env.WHATSAPP_INBOX.get(env.WHATSAPP_INBOX.idFromName(await sha256Hex(message.from))) as unknown as Pick<WhatsAppInbox, "accept">;
      await inbox.accept({
        id: message.id,
        from: message.from,
        type: message.type,
        text: message.text?.body ?? message.image?.caption ?? "",
        mediaId: message.image?.id ?? null,
      });
    }
  }
  return new Response("ok");
}
