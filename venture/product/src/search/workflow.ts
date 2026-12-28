/** Cuts a document into passages and turns them into numbers, in the background. Every step can be repeated safely. */
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from "cloudflare:workers";
import { requireCustomerCore } from "../customer/runtime.ts";
import { sha256Hex } from "../dsor/canonical.ts";
import { withoutPersonal } from "../platform/context.ts";
import { requireActive, requireProcess } from "../platform/workers.ts";
import { problemOf } from "../log.ts";
import { embedderFor } from "./embed.ts";
import { embeddable, passagesOf } from "./passages.ts";
import { BATCH } from "./vectors.ts";

export type IngestParams = { companyId: string; documentId: string };
export const MAX_PASSAGES = 1_000;

/** The same shop, title and text always give the same ID. */
export const documentIdOf = async (companyId: string, title: string, content: string) =>
  `doc-${(await sha256Hex(JSON.stringify([companyId, title, content]))).slice(-32)}`;

export async function startIngest(env: Cloudflare.Env, core: Awaited<ReturnType<typeof requireCustomerCore>>, params: IngestParams): Promise<void> {
  requireProcess("document-index", "document-ingest", "0.00");
  await requireActive(core.workers, "document-index");
  try {
    await env.DOCUMENT_INGEST.create({ id: params.documentId, params });
  } catch (error) {
    // The ID is the document's own, so a second one means that it was started before. If that one is over and the
    // document still isn't searchable, it is read again. Reading it twice at once does no harm.
    const before = await env.DOCUMENT_INGEST.get(params.documentId).catch(() => { throw error; });
    if (["complete", "errored", "terminated"].includes((await before.status()).status)) {
      await env.DOCUMENT_INGEST.create({ id: `${params.documentId}-${crypto.randomUUID().slice(0, 8)}`, params });
    }
  }
}

export class DocumentIngestWorkflow extends WorkflowEntrypoint<Cloudflare.Env, IngestParams> {
  override async run(event: Readonly<WorkflowEvent<IngestParams>>, step: WorkflowStep): Promise<{ status: string; passages: number }> {
    const { companyId, documentId } = event.payload;
    const core = await requireCustomerCore(this.env);
    const cut = async () => {
      const document = await core.documents.load(companyId, documentId);
      return document === null ? null : { title: document.title, passages: passagesOf(withoutPersonal(document.content)).slice(0, MAX_PASSAGES) };
    };
    try {
      const count = await step.do("cut it into passages", async () => (await cut())?.passages.length ?? -1);
      if (count === -1) return { status: "removed", passages: 0 };
      for (let from = 0; from < count; from += BATCH) {
        // The numbers go straight to the database, never into the saved steps of this job.
        await step.do(`passages from ${from + 1}`, { retries: { limit: 4, delay: "10 seconds", backoff: "exponential" } }, async () => {
          const document = await cut();
          if (document === null) return;
          const part = document.passages.slice(from, from + BATCH);
          const embed = embedderFor(core, companyId, { correlationId: documentId, job: "document", itemId: documentId });
          const vectors = await embed(part.map((passage) => embeddable(document.title, passage)));
          await core.documents.savePassages(companyId, documentId, part.map((passage, i) => ({ ...passage, vector: vectors[i] })));
        });
      }
      await step.do("make it searchable", async () => core.documents.finish(companyId, documentId, count === 0 ? "failed" : "ready"));
      return { status: count === 0 ? "nothing to read" : "ready", passages: count };
    } catch (error) {
      console.error("a document could not be read", documentId, problemOf(error));
      await step.do("say that it failed", async () => core.documents.finish(companyId, documentId, "failed"));
      return { status: "failed", passages: 0 };
    }
  }
}
