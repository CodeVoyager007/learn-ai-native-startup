// Shared by both workers (src/pi-worker.ts and src/sdk-worker.ts) and the
// Promptfoo eval provider, so the economy model is scored on the same prompt,
// tool description and default window the workers use.
export const DEFAULT_WITHIN_DAYS = 30;

export const LIST_EXPIRING_STOCK_TOOL_NAME = "list_expiring_stock";

export const LIST_EXPIRING_STOCK_TOOL_DESCRIPTION =
  "List batches in this shop expiring from the runtime as-of date through " +
  "asOf + withinDays (inclusive, default 30 days) and their exact worth in PKR. " +
  "Read-only; shop and as-of are set by the runtime.";

export const EXPIRY_SYSTEM_PROMPT =
  "You are Ledger Desk's expiry-tracking worker for one shop. Your only job is to " +
  "answer which batches in this shop expire in the next 30 days and what they are " +
  "worth, using the read-only list_expiring_stock tool. The shop and as-of date " +
  "are supplied by the runtime, never by you. Never invent numbers or list batches " +
  "outside the tool result. Politely refuse anything else, such as recording a " +
  "sale, changing stock, or computing profit.";
