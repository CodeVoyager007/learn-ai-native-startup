/** The founder's five connector tools (docs/mcp-tools.md). None of them can approve, delete or change stock. */
import { getApprovalLinkTool } from "./get-approval-link.ts";
import { listExpiringStockTool } from "./list-expiring-stock.ts";
import { listPendingApprovalsTool } from "./list-pending-approvals.ts";
import { proposeReturnTool } from "./propose-return.ts";
import type { SharedTool } from "./shared.ts";
import { stockValueAtRiskTool } from "./stock-value-at-risk.ts";

export const MCP_TOOLS = [
  listExpiringStockTool, stockValueAtRiskTool, listPendingApprovalsTool, proposeReturnTool, getApprovalLinkTool,
] as unknown as readonly SharedTool[];
