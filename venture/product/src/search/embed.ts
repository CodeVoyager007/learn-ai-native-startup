/**
 * The only place that sends text to bge-m3 on Cloudflare: the founder's one exception to "a shop's data goes only to
 * Google's paid plan", and only to turn text into numbers (28 December 2026). Personal details are taken out before.
 */
import type { CustomerCore } from "../customer/runtime.ts";
import { withoutPersonal } from "../platform/context.ts";
import { routeModel } from "../platform/models.ts";
import { NotAllowed, requireActive, WORKERS } from "../platform/workers.ts";
import { usageRow, type Job } from "../usage.ts";
import { checked, EMBEDDING_MODEL, type Embedder } from "./vectors.ts";

const WORKER = "document-index";
const TIMEOUT_MS = 20_000;

type AiBinding = { run(model: string, input: { text: string[] }, options?: { signal?: AbortSignal }): Promise<unknown> };

export function workersAiEmbedder(ai: AiBinding | undefined): Embedder {
  return async (texts) => {
    if (ai === undefined) throw new Error("Workers AI is not connected here");
    const answer = (await ai.run(EMBEDDING_MODEL, { text: [...texts] }, { signal: AbortSignal.timeout(TIMEOUT_MS) })) as { data?: unknown };
    return checked(answer.data, texts.length);
  };
}

/** Counts each call for the shop it was made for, and refuses when the worker is paused or the model may not see the data. */
export function embedderFor(core: CustomerCore, companyId: string, job: { correlationId: string; job: Job; itemId?: string }): Embedder {
  return async (texts) => {
    const dataClass = core.testShops.has(companyId) ? "made_up" : "shop";
    await requireActive(core.workers, WORKER);
    if (routeModel({ worker: WORKER, activity: "embed", dataClass })?.model !== EMBEDDING_MODEL) throw new NotAllowed("no model may see this");
    const clean = texts.map(withoutPersonal);
    const vectors = await core.embed(clean);
    // The model does not say how many tokens it used. Four letters a token is close enough for a cost this small.
    const tokensIn = Math.ceil(clean.reduce((sum, text) => sum + text.length, 0) / 4);
    await core.usage.add(companyId, [usageRow({
      usageId: `${job.correlationId}:embed:${crypto.randomUUID()}`, companyId, correlationId: job.correlationId, job: job.job, itemId: job.itemId ?? null, work: "embed",
      model: EMBEDDING_MODEL, tokensIn, listUsd: (tokensIn * 0.012) / 1_000_000, worker: WORKER, workerVersion: WORKERS[WORKER].version, dataClass, at: core.now(),
    })]).catch(() => console.error("an embedding call was not counted", job.correlationId));
    return vectors;
  };
}
