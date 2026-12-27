/**
 * The durable approval task for slice A. One task per active approval link.
 * It sleeps until the link expires or an approve/reject signal arrives, so
 * nothing runs while the owner is deciding. On approve it applies the
 * proposal through the door; on reject or expiry it records the outcome and
 * tells the owner. A superseded link's task is aborted by resendApproval.
 */
import type { Context } from "@earendil-works/chord/context";
import {
  defineSignal,
  defineTask,
  type Task,
  type TaskRuntime,
  type ToolExecutionApi,
} from "@earendil-works/pi-durable";
import { obj, str } from "@earendil-works/pi-schema";
import type { ApprovalLinkInfo, ProposalMode, TenantContext } from "../dsor/types.ts";
import type { SliceHost } from "./host.ts";

export const APPROVAL_TASK_KIND = "app.slice.approval";

export const ApprovalSignal = defineSignal({
  name: "app.slice.approval-decision",
  version: 1,
  schema: obj({ decision: str() }),
});

export type ApprovalTaskInput = {
  companyId: string;
  to: string;
  proposalId: string;
  mode: ProposalMode;
  version: number;
  expiresAt: number;
  signalKey: string;
};

export type ApprovalTaskState = { phase: "wait" } | { phase: "decide" };

export const REJECTED_TEXT = "This request was rejected, so nothing was recorded.";
export const EXPIRED_TEXT = "This approval link expired before anyone decided. Nothing was recorded.";

export function approvalTaskInput(link: ApprovalLinkInfo, to: string, companyId: string): ApprovalTaskInput {
  return {
    companyId,
    to,
    proposalId: link.proposalId,
    mode: link.mode,
    version: link.version,
    expiresAt: link.expiresAt,
    signalKey: link.signalKey,
  };
}

export function createApprovalTask(host: SliceHost): Task<ApprovalTaskInput, ApprovalTaskState, null, object> {
  return defineTask<ApprovalTaskInput, ApprovalTaskState, null, object>({
    name: APPROVAL_TASK_KIND,
    version: 1,
    initial: () => ({ phase: "wait" }),
    phases: {
      wait: async (task, runtime: TaskRuntime<ApprovalTaskInput, ApprovalTaskState, null, object>, context: Context) => {
        await runtime.commit(
          () => ({
            status: "sleeping",
            checkpoint: { phase: "decide" },
            until: task.input.expiresAt,
            signals: [ApprovalSignal.key(task.input.signalKey)],
          }),
          context,
        );
      },
      decide: async (task, runtime: TaskRuntime<ApprovalTaskInput, ApprovalTaskState, null, object>, context: Context) => {
        const release = host.beginDecide();
        try {
          const input = task.input;
          const signal = await runtime.readSignal(ApprovalSignal, input.signalKey, context);
          if (signal?.kind === "value" && signal.value.decision === "approve") {
            const outcome = await host.completeApproved({
              companyId: input.companyId,
              proposalId: input.proposalId,
            });
            await host.appendOutbox({
              to: input.to,
              proposalId: input.proposalId,
              kind: outcome.kind,
              text: outcome.text,
              dedupeKey: `approval:${input.proposalId}:v${input.version}:${outcome.kind}`,
            });
          } else if (signal?.kind === "value" && signal.value.decision === "reject") {
            await host.appendOutbox({
              to: input.to,
              proposalId: input.proposalId,
              kind: "rejected",
              text: REJECTED_TEXT,
              dedupeKey: `approval:${input.proposalId}:v${input.version}:rejected`,
            });
          } else {
            const expired = await host.door.expireApproval(input.companyId, input.proposalId);
            const shouldTell =
              expired.kind === "expired" ||
              (expired.kind === "already_decided" && expired.proposalStatus === "expired");
            if (shouldTell) {
              await host.appendOutbox({
                to: input.to,
                proposalId: input.proposalId,
                kind: "expired",
                text: EXPIRED_TEXT,
                dedupeKey: `approval:${input.proposalId}:v${input.version}:expired`,
              });
            }
          }
          await runtime.commit(
            () => ({ status: "terminal", outcome: { status: "completed", result: null } }),
            context,
          );
        } finally {
          release();
        }
      },
    },
    abort: async (_task, runtime: TaskRuntime<ApprovalTaskInput, ApprovalTaskState, null, object>, context: Context) => {
      await runtime.commit(
        () => ({ status: "terminal", outcome: { status: "aborted", reason: "superseded" } }),
        context,
      );
    },
  });
}

/**
 * Creates the approval task from a tool call, records its id on the proposal and queues
 * the link for the one person it names. Gives the sender's own link, or null when
 * someone else has to approve: the sender, and the model, then never see it.
 */
export async function startApprovalTask(args: {
  host: SliceHost;
  approvalTask: Task<ApprovalTaskInput, ApprovalTaskState, null, object>;
  api: ToolExecutionApi;
  context: Context;
  link: ApprovalLinkInfo;
  to: string;
  sender: TenantContext;
  message: (url: string) => string;
  correlationId: string | undefined;
}): Promise<string | null> {
  const { host, approvalTask, api, context, link, to, sender, message, correlationId } = args;
  const { companyId } = sender;
  const taskId = await api.createTask(
    approvalTask,
    approvalTaskInput(link, to, companyId),
    { ownership: { kind: "conversation" }, key: `approval:${link.proposalId}:v${link.version}` },
    context,
  );
  const proposal = await host.adapter.getProposal(companyId, link.proposalId);
  if (proposal !== undefined) {
    proposal.taskId = Number(taskId);
    proposal.conversation = host.config.conversation;
    if (correlationId !== undefined) proposal.correlationId = correlationId;
    await host.adapter.saveProposal(proposal);
  }
  const own = link.approver === sender.subject;
  await host.appendOutbox({
    to: own ? to : ((await host.config.phoneOf(link.approver)) ?? ""),
    proposalId: link.proposalId,
    kind: "draft_link",
    text: message(link.url),
    dedupeKey: `draft_link:${link.proposalId}:v${link.version}`,
  });
  return own ? link.url : null;
}
