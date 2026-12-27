/** An approved bill reaches the stock list even when the task that waited for the answer is gone. Made-up data. */
import { describe, expect, it } from "vitest";
import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import type { FakeAdapterState } from "../src/dsor/fake-adapter.ts";
import type { SliceRpc } from "../src/slice/protocol.ts";
import { CLEAN_CONFIRMED_LINES, ORDER_BILL_MESSAGE, TEST_LINKED_NUMBER, extractToken } from "./slice-fixtures.ts";
import { sendSliceMessage, setSliceHook, setupSlice, submitSliceApproval } from "./slice-helpers.ts";

type Stub = Parameters<typeof runDurableObjectAlarm>[0];
const LEDGER = "slice:adapter-state";
const approve = (token: string) => ({ token, decision: "approve" as const, lines: CLEAN_CONFIRMED_LINES });
const ringAlarm = (stub: SliceRpc) => runDurableObjectAlarm(stub as unknown as Stub);
const proposalIn = (state: FakeAdapterState) => Object.values(state.companies)[0].proposals[0];

async function waitingBill(clockMs?: number) {
  const { stub } = await setupSlice({ stock: [], ...(clockMs === undefined ? {} : { clockMs }) });
  const sent = await sendSliceMessage(stub, { from: TEST_LINKED_NUMBER, text: ORDER_BILL_MESSAGE, photoRef: "photo-clean" });
  return { stub, token: extractToken(sent.reply) };
}

/** Loses the waiting task from the made-up ledger, as a crash would, then starts the object again. */
async function restartWithTask(stub: SliceRpc, taskId: number | null): Promise<void> {
  await runInDurableObject(stub as unknown as Stub, async (_object, ctx) => {
    const state = (await ctx.storage.get(LEDGER)) as FakeAdapterState;
    proposalIn(state).taskId = taskId;
    await ctx.storage.put(LEDGER, state);
  });
  await evictDurableObject(stub as unknown as Stub);
}

async function expectRecordedOnce(stub: SliceRpc): Promise<void> {
  const { store, outbox } = await stub.describeState();
  expect(store.proposals[0].status).toBe("applied");
  expect(store.postings).toHaveLength(1);
  expect(store.stock).toHaveLength(3);
  expect(outbox.filter((m) => m.kind === "bill_recorded")).toHaveLength(1);
}

describe("an approved bill and its waiting task", () => {
  it.each([["is unknown", 999_999], ["was never saved", null]])("is recorded at once when its task %s", async (_how, taskId) => {
    const { stub, token } = await waitingBill();
    await restartWithTask(stub, taskId);
    const answer = await submitSliceApproval(stub, approve(token));
    expect(answer).toMatchObject({ status: "approved", reply: expect.stringContaining("Recorded bill INV-DEMO-1001") });
    await expectRecordedOnce(stub);
  });

  it("tells the sender once when a rejected bill's task is gone", async () => {
    const { stub, token } = await waitingBill();
    await restartWithTask(stub, 999_999);
    expect(await submitSliceApproval(stub, { token, decision: "reject" })).toMatchObject({ status: "rejected", reply: expect.stringMatching(/nothing was recorded/i) });
    const { store, outbox } = await stub.describeState();
    expect(store.postings).toHaveLength(0);
    expect(outbox.filter((m) => m.kind === "rejected")).toHaveLength(1);
  });

  it.each(["throwBeforeWrite", "throwAfterWrite"] as const)("is recorded by itself, once, after a stock write that failed (%s)", async (behaviour) => {
    const { stub, token } = await waitingBill();
    await setSliceHook(stub, { op: "executePostConfirmedBill", behaviour });
    await submitSliceApproval(stub, approve(token));
    expect((await stub.describeState()).store.proposals[0].status).toBe("approved");

    await setSliceHook(stub, null);
    await ringAlarm(stub);
    await expectRecordedOnce(stub);
    // Nothing is left to do, so another alarm changes nothing.
    await ringAlarm(stub);
    await expectRecordedOnce(stub);
  });

  it("a second press of Approve finishes a bill that was not recorded", async () => {
    const { stub, token } = await waitingBill();
    await setSliceHook(stub, { op: "executePostConfirmedBill", behaviour: "throwBeforeWrite" });
    await submitSliceApproval(stub, approve(token));
    await setSliceHook(stub, null);
    expect(await submitSliceApproval(stub, approve(token))).toMatchObject({ status: "error", error: { code: "APPROVAL_ALREADY_USED" } });
    await expectRecordedOnce(stub);
  });
});

describe("the alarm", () => {
  it("rings only when the link ends, while a link is all that waits", async () => {
    // Alarms run on the computer's own clock, so this shop's clock is the same.
    const { stub } = await waitingBill(Date.now());
    await ringAlarm(stub);
    const { store } = await stub.describeState();
    const at = await runInDurableObject(stub as unknown as Stub, (_object, ctx) => ctx.storage.getAlarm());
    expect(at).toBe(store.proposals[0].expiresAt);
  });

  it("keeps ringing every minute while an approved bill is not recorded", async () => {
    const { stub, token } = await waitingBill();
    await setSliceHook(stub, { op: "executePostConfirmedBill", behaviour: "throwBeforeWrite" });
    await submitSliceApproval(stub, approve(token));
    await ringAlarm(stub);
    const at = await runInDurableObject(stub as unknown as Stub, (_object, ctx) => ctx.storage.getAlarm());
    expect((at ?? Infinity) - Date.now()).toBeLessThanOrEqual(60_000);
    expect((await stub.describeState()).store.stock).toHaveLength(0);
  });
});
