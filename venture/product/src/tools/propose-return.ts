/**
 * Tool propose_return: asks the DSoR door to validate a return of a batch to the
 * distributor and save it as a draft. The stock leaves saleable stock only after
 * someone who may approve it does so on the signed page.
 */
import { defineTool, type Task } from "@earendil-works/pi-durable";
import { z } from "zod";
import { conversationOf } from "../customer/conversations.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import { startApprovalTask, type ApprovalTaskInput, type ApprovalTaskState } from "../slice/approval-task.ts";
import { formatReturnProposed } from "../slice/format.ts";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";
import { conversationName } from "../whatsapp/conversation-name.ts";
import { clip, oneLine } from "./review-waiting-bill.ts";
import { parametersOf, sharedTool } from "./shared.ts";

const NEXT = "Use list_expiring_stock with days 90 to see the batches and quantities. Batches that have already expired are returned from Monthly return drafts in the app.";

export const proposeReturnTool = sharedTool({
  name: "propose_return",
  title: "Propose a return",
  op: "record_return",
  description:
    "Makes a return draft for one batch of this shop's stock, to send back to the distributor. Stock does not change until someone approves the draft on its signed page. " +
    "Use when the person clearly asks to return a named batch and says how many. Do not guess the batch or the quantity: look them up with list_expiring_stock or ask. " +
    "Not for approving. Not for batches that have already expired: for those, tell the person to open Monthly return drafts in the app. Asking again for the same batch and quantity gives back the draft already waiting.",
  readOnly: false,
  input: z.strictObject({
    batch: z.string().trim().min(1).max(100).describe("The batch code exactly as list_expiring_stock shows it."),
    quantity: z.int().min(1).max(1_000_000).describe("How many to return, a whole number."),
  }),
  output: z.object({
    itemId: z.string(), status: z.enum(["waiting_for_approval", "already_waiting"]),
    batch: z.string(), medicine: z.string(), expiry: z.string(), quantity: z.int(), youMayApprove: z.boolean(),
  }),
  async confirm({ core, tenant, shopName }, { batch, quantity }) {
    const found = await core.door.previewReturn(tenant, { batch, quantity }, { asOf: karachiDate(core.now()) });
    if (!found.ok) return { ok: false, message: `${found.message} ${NEXT}` };
    const name = (text: string) => oneLine(clip(text));
    const to = found.distributor === null ? "its distributor" : name(found.distributor);
    return {
      ok: true,
      question:
        `Send a return request for ${quantity} of ${name(found.medicine)}, batch ${name(found.batch)}, to ${to} for ${shopName}? ` +
        "This saves a draft that must be approved on its signed page. Nothing goes to the distributor yet, and stock does not change.",
    };
  },
  async run({ env, tenant, requestId }, { batch, quantity }) {
    const { companyId, shopId, subject } = tenant;
    const result = await conversationOf(env, conversationName(companyId, subject)).proposeReturn({ signedIn: { companyId, subject }, shopId, batch, quantity, correlationId: requestId });
    if (!result.ok) return { ok: false, message: `${result.message} ${NEXT}` };
    const { status, itemId, line, youMayApprove } = result;
    return {
      ok: true,
      summary:
        `${status === "already_waiting" ? "This return was already waiting for approval, so no second draft was made." : "The return draft is saved."} ` +
        `Item ${itemId}. Stock has not changed. ` +
        (youMayApprove ? "Get the signed page with get_approval_link; approving happens there, not in this chat." : "The shop's owner has to approve it on the signed page."),
      data: { itemId, status, ...line, youMayApprove },
    };
  },
});

export function createProposeReturnTool(
  host: SliceHost,
  approvalTask: Task<ApprovalTaskInput, ApprovalTaskState, null, object>,
) {
  return defineTool({
    name: proposeReturnTool.name,
    description: proposeReturnTool.description,
    parameters: parametersOf(proposeReturnTool),
    replay: "unsafe",
    execute: async (args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for propose_return");
      }
      const config = host.config;
      const door = host.door;
      const resolved = await door.resolveCaller(job.from);
      if (!resolved.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: resolved.error }) }] };
      }
      const result = await door.recordReturn(
        resolved.tenant,
        { batch: args.batch, quantity: args.quantity },
        { asOf: config.asOf },
      );
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }
      const data = result.data;
      if (data.status === "refused") {
        return {
          output: [
            { type: "text", text: JSON.stringify({ ok: true, status: "refused", reason: data.reason, message: data.message }) },
          ],
        };
      }
      const linkUrl = await startApprovalTask({
        host,
        approvalTask,
        api,
        context,
        link: data.link,
        to: job.from,
        sender: resolved.tenant,
        correlationId: job.correlationId,
        message: (url) => formatReturnProposed(data.line, url),
      });
      return {
        output: [
          {
            type: "text",
            text: JSON.stringify({
              ok: true,
              status: "proposal_saved",
              proposalId: data.proposalId,
              linkUrl,
              line: data.line,
            }),
          },
        ],
      };
    },
  });
}
