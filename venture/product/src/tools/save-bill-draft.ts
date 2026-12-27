/**
 * Tool save_bill_draft: sends the recorded photo read to the DSoR door, which
 * checks duplication, uncertainty and key fields, then creates a bill (or
 * correction) proposal with a signed approval link. The tool also starts the
 * durable approval task that waits for the owner's decision.
 */
import { defineTool, type Task } from "@earendil-works/pi-durable";
import { obj } from "@earendil-works/pi-schema";
import { sha256HexOf } from "../dsor/canonical.ts";
import { normalizeBillRead } from "../dsor/door.ts";
import { startApprovalTask, type ApprovalTaskInput, type ApprovalTaskState } from "../slice/approval-task.ts";
import { formatDraftRead } from "../slice/format.ts";
import type { SliceHost } from "../slice/host.ts";
import { toRecordedBillRead } from "../slice/photo-reader.ts";
import { SliceJobDoc } from "../slice/state.ts";

export const SAVE_BILL_DRAFT_TOOL_NAME = "save_bill_draft";

export function createSaveBillDraftTool(
  host: SliceHost,
  approvalTask: Task<ApprovalTaskInput, ApprovalTaskState, null, object>,
) {
  return defineTool({
    name: SAVE_BILL_DRAFT_TOOL_NAME,
    description: "Send the read bill photo to the ledger as a draft. Nothing is recorded from the bill until the owner approves the link.",
    parameters: obj({}),
    replay: "unsafe",
    execute: async (_args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for save_bill_draft");
      }
      const config = host.config;
      const door = host.door;
      const photoRef = job.photoRef ?? "";
      const recorded = photoRef !== "" ? await config.readPhoto(photoRef) : undefined;
      const read = toRecordedBillRead(recorded ?? { is_bill: false, lines: [] });

      const resolved = await door.resolveCaller(job.from);
      if (!resolved.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: resolved.error }) }] };
      }

      const result = await door.saveBillDraft(
        resolved.tenant,
        { photoRef, photoContentHash: await sha256HexOf(read), read },
        { asOf: config.asOf },
      );
      if (!result.ok) {
        return { output: [{ type: "text", text: JSON.stringify({ ok: false, error: result.error }) }] };
      }

      const data = result.data;

      if (data.status === "no_readable_lines" || data.status === "other_shop") {
        return {
          output: [{ type: "text", text: JSON.stringify({ ok: true, status: data.status, message: data.message }) }],
        };
      }

      if (data.status === "needs_owner_info") {
        return {
          output: [
            {
              type: "text",
              text: JSON.stringify({
                ok: true,
                status: data.status,
                missing: data.missing,
                message: data.message,
              }),
            },
          ],
        };
      }

      if (data.status === "duplicate") {
        if (data.differs === false || data.correctionLink === null) {
          return {
            output: [
              {
                type: "text",
                text: JSON.stringify({
                  ok: true,
                  status: "duplicate",
                  differs: false,
                  recordedOn: data.recordedOn,
                  message: data.message,
                }),
              },
            ],
          };
        }
        const linkUrl = await startApprovalTask({
          host,
          approvalTask,
          api,
          context,
          link: data.correctionLink,
          to: job.from,
          sender: resolved.tenant,
          correlationId: job.correlationId,
          message: (url) => `${data.message}\nCorrection link: ${url}`,
        });
        return {
          output: [
            {
              type: "text",
              text: JSON.stringify({
                ok: true,
                status: "duplicate",
                differs: true,
                recordedOn: data.recordedOn,
                message: data.message,
                proposalId: data.correctionLink.proposalId,
                linkUrl,
              }),
            },
          ],
        };
      }

      const draft = normalizeBillRead(read, host.config.asOf);
      const linkUrl = await startApprovalTask({
        host,
        approvalTask,
        api,
        context,
        link: data.link,
        to: job.from,
        sender: resolved.tenant,
        correlationId: job.correlationId,
        message: (url) => formatDraftRead(draft, url),
      });
      return {
        output: [
          {
            type: "text",
            text: JSON.stringify({
              ok: true,
              status: "draft_saved",
              proposalId: data.proposalId,
              mode: data.mode,
              linkUrl,
              uncertainCount: data.uncertainCount,
              recordedLines: data.recordedLines,
              draft,
            }),
          },
        ],
      };
    },
  });
}
