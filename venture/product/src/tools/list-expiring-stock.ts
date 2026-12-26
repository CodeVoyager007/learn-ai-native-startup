/**
 * Tool list_expiring_stock: this shop's batches that expired or expire within the window,
 * through the DSoR door. The shop and as-of date come from the runtime, never from the
 * model's arguments.
 */
import { defineTool } from "@earendil-works/pi-durable";
import { z } from "zod";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";
import { parametersOf, sharedTool } from "./shared.ts";
import { Days, Entry, stockWindow, Window } from "./stock-window.ts";

export const listExpiringStockTool = sharedTool({
  name: "list_expiring_stock",
  title: "Expiring stock",
  op: "list_expiring_stock",
  description:
    "Lists this shop's medicine batches that expire within the given days, and those that have already expired, with batch, expiry date, quantity and price. " +
    "Use for \"what's expiring\", \"what has expired\", or to find a batch before proposing a return. " +
    "Not for bills or approvals, and not for the total money at risk (get_stock_value_at_risk).",
  readOnly: true,
  input: z.strictObject({ days: Days }),
  output: Window.extend({ expiring: z.array(Entry), expired: z.array(Entry) }),
  async run(call, { days }) {
    const found = await stockWindow(call, days);
    if (!found.ok) return found;
    const { window, expiring, expired } = found;
    return {
      ok: true,
      summary: `As of ${window.asOf}: ${expiring.length} batches expire by ${window.throughDate} (${window.days} days), and ${expired.length} have already expired and are not for sale.`,
      data: { ...window, expiring, expired },
    };
  },
});

export function createListExpiringStockTool(host: SliceHost) {
  return defineTool({
    name: listExpiringStockTool.name,
    description: listExpiringStockTool.description,
    parameters: parametersOf(listExpiringStockTool),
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
        { withinDays: args.days ?? config.withinDays },
        { asOf: config.asOf },
      );
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }
      return { output: [{ type: "text", text: JSON.stringify({ ok: true, view: result.data }) }] };
    },
  });
}
