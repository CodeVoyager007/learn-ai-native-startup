/** The two public addresses of the run: the simulated distributor webhook and the owner's review page. */
import { formatDisplayDate } from "../dates.ts";
import { decideReturnDraft, openReturnDraft, type DraftDecision } from "./owner-review.ts";
import type { ReturnDraftRecord } from "./run-store.ts";
import { REVIEW_PATH, type ExpiryRuntime } from "./runtime.ts";
import { problemOf } from "../log.ts";
import { runCorrelation, usageRow } from "../usage.ts";
import { createWebhookReceiver } from "./webhook.ts";

export const WEBHOOK_PATH = "/webhooks/distributor-confirmation";

type Relay = (companyId: string) => void;

const MESSAGES: Record<DraftDecision["status"], { http: number; text: string }> = {
  approved: { http: 200, text: "Approved and recorded. Nothing has been sent to the distributor, and your stock is unchanged." },
  rejected: { http: 200, text: "Rejected and recorded. Nothing has been sent." },
  nothing_left: { http: 200, text: "These batches are no longer in stock, so there is nothing to return." },
  stale_rebuilt: { http: 409, text: "Your stock changed, so the draft was rebuilt and not approved. Get a new link in the app or the chat." },
  already_decided: { http: 409, text: "This draft is already closed." },
  link_not_valid: { http: 403, text: "This link no longer works. Get a new one in the app or the chat." },
  forbidden: { http: 403, text: "You cannot decide this draft." },
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`).replaceAll("&#60;", "&lt;").replaceAll("&#62;", "&gt;");

function page(status: number, body: string): Response {
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Return draft</title><body>${body}</body></html>`,
    {
      status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "referrer-policy": "same-origin",
        "content-security-policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'",
      },
    },
  );
}

function reviewForm(draft: ReturnDraftRecord, token: string): string {
  const rows = draft.lines.map(
    (line) =>
      `<li>${escapeHtml(line.medicine)}, batch ${escapeHtml(line.batch)}, ${line.quantity} pcs, ` +
      `${line.condition === "expired" ? "expired" : "expires"} ${formatDisplayDate(line.expiry)}</li>`,
  );
  return `<h1>DRAFT return</h1><p>Distributor: ${escapeHtml(draft.distributor ?? "not known")}. Credit amount: unknown.</p>
<ul>${rows.join("")}</ul><p>Approving records your decision. It sends nothing and does not change your stock.</p>
<form method="post" action="${REVIEW_PATH}"><input type="hidden" name="token" value="${escapeHtml(token)}">
<button name="decision" value="approve">Approve</button> <button name="decision" value="reject">Reject</button></form>`;
}

/** These drafts can't be edited, so an approved one is always accepted as it was. */
async function countDecision(runtime: ExpiryRuntime, companyId: string, draftId: string, status: "approved" | "rejected"): Promise<void> {
  try {
    const draft = await runtime.store.getDraft(companyId, draftId);
    if (draft === null) return;
    await runtime.usage.add(companyId, [usageRow({
      usageId: `${draftId}:review`, companyId, correlationId: await runCorrelation(draft.runId), itemId: draftId, job: "expiry_run", work: "review",
      outcome: status === "approved" ? "accepted" : "rejected", at: runtime.now(),
    })]);
  } catch (error) {
    console.error("a decision was not counted", problemOf(error));
  }
}

async function review(request: Request, runtime: ExpiryRuntime, relay: Relay): Promise<Response> {
  const answer = (status: DraftDecision["status"]) => page(MESSAGES[status].http, `<p>${MESSAGES[status].text}</p>`);
  const { origin, pathname, searchParams } = new URL(request.url);
  if (request.method === "GET") {
    const token = searchParams.get("token") ?? "";
    const person = await runtime.signedIn(request);
    if (person === null) {
      const next = `${pathname}?token=${encodeURIComponent(token)}`;
      return new Response(null, { status: 303, headers: { location: `/app?next=${encodeURIComponent(next)}`, "cache-control": "no-store" } });
    }
    const opened = await openReturnDraft(runtime, token, person);
    return opened.status === "open" ? page(200, reviewForm(opened.draft, token)) : answer(opened.status);
  }
  if (request.method !== "POST") return new Response(null, { status: 405 });
  if (request.headers.get("origin") !== origin) return page(403, "<p>That request came from another site.</p>");
  const person = await runtime.signedIn(request);
  if (person === null) return page(401, "<p>Please sign in, then open the link again.</p>");
  const form = new URLSearchParams(await request.text());
  const token = form.get("token") ?? "";
  const decision = form.get("decision");
  if (decision !== "approve" && decision !== "reject") return page(400, "<p>Choose approve or reject.</p>");
  const { status } = await decideReturnDraft(runtime, token, decision, person);
  if (status === "approved" || status === "rejected" || status === "nothing_left") {
    const verified = await runtime.signer.verify(token, runtime.now());
    if (verified.ok) relay(verified.payload.cid);
    if (verified.ok && status !== "nothing_left") await countDecision(runtime, verified.payload.cid, verified.payload.pid, status);
  }
  return answer(status);
}

async function webhook(request: Request, runtime: ExpiryRuntime, relay: Relay): Promise<Response> {
  const receiver = createWebhookReceiver({
    secretFor: (companyId) => runtime.webhookSecretFor(companyId),
    nowSeconds: () => Math.floor(runtime.now() / 1000),
    // The outbox row is the durable memory: the same event id is written once per company.
    async onAccepted({ eventId, companyId, runId, returnDraftId, distributor, creditPkr, simulated }) {
      const fresh = await runtime.store.commit(companyId, {
        events: [{
          eventId: `distributor:${eventId}`, companyId, type: "distributor.confirmed",
          payload: { runId, draftId: returnDraftId, distributor, creditPkr, simulated }, createdAt: runtime.now(),
        }],
      });
      relay(companyId);
      return fresh === 0 ? "duplicate" : undefined;
    },
  });
  return receiver.handle(request);
}

export async function handleExpiryRequest(
  request: Request,
  getRuntime: () => Promise<ExpiryRuntime>,
  relay: (runtime: ExpiryRuntime, companyId: string) => void,
): Promise<Response> {
  const { pathname } = new URL(request.url);
  if (pathname !== WEBHOOK_PATH && pathname !== REVIEW_PATH) return new Response("Not found", { status: 404 });
  const runtime = await getRuntime();
  const send: Relay = (companyId) => relay(runtime, companyId);
  return pathname === WEBHOOK_PATH ? webhook(request, runtime, send) : review(request, runtime, send);
}
