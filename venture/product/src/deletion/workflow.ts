/**
 * Deletes a shop that leaves, from every store in docs/stores.md. It has no web address: only someone signed in to
 * the Cloudflare account can start it. Each step can be repeated safely, so a crash in the middle is finished later.
 */
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";
import { z } from "zod";
import { conversationOf } from "../customer/conversations.ts";
import { requireCustomerCore } from "../customer/runtime.ts";
import { expiryCoordinator } from "../expiry-run/coordinator-object.ts";
import { cloudflareInstanceId } from "../expiry-run/workflow-id.ts";
import { sha256Hex } from "../dsor/canonical.ts";
import { problemOf } from "../log.ts";
import { reviewDraftOf } from "../review/draft.ts";
import { conversationName } from "../whatsapp/conversation-name.ts";
import type { Counts } from "./ledger.ts";
import type { Wipeable } from "./wipe.ts";

const Command = z.strictObject({ companyId: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/), confirm: z.string() });

/** What we can't delete, said with every answer so it reaches the shop. */
export const NOT_DELETED = [
  "Cloudflare can restore a chat for up to 30 days. We can't shorten that.",
  "The saved steps of a monthly run stay at Cloudflare for up to 3 days.",
  "Logs stay for 7 days. They hold IDs, times and results.",
  "Neon can go back up to 6 hours, and our daily copies, once we make them, last 7 days.",
  "Google, WhatsApp and any AI app the shop connected keep their own copies under their own rules.",
  "The chat on each person's phone.",
] as const;

export type DeletionOutput = { companyId: string; deleted: Counts; notDeleted: readonly string[] };

type Place = { store: "chat" | "billCheck" | "inbox"; name: string };

export class ShopDeletionWorkflow extends WorkflowEntrypoint<Cloudflare.Env, unknown> {
  override async run(event: Readonly<WorkflowEvent<unknown>>, step: WorkflowStep): Promise<DeletionOutput> {
    const parsed = Command.safeParse(event.payload);
    if (!parsed.success || parsed.data.confirm !== `delete ${parsed.data.companyId}`) {
      throw new NonRetryableError('use {"companyId":"<id>","confirm":"delete <id>"}');
    }
    const { companyId } = parsed.data;
    const { deletion } = await requireCustomerCore(this.env);

    const found = await step.do("close the shop", async () => {
      const plan = await deletion.close(companyId);
      if (plan === null) return null;
      const chats = new Set([...plan.people.map((person) => conversationName(companyId, person)), ...plan.conversations]);
      const places: Place[] = [
        // A record that points at another shop's chat must never delete it.
        ...[...chats].filter((name) => name.startsWith(`company:${companyId}:`)).map((name) => ({ store: "chat" as const, name })),
        ...plan.people.map((name) => ({ store: "billCheck" as const, name })),
        // Saved as the inbox's own name, a hash, so no phone number stays in this job.
        ...(await Promise.all(plan.phones.map(async (phone) => ({ store: "inbox" as const, name: await sha256Hex(phone) })))),
      ];
      return { places, runs: plan.runs };
    });
    if (found === null) throw new NonRetryableError("there is no such shop, or it is already deleted");

    for (const runId of found.runs) {
      await step.do(`stop the run ${runId}`, async () => {
        try {
          await this.env.EXPIRY_RETURN.get(cloudflareInstanceId(runId)).then((run) => run.terminate());
        } catch (error) {
          // Most runs ended long ago, and Cloudflare has forgotten them.
          console.log(JSON.stringify({ event: "run_not_stopped", item: runId, why: problemOf(error) }));
        }
        await expiryCoordinator(this.env).finish(runId);
      });
    }

    const outside: Record<Place["store"], number> = { chat: 0, billCheck: 0, inbox: 0 };
    for (const [i, { store, name }] of found.places.entries()) {
      outside[store] += await step.do(`empty ${store} ${i + 1}`, async () => this.#at(companyId, { store, name }).wipe());
    }
    const deleted = await step.do("delete from the database", async () => (await deletion.erase(companyId, outside)) as Record<string, string>);

    await step.do("check every store", async () => {
      const left = await deletion.left(companyId);
      if (Object.keys(left).length > 0) throw new Error(`rows of the shop are left in ${Object.keys(left).join(", ")}`);
      for (const place of found.places) {
        // A message that was already on its way can write after the first time, so each is emptied again.
        await this.#at(companyId, place).wipe();
        const things = await this.#at(companyId, place).holds();
        if (things > 0) throw new Error(`${things} things are left in a ${place.store}`);
      }
    });
    console.log(JSON.stringify({ event: "shop_deleted", company: companyId }));
    return { companyId, deleted, notDeleted: NOT_DELETED };
  }

  #at(companyId: string, { store, name }: Place): Wipeable {
    if (store === "chat") return conversationOf(this.env, name);
    if (store === "billCheck") return reviewDraftOf(this.env, { companyId, subject: name });
    return this.env.WHATSAPP_INBOX.get(this.env.WHATSAPP_INBOX.idFromName(name)) as unknown as Wipeable;
  }
}
