/**
 * Tool list_expiring_stock: lists this shop's saleable batches expiring within
 * the window, with exact PKR worth, through the DSoR door. The shop and as-of
 * come from the conversation runtime, never from the model's arguments.
 */
import { defineTool } from "@earendil-works/pi-durable";
import { int, obj, opt } from "@earendil-works/pi-schema";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";

export const LIST_EXPIRING_STOCK_TOOL_NAME = "list_expiring_stock";

export function createListExpiringStockTool(host: SliceHost) {
  return defineTool({
    name: LIST_EXPIRING_STOCK_TOOL_NAME,
    description: "List this shop's saleable stock batches that expire within the next 30 days (default), with quantity and worth in PKR.",
    parameters: obj({ withinDays: opt(int({ minimum: 1, maximum: 90 })) }),
    replay: "safe",
    execute: async (args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for list_expiring_stock");
      }
      const config = host.config;
      const door = host.door;
      const resolved = await door.resolveCaller(job.from);
      if (!resolved.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: resolved.error }) }] };
      }
      const result = await door.listExpiringStock(
        resolved.tenant,
        { withinDays: args.withinDays ?? config.withinDays },
        { asOf: config.asOf },
      );
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }
      return { output: [{ type: "text", text: JSON.stringify({ ok: true, view: result.data }) }] };
    },
  });
}
