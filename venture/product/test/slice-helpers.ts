/**
 * Helpers for slice A worker tests. Every test company, shop, number, bill and
 * batch is made up; nothing here is real.
 */
import { env } from "cloudflare:test";
import type {
  ReceiveMessageInput,
  ReceiveMessageResult,
  ResendApprovalRpcInput,
  ResendApprovalRpcResult,
  SliceConfig,
  SliceRpc,
  SliceStateView,
  SubmitApprovalRpcInput,
  SubmitApprovalRpcResult,
} from "../src/slice/protocol.ts";
import type { OpenApprovalResult } from "../src/dsor/types.ts";
import type { FakeHook } from "../src/dsor/port.ts";
import {
  APPROVAL_TTL_MS,
  PHOTO_READS,
  SEED_STOCK,
  SLICE_AS_OF,
  TEST_APPROVAL_BASE_URL,
  TEST_COMPANY_ID,
  TEST_COMPANY_NAME,
  TEST_LINKED_NUMBER,
  TEST_OWNER_SUBJECT,
  TEST_SHOP_ID,
} from "./slice-fixtures.ts";

const OWNER_SIGNED_IN = { companyId: TEST_COMPANY_ID, subject: TEST_OWNER_SUBJECT };
export const SLICE_BASE_CLOCK_MS = Date.parse("2026-12-24T09:00:00.000Z");

export function makeConfig(overrides: Partial<SliceConfig> = {}): SliceConfig {
  return {
    companyId: TEST_COMPANY_ID,
    companyName: TEST_COMPANY_NAME,
    shopId: TEST_SHOP_ID,
    shopName: "Test Shop (made-up)",
    ownerSubject: TEST_OWNER_SUBJECT,
    linkedNumber: TEST_LINKED_NUMBER,
    stock: SEED_STOCK.map((row) => ({ ...row })),
    photoReads: PHOTO_READS,
    asOf: SLICE_AS_OF,
    withinDays: 30,
    approvalTtlMs: APPROVAL_TTL_MS,
    approvalBaseUrl: TEST_APPROVAL_BASE_URL,
    clockMs: SLICE_BASE_CLOCK_MS,
    ...overrides,
  };
}

export function conversationObjectName(
  conversationId: string,
  companyId = TEST_COMPANY_ID,
): string {
  return `company:${companyId}:conversation:${conversationId}`;
}

export function sliceStub(conversationId: string, companyId = TEST_COMPANY_ID): SliceRpc {
  const name = conversationObjectName(conversationId, companyId);
  const namespace = env.SLICE_WORKER;
  return namespace.get(namespace.idFromName(name)) as unknown as SliceRpc;
}

export function uniqueConversation(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function setupSlice(
  overrides: Partial<SliceConfig> = {},
  conversationId?: string,
): Promise<{ id: string; stub: SliceRpc }> {
  const id = conversationId ?? uniqueConversation("conv");
  const stub = sliceStub(id);
  await stub.configure(makeConfig(overrides));
  return { id, stub };
}

export function sendSliceMessage(
  stub: SliceRpc,
  input: ReceiveMessageInput,
): Promise<ReceiveMessageResult> {
  return stub.receiveMessage(input);
}

export function submitSliceApproval(
  stub: SliceRpc,
  input: Omit<SubmitApprovalRpcInput, "signedIn">,
): Promise<SubmitApprovalRpcResult> {
  return stub.submitApproval({ ...input, signedIn: OWNER_SIGNED_IN });
}

export function resendSliceApproval(
  stub: SliceRpc,
  input: ResendApprovalRpcInput,
): Promise<ResendApprovalRpcResult> {
  return stub.resendApproval(input);
}

export function openSliceLink(stub: SliceRpc, token: string): Promise<OpenApprovalResult> {
  return stub.openApprovalLink({ token, signedIn: OWNER_SIGNED_IN });
}

export function setSliceHook(stub: SliceRpc, hook: FakeHook | null): Promise<{ ok: true }> {
  return stub.testSetStoreHook({ hook });
}

export async function waitForState(
  stub: SliceRpc,
  predicate: (state: SliceStateView) => boolean,
  timeoutMs = 5000,
): Promise<SliceStateView> {
  const started = Date.now();
  let last: SliceStateView | undefined;
  for (;;) {
    last = await stub.describeState();
    if (predicate(last)) return last;
    if (Date.now() - started > timeoutMs) {
      const summary = {
        nowMs: last.nowMs,
        proposals: last.store.proposals.map((p) => `${p.proposalId}:${p.mode}:${p.status}:v${p.approvalVersion}:task=${String(p.taskId)}`),
        postings: last.store.postings.length,
        intents: last.store.intents.map((i) => `${i.op}:${i.status}`),
        outbox: last.outbox.map((m) => `${m.kind}:${m.proposalId ?? "-"}`),
        tasks: last.liveTasks,
        wake: last.wake,
      };
      throw new Error(
        `Timed out after ${timeoutMs}ms waiting for slice state; last state: ${JSON.stringify(summary)}`,
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 15));
  }
}
