/** Stock that has expired or expires soon, read once through the door. All sums are done there in exact decimals. */
import { z } from "zod";
import type { ListExpiringStockView } from "../dsor/types.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import type { ToolCall } from "./shared.ts";

export const Days = z.int().min(1).max(90).default(30).describe("How many days ahead to look, 1 to 90. Leave out for 30.");

export const Entry = z.object({
  medicine: z.string(), batch: z.string(), expiry: z.string(), quantity: z.int(), unitPricePkr: z.string(), valuePkr: z.string(),
});

export const Window = z.object({ asOf: z.string(), throughDate: z.string(), days: z.int(), currency: z.literal("PKR") });

const entryOf = ({ lineValuePkr, ...item }: ListExpiringStockView["items"][number]) => ({ ...item, valuePkr: lineValuePkr });

export async function stockWindow({ core, tenant }: ToolCall, days: number) {
  const result = await core.door.listExpiringStock(tenant, { withinDays: days }, { asOf: karachiDate(core.now()) });
  if (!result.ok) return { ok: false as const, message: result.error.message };
  const view = result.data;
  return {
    ok: true as const,
    window: { asOf: view.asOf, throughDate: view.throughDate, days: view.withinDays, currency: view.currency },
    expiring: view.items.map(entryOf),
    expired: view.notForSale.map(entryOf),
    expiringValuePkr: view.totalValuePkr,
    expiredValuePkr: view.totalNotForSalePkr,
  };
}
