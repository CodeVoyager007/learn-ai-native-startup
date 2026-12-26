/** Tool get_approval_link: a fresh signed page for one waiting item. It decides nothing. */
import { z } from "zod";
import { waitingConversation } from "../customer/conversations.ts";
import { sharedTool } from "./shared.ts";

export const getApprovalLinkTool = sharedTool({
  name: "get_approval_link",
  title: "Get an approval page",
  op: "resend_approval",
  description:
    "Gives the signed page where the signed-in person can check and approve or reject one waiting bill or return. A new link cancels the earlier one. " +
    "Use after list_pending_approvals or propose_return, when the person wants to approve or correct an item, or to open a return. Not for only looking at a bill's lines: use review_waiting_bill or list_bill_lines. " +
    "Do not say an item is approved: approving never happens in the chat, only on that page. The link works only for this person, for 24 hours.",
  readOnly: false,
  input: z.strictObject({
    itemId: z.string().regex(/^[\w-]{1,200}$/).describe("The item ID from list_pending_approvals or propose_return."),
  }),
  output: z.object({ itemId: z.string(), approvalLink: z.string(), validForHours: z.int() }),
  async run({ env, core, tenant }, { itemId }) {
    const conversation = await waitingConversation(env, core.port, tenant, itemId);
    const result = await conversation.issueApprovalLink({ signedIn: { companyId: tenant.companyId, subject: tenant.subject }, proposalId: itemId });
    if (!result.ok) return { ok: false, message: result.error.message };
    return {
      ok: true,
      summary: `Nothing is approved yet. Open this page to check it and decide: ${result.url}`,
      data: { itemId, approvalLink: result.url, validForHours: 24 },
    };
  },
});
