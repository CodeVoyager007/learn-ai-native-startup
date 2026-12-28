/** The founder's connector tools (docs/mcp-tools.md), the bill screen's tools (docs/screens.md) and the long job (docs/long-work.md). None of them can approve, delete or change stock. */
import { getJobStatusTool, startExpiryRunTool } from "./expiry-run-job.ts";
import { getApprovalLinkTool } from "./get-approval-link.ts";
import { listExpiringStockTool } from "./list-expiring-stock.ts";
import { listPendingApprovalsTool } from "./list-pending-approvals.ts";
import { markBillLineTool, saveBillLineMarkTool } from "./mark-bill-line.ts";
import { proposeReturnTool } from "./propose-return.ts";
import { listBillLinesTool, reviewWaitingBillTool } from "./review-waiting-bill.ts";
import { searchDocumentsTool } from "./search-documents.ts";
import type { SharedTool } from "./shared.ts";
import { stockValueAtRiskTool } from "./stock-value-at-risk.ts";

export const MCP_TOOLS = [
  listExpiringStockTool, stockValueAtRiskTool, listPendingApprovalsTool, proposeReturnTool, getApprovalLinkTool,
  reviewWaitingBillTool, listBillLinesTool, markBillLineTool, saveBillLineMarkTool,
  startExpiryRunTool, getJobStatusTool, searchDocumentsTool,
] as unknown as readonly SharedTool[];
