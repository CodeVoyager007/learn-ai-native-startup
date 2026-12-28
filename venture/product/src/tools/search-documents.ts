/** Tool search_documents: what this shop's own documents, or our approved rules, say about a question. Or that they don't. */
import { defineTool } from "@earendil-works/pi-durable";
import { z } from "zod";
import { NotAllowed } from "../platform/workers.ts";
import { embedderFor } from "../search/embed.ts";
import { MAX_QUESTION, searchDocuments, type Found } from "../search/search.ts";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";
import { parametersOf, sharedTool } from "./shared.ts";

export const SILENT = "The documents don't say. Ask the shop's owner, or the distributor.";
const PAUSED = "The search is paused right now. Please try again later.";
const Quote = z.object({
  from: z.enum(["shop document", "approved rule"]), document: z.string(), version: z.string().nullable(), line: z.int(), section: z.string(), quote: z.string(),
});

export const answerOf = (found: readonly Found[]) => {
  const quotes = found.map(({ source, document, version, line, heading, text }) => (
    { from: source === "shop" ? "shop document" as const : "approved rule" as const, document, version, line, section: heading, quote: text }));
  const both = new Set(quotes.map(({ from }) => from)).size === 2;
  return {
    summary: quotes.length === 0
      ? SILENT
      : `${quotes.length === 1 ? "1 line" : `${quotes.length} lines`} found. Answer only from these quotes, and name the document and line.` +
        (both ? " Some are the shop's own words and some are our approved rules. If they disagree, say what each one says and tell the person to ask the owner. Do not choose." : ""),
    data: { documentsAnswer: quotes.length > 0, quotes },
  };
};

export const searchDocumentsTool = sharedTool({
  name: "search_documents",
  title: "What the documents say",
  op: "search_documents",
  description:
    "Looks in this shop's own documents, such as a distributor's return policy or the house rules, and in our approved rules on expired stock and shop records. " +
    "Use for \"can I return this\", \"what is the rule\", \"who may\" or \"within how many days\". It quotes the lines, with the document and line number, or says that the documents don't answer. " +
    "Then say so and do not fill the gap yourself. Not for the shop's stock, bills, amounts or approvals, which have their own tools.",
  readOnly: true,
  input: z.strictObject({
    question: z.string().trim().min(3).max(MAX_QUESTION).describe("The person's question, in their own words."),
    inEnglish: z.string().trim().min(3).max(MAX_QUESTION).describe("The same question translated into plain English, with exactly the same meaning. Repeat it when it is already in English. Add nothing."),
  }),
  output: z.object({ documentsAnswer: z.boolean(), quotes: z.array(Quote) }),
  async run({ core, tenant, requestId }, asked) {
    try {
      const embed = embedderFor(core, tenant.companyId, { correlationId: requestId, job: "app_request" });
      return { ok: true, ...answerOf(await searchDocuments({ documents: core.documents, embed }, tenant.companyId, asked)) };
    } catch (error) {
      if (error instanceof NotAllowed) return { ok: false, message: PAUSED };
      throw error;
    }
  },
});

export function createSearchDocumentsTool(host: SliceHost) {
  return defineTool({
    name: searchDocumentsTool.name,
    description: searchDocumentsTool.description,
    parameters: parametersOf(searchDocumentsTool),
    replay: "safe",
    execute: async (args, api, context) => {
      const say = (body: unknown) => ({ output: [{ type: "text" as const, text: JSON.stringify(body) }] });
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") throw new Error("No runtime job context for search_documents");
      const resolved = await host.door.resolveCaller(job.from);
      if (!resolved.ok) return say({ ok: false, error: resolved.error });
      const { searchDocuments: search } = host.config;
      if (search === undefined || !(await host.door.may(resolved.tenant, searchDocumentsTool.op))) return say({ ok: true, ...answerOf([]) });
      return say({ ok: true, ...answerOf(await search(args, job.correlationId ?? crypto.randomUUID())) });
    },
  });
}
