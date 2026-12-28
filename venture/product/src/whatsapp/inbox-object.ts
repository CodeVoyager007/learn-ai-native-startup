/**
 * One inbox per phone number (named by the number's hash). It stores each message once by
 * Meta's id, then handles them in order from an alarm, so a repeat or a crash cannot
 * run the same message twice. It decides who the phone belongs to and passes the message
 * to that member's own conversation. Nothing in the message can choose the company.
 */
import { DurableObject } from "cloudflare:workers";
import { requireCustomerCore, type CustomerCore } from "../customer/runtime.ts";
import { thingsIn, wipeAll } from "../deletion/wipe.ts";
import type { LinkedIdentity } from "../dsor/types.ts";
import { problemOf } from "../log.ts";
import type { SliceRpc } from "../slice/protocol.ts";
import { conversationName } from "./conversation-name.ts";
import type { Media } from "./graph.ts";
import { hashLinkCode } from "./numbers.ts";
import type { InboundMessage } from "./webhook.ts";

const SEEN = "seen:";
const QUEUE = "queue:";
const INVITED_AT = "invited-at";
const DAY_MS = 24 * 60 * 60 * 1000;
/** Meta repeats a message for up to 7 days. */
const KEEP_SEEN_MS = 8 * DAY_MS;
const MAX_TRIES = 4;
const RETRY_MS = 5_000;

type Queued = { message: InboundMessage; tries: number; answered?: true };

const NAMES_A_COMPANY = /\b(company|shop|store|organi[sz]ation|org|tenant)[\s_-]*id\b/i;
const OWN_SHOP_ONLY = "I only work for your own shop, the one this number is linked to. Please ask again without a company or shop ID.";
const FAILED = "Something went wrong on our side, so I could not finish that. Please check the app before you send it again.";

export class WhatsAppInbox extends DurableObject<Cloudflare.Env> {
  async accept(message: InboundMessage): Promise<void> {
    const { storage } = this.ctx;
    if ((await storage.get(SEEN + message.id)) !== undefined) return;
    const at = Date.now();
    const order = `${QUEUE}${String(at).padStart(15, "0")}:${message.id}`;
    // Both writes are saved together, before Meta gets its answer.
    await storage.put({ [SEEN + message.id]: at, [order]: { message, tries: 0 } satisfies Queued });
    await storage.setAlarm(at);
  }

  wipe(): Promise<number> {
    return wipeAll(this.ctx.storage);
  }

  holds(): Promise<number> {
    return thingsIn(this.ctx.storage);
  }

  override async alarm(): Promise<void> {
    const { storage } = this.ctx;
    for (;;) {
      const next = await storage.list<Queued>({ prefix: QUEUE, limit: 1 });
      const [entry] = next;
      if (entry === undefined) break;
      // Asked for each message: one can arrive while an earlier one is still being finished.
      const core = await requireCustomerCore(this.env);
      const [key, queued] = entry;
      if (queued.tries >= MAX_TRIES) {
        await this.#answerOnce(core, key, queued, FAILED);
        await storage.delete(key);
        continue;
      }
      queued.tries += 1;
      await storage.put(key, queued);
      try {
        await this.#handle(core, key, queued);
        await storage.delete(key);
      } catch (error) {
        console.error("a WhatsApp message will be tried again", problemOf(error));
        await storage.setAlarm(Date.now() + RETRY_MS);
        return;
      }
    }
    await this.#forgetOld();
  }

  /** The send is marked before it happens, so a crash can lose this reply but never repeat it. */
  async #answerOnce(core: CustomerCore, key: string, queued: Queued, text: string): Promise<void> {
    if (queued.answered) return;
    queued.answered = true;
    await this.ctx.storage.put(key, queued);
    try {
      await core.whatsapp?.sender.sendText(queued.message.from, text);
    } catch (error) {
      console.error("a WhatsApp reply was not confirmed as sent", problemOf(error));
    }
  }

  async #handle(core: CustomerCore, key: string, queued: Queued): Promise<void> {
    const { message } = queued;
    const { from } = message;
    const text = message.text.trim();
    const answer = (reply: string) => this.#answerOnce(core, key, queued, reply);

    if (/^stop$/i.test(text)) {
      await core.numbers.unlinkPhone(from);
      return answer("Done. This number is no longer linked and I will not message you. You can link it again from the app.");
    }
    const code = /^link\s+([a-z0-9]{8})$/i.exec(text)?.[1];
    if (code !== undefined) {
      // A retry after the code was used must not read as a failure.
      const result = await core.numbers.redeem({ codeHash: await hashLinkCode(code), phone: from, now: core.now() });
      const linked = result === "linked" || (result === "invalid" && queued.tries > 1 && (await core.numbers.lastInbound(from)) !== null);
      if (linked) {
        return answer("This number is now linked to your shop. Send me a photo of a distributor bill, or ask which medicines expire soon. Send STOP to unlink it.");
      }
      return answer(result === "number_taken"
        ? "This number is already linked to someone else, so nothing changed. Send STOP from this phone first to unlink it."
        : "That code does not work. It may be old or already used. Get a new one in the app.");
    }

    const linked = await core.port.resolveLinkedNumber(from);
    if (linked === undefined) return this.#invite(core, answer);
    await core.numbers.touch(linked.companyId, from, core.now());

    if (NAMES_A_COMPANY.test(text)) return answer(OWN_SHOP_ONLY);
    if (message.type !== "text" && message.type !== "image") {
      return answer("I can read text and photos of bills. I cannot use voice notes, videos or files yet.");
    }
    let photo: Media | undefined;
    if (message.mediaId !== null) {
      if (core.whatsapp === null) throw new Error("WhatsApp is not set up");
      photo = await core.whatsapp.sender.fetchMedia(message.mediaId);
    }
    await this.#conversation(linked).receiveWhatsApp({
      messageId: message.id,
      from,
      text: text === "" ? "Here is a photo of a distributor bill." : text,
      ...(photo === undefined ? {} : { photo }),
    });
  }

  #conversation({ companyId, subject }: LinkedIdentity): SliceRpc {
    return this.env.SLICE_WORKER.get(this.env.SLICE_WORKER.idFromName(conversationName(companyId, subject))) as unknown as SliceRpc;
  }

  /** An unknown number gets this at most once a day, and never anything about a shop. */
  async #invite(core: CustomerCore, answer: (text: string) => Promise<void>): Promise<void> {
    const last = await this.ctx.storage.get<number>(INVITED_AT);
    if (last !== undefined && core.now() - last < DAY_MS) return;
    await this.ctx.storage.put(INVITED_AT, core.now());
    return answer(`This number is not linked to a shop, so I cannot help yet. Sign in at ${core.baseUrl}/app to get a linking code, then send it here.`);
  }

  async #forgetOld(): Promise<void> {
    const seen = await this.ctx.storage.list<number>({ prefix: SEEN });
    const old = [...seen].filter(([, at]) => at < Date.now() - KEEP_SEEN_MS).map(([key]) => key);
    for (let i = 0; i < old.length; i += 128) await this.ctx.storage.delete(old.slice(i, i + 128));
  }
}
