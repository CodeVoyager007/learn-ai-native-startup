/** Tool list_pending_approvals: what waits for a decision. For the owner and reviewers only. */
import { z } from "zod";
import type { ProposalRecord } from "../dsor/types.ts";
import { isValidMoney, multiplyMoney, sumMoney } from "../money.ts";
import { mayApprove } from "../tenant/roles.ts";
import { sharedTool } from "./shared.ts";

const NOTE = "Bill amounts are what the AI read from the photo. Nobody has checked them yet.";

/** Null unless every line has a price and quantity, because a part total would mislead. */
export function amountOf(draft: ProposalRecord["draft"]): string | null {
  if (!("lines" in draft) || draft.lines.length === 0) return null;
  const values: string[] = [];
  for (const { quantity, unitPricePkr } of draft.lines) {
    if (quantity === null || unitPricePkr === null || !Number.isInteger(quantity) || quantity < 0 || !isValidMoney(unitPricePkr)) return null;
    values.push(multiplyMoney(unitPricePkr, quantity));
  }
  return sumMoney(values);
}

export const listPendingApprovalsTool = sharedTool({
  name: "list_pending_approvals",
  title: "Waiting for approval",
  op: "list_approvals",
  description:
    "Lists the distributor bills and return drafts in this shop that wait for someone to approve them, with an item ID for each. " +
    "Use for \"what do I need to approve\" or to find an item before get_approval_link. Only owners and reviewers may see it. " +
    "Not for bills that were already approved, purchase history or spending: those cannot be answered here.",
  readOnly: true,
  input: z.strictObject({}),
  output: z.object({
    items: z.array(z.object({
      itemId: z.string(), kind: z.enum(["bill", "bill_correction", "return"]), status: z.enum(["waiting", "link_expired"]),
      sentOn: z.string(), sentByYou: z.boolean(), youMayApprove: z.boolean(),
      distributor: z.string().nullable(), invoiceNumber: z.string().nullable(), amountPkr: z.string().nullable(),
      batch: z.string().nullable(), quantity: z.int().nullable(),
    })),
    note: z.string(),
  }),
  async run({ core, tenant }) {
    const open = (await core.port.listProposals(tenant.companyId)).filter(
      (p) => p.shopId === tenant.shopId && (p.status === "pending_approval" || p.status === "expired"),
    );
    const items = open.map(({ proposalId, mode, status, createdAt, subject, draft }) => ({
      itemId: proposalId,
      kind: mode,
      status: status === "expired" ? "link_expired" : "waiting",
      sentOn: new Date(createdAt).toISOString().slice(0, 10),
      sentByYou: subject === tenant.subject,
      youMayApprove: mayApprove(tenant, subject),
      distributor: "lines" in draft ? draft.distributor : null,
      invoiceNumber: "lines" in draft ? draft.invoiceNumber : null,
      amountPkr: amountOf(draft),
      batch: "lines" in draft ? null : draft.batch,
      quantity: "lines" in draft ? null : draft.quantity,
    }));
    const returns = items.filter((i) => i.kind === "return").length;
    return {
      ok: true,
      summary: `${items.length} waiting for approval: ${items.length - returns} bills and ${returns} returns. ${NOTE} Approving happens on the signed page from get_approval_link.`,
      data: { items, note: NOTE },
    };
  },
});
