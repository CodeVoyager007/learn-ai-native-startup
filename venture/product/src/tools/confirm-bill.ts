/**
 * Tool confirm_bill: applies an owner-approved bill or correction to the
 * ledger through the DSoR door for the caller linked to this conversation.
 * Only callable by other tools, never offered to the model.
 */
import { defineTool } from "@earendil-works/pi-durable";
import { obj, str } from "@earendil-works/pi-schema";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";

export const CONFIRM_BILL_TOOL_NAME = "confirm_bill";

export function createConfirmBillTool(host: SliceHost) {
  return defineTool({
    name: CONFIRM_BILL_TOOL_NAME,
    description: "Apply an owner-approved bill or correction to the ledger.",
    parameters: obj({ proposalId: str() }),
    callers: ["tools"],
    replay: "unsafe",
    execute: async (args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for confirm_bill");
      }
      const config = host.config;
      const door = host.door;
      const resolved = await door.resolveCaller(job.from);
      if (!resolved.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: resolved.error }) }] };
      }
      const result = await door.confirmBill(resolved.tenant, { proposalId: args.proposalId }, { asOf: config.asOf });
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }
      return { output: [{ type: "text", text: JSON.stringify({ ok: true, data: result.data }) }] };
    },
  });
}
