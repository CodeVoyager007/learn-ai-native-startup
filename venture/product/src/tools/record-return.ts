/**
 * Tool record_return: asks the DSoR door to validate a return of a batch to
 * the distributor and save it as a proposal with a signed approval link. The
 * stock leaves saleable stock only after the owner approves.
 */
import { defineTool, type Task } from "@earendil-works/pi-durable";
import { int, obj, str } from "@earendil-works/pi-schema";
import { startApprovalTask, type ApprovalTaskInput, type ApprovalTaskState } from "../slice/approval-task.ts";
import { formatReturnProposed } from "../slice/format.ts";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";

export const RECORD_RETURN_TOOL_NAME = "record_return";

export function createRecordReturnTool(
  host: SliceHost,
  approvalTask: Task<ApprovalTaskInput, ApprovalTaskState, null, object>,
) {
  return defineTool({
    name: RECORD_RETURN_TOOL_NAME,
    description: "Save a return of a batch to the distributor as a proposal. The owner must approve the link before stock changes.",
    parameters: obj({ batch: str(), quantity: int({ minimum: 1 }) }),
    replay: "unsafe",
    execute: async (args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for record_return");
      }
      const config = host.config;
      const door = host.door;
      const resolved = await door.resolveCaller(job.from);
      if (!resolved.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: resolved.error }) }] };
      }
      const result = await door.recordReturn(
        resolved.tenant,
        { batch: args.batch, quantity: args.quantity },
        { asOf: config.asOf },
      );
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }
      const data = result.data;
      if (data.status === "refused") {
        return {
          output: [
            { type: "text", text: JSON.stringify({ ok: true, status: "refused", reason: data.reason, message: data.message }) },
          ],
        };
      }
      const linkUrl = await startApprovalTask({
        host,
        approvalTask,
        api,
        context,
        link: data.link,
        to: job.from,
        sender: resolved.tenant,
        message: (url) => formatReturnProposed(data.line, url),
      });
      return {
        output: [
          {
            type: "text",
            text: JSON.stringify({
              ok: true,
              status: "proposal_saved",
              proposalId: data.proposalId,
              linkUrl,
              line: data.line,
            }),
          },
        ],
      };
    },
  });
}
