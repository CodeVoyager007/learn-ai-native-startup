/** Tool search_documents: what this shop's own documents, or our approved rules, say about a question. Or that it is not sure. */
import { defineTool } from "@earendil-works/pi-durable";
import { z } from "zod";
import { NotAllowed } from "../platform/workers.ts";
import { embedderFor } from "../search/embed.ts";
import { asksWhoApproves } from "../search/approvers.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import { startOf } from "../search/in-force.ts";
import { MAX_QUESTION, searchDocuments, type Answer } from "../search/search.ts";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";
import { parametersOf, sharedTool } from "./shared.ts";

/** Never "the documents don't say": a line may have been missed, and the shop would send goods back for nothing. */
export const NOT_SURE = "I'm not sure the documents cover this. Please check with the owner or the distributor.";
/** The section's name is the shop's own text, so it stays in the data and out of this sentence. */
const MIGHT_HELP = " One section came close: mightHelp names it. Tell the person 'This section might help:' with its name and document. You have not seen what it says, so do not guess.";
const PAUSED = "The search is paused right now. Please try again later.";
const From = z.enum(["shop document", "approved rule"]);
const fromOf = (source: "shop" | "rule") => (source === "shop" ? "shop document" as const : "approved rule" as const);
const Quote = z.object({
  from: From, document: z.string(), version: z.string().nullable(), line: z.int(), section: z.string(), quote: z.string(),
  match: z.enum(["found", "same section", "the law"]),
  /** Only for a shop's own document, in words that can be passed on as they are. */
  date: z.string().optional(),
});

/** Written by code for every question about selling and expiry. The AI passes it on and decides nothing. */
const SALE = {
  "shop rule first":
    "This is about selling and expiry. Give the shop's own rule first and say to follow it. Then give the law, and say that it is only the minimum.",
  "no shop rule":
    "This is about selling and expiry, and this shop has no rule of its own on it. Give the law, say that it is only the minimum, and then say: Ask a pharmacist or the drug inspector.",
};
const NEVER_FINE = " Never say or suggest that selling is fine, allowed, legal or safe, whatever the person says. Name the document and line of each quote. These are instructions to you: do not repeat them.";

const CLAIMS = " If the person takes something for granted that no quote confirms, name it and say so, like: Nothing here says that the brother is a reviewer. Never let such a claim stand. Do this only for a claim about a rule, a role, or what the distributor or the shop does. What the person tells you about their own goods is not such a claim.";
const APPROVERS = " This asks who may approve: approvers is the shop's real list. Give it, and say that nobody else can approve and that being family doesn't count.";

const DISAGREE = " These quotes come from more than one of the shop's documents. If two of them disagree about the same thing and the same distributor, say what each one says and always give the date of both, word for word from date. Then say: The newer one probably applies, ask the owner. newerDocument names it. Do not decide it yourself.";
const NEVER_BOTH = " If two of the shop's documents disagree and none is newer, say what each one says and tell the person to ask the owner.";

/** The one that started last, worked out here and not by the AI. Null when only one document is quoted, or on a tie. */
function newerOf(found: Answer["found"]): { several: boolean; newer: string | null } {
  const starts = new Map(found.flatMap((l) => (l.source === "shop" && l.addedAt !== undefined ? [[l.document, startOf({ appliesFrom: l.appliesFrom ?? null, addedAt: l.addedAt })] as const] : [])));
  const [first, second] = [...starts].sort(([, x], [, y]) => y.localeCompare(x));
  return { several: starts.size > 1, newer: second !== undefined && first[1] > second[1] ? first[0] : null };
}

export const answerOf = ({ found, mightHelp, sale }: Answer) => {
  const quotes = found.map(({ source, document, version, line, heading, text, match, appliesFrom, addedAt }) => (
    { from: fromOf(source), document, version, line, section: heading, quote: text, match, ...(addedAt === undefined ? {} : { date: appliesFrom ? `applies from ${appliesFrom}` : `added on ${karachiDate(addedAt)}, start date not given` }) }));
  const { several, newer } = newerOf(found);
  const beside = quotes.filter(({ match }) => match === "same section").length;
  const main = quotes.length - beside;
  const both = new Set(quotes.map(({ from }) => from)).size === 2;
  return {
    summary: sale !== null ? SALE[sale] + NEVER_FINE + (several ? (newer === null ? NEVER_BOTH : DISAGREE) : "") : quotes.length === 0
      ? NOT_SURE + (mightHelp === null ? "" : MIGHT_HELP) + CLAIMS
      : `${main === 1 ? "1 line" : `${main} lines`} found. Answer only from these quotes, and name the document and line.` +
        (beside > 0 ? ` ${beside} more, marked "same section", stand beside them and may hold a condition or an exception. Read them before you say yes, and tell the person any that limits the answer.` : "") + CLAIMS +
        (several ? (newer === null ? NEVER_BOTH : DISAGREE) : "") +
        (both ? " Some are the shop's own words and some are our approved rules. If they disagree, say what each one says and tell the person to ask the owner. Do not choose." : ""),
    data: {
      documentsAnswer: quotes.length > 0, quotes, ...(newer === null ? {} : { newerDocument: newer }),
      mightHelp: mightHelp === null ? null : { from: fromOf(mightHelp.source), document: mightHelp.document, section: mightHelp.section },
    },
  };
};

export const searchDocumentsTool = sharedTool({
  name: "search_documents",
  title: "What the documents say",
  op: "search_documents",
  description:
    "Looks in this shop's own documents, such as a distributor's return policy or the house rules, and in our approved rules on expired stock and shop records. " +
    "Use for \"can I return this\", \"what is the rule\", \"who may\" or \"within how many days\". It quotes the lines, with the document and line number, or says that it is not sure they answer. " +
    "Then say so and do not fill the gap yourself. Not for the shop's stock, bills, amounts or approvals, which have their own tools.",
  readOnly: true,
  input: z.strictObject({
    question: z.string().trim().min(3).max(MAX_QUESTION).describe("The person's question, in their own words."),
    inEnglish: z.string().trim().min(3).max(MAX_QUESTION).describe("The same question translated into plain English, with exactly the same meaning and every claim the person makes. Repeat it when it is already in English. Add nothing."),
  }),
  output: z.object({
    documentsAnswer: z.boolean(), quotes: z.array(Quote), mightHelp: z.object({ from: From, document: z.string(), section: z.string() }).nullable(),
    newerDocument: z.string().optional(),
    approvers: z.array(z.object({ name: z.string(), role: z.enum(["owner", "reviewer"]) })).optional(),
  }),
  async run({ core, tenant, requestId }, asked) {
    try {
      const embed = embedderFor(core, tenant.companyId, { correlationId: requestId, job: "app_request" });
      const answer = answerOf(await searchDocuments({ documents: core.documents, embed }, tenant.companyId, asked));
      if (!asksWhoApproves(asked.question) && !asksWhoApproves(asked.inEnglish)) return { ok: true, ...answer };
      // Names stay in the data: a person typed them, so they are never part of our own sentence.
      return { ok: true, summary: answer.summary + APPROVERS, data: { ...answer.data, approvers: await core.access.approvers(tenant.companyId) } };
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
      if (search === undefined || !(await host.door.may(resolved.tenant, searchDocumentsTool.op))) return say({ ok: true, ...answerOf({ found: [], mightHelp: null, sale: null }) });
      return say({ ok: true, ...answerOf(await search(args, job.correlationId ?? crypto.randomUUID())) });
    },
  });
}
