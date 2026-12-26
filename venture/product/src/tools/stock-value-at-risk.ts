/** Tool get_stock_value_at_risk: how much money is in stock that expired or soon will. */
import { z } from "zod";
import { formatPkr } from "../money.ts";
import { sharedTool } from "./shared.ts";
import { Days, Entry, stockWindow, Window } from "./stock-window.ts";

export const VALUE_LIMITS =
  "Values use the buying price on the confirmed bill. Sales are not recorded, so a batch that was partly sold still counts in full.";

export const stockValueAtRiskTool = sharedTool({
  name: "get_stock_value_at_risk",
  title: "Money at risk in expiring stock",
  op: "list_expiring_stock",
  description:
    "The total value in rupees of this shop's stock that expires within the given days, and separately of stock that has already expired. " +
    "Use for \"how much money is at risk\" or \"how much will I lose\". Totals are already added up exactly, with the period, the as-of date and the batches behind them: " +
    "report them as given and do not add the two together. Not for listing what is expiring without money (list_expiring_stock), and not for sales, profit, purchases or cash.",
  readOnly: true,
  input: z.strictObject({ days: Days }),
  output: Window.extend({
    expiringValuePkr: z.string(), expiredValuePkr: z.string(),
    expiringEntries: z.array(Entry), expiredEntries: z.array(Entry), limits: z.string(),
  }),
  async run(call, { days }) {
    const found = await stockWindow(call, days);
    if (!found.ok) return found;
    const { window, expiring, expired, expiringValuePkr, expiredValuePkr } = found;
    return {
      ok: true,
      summary:
        `As of ${window.asOf}: ${formatPkr(expiringValuePkr)} of stock expires by ${window.throughDate} (${expiring.length} batches). ` +
        `Separately, ${formatPkr(expiredValuePkr)} has already expired and is not for sale (${expired.length} batches). ${VALUE_LIMITS}`,
      data: { ...window, expiringValuePkr, expiredValuePkr, expiringEntries: expiring, expiredEntries: expired, limits: VALUE_LIMITS },
    };
  },
});
