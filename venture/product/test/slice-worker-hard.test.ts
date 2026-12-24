/**
 * Hard tests for the slice A worker from step 18's README: a crash right after
 * the ledger write, two messages at once in one conversation, a rejection, an
 * expired link, resending, and nothing running while the link waits.
 */
import { describe, expect, it } from "vitest";
import { evictDurableObject, runDurableObjectAlarm } from "cloudflare:test";
import {
  APPROVAL_TTL_MS,
  CLEAN_CONFIRMED_LINES,
  EXPIRY_QUESTION_MESSAGE,
  ORDER_BILL_MESSAGE,
  TEST_LINKED_NUMBER,
  extractToken,
  extractTokens,
} from "./slice-fixtures.ts";
import {
  openSliceLink,
  resendSliceApproval,
  sendSliceMessage,
  setSliceHook,
  setupSlice,
  sliceStub,
  submitSliceApproval,
  waitForState,
} from "./slice-helpers.ts";

type AlarmTarget = Parameters<typeof runDurableObjectAlarm>[0];
type EvictTarget = Parameters<typeof evictDurableObject>[0];

describe("slice A hard tests", () => {
  it("nothing is running while the approval link waits; the run rests until the owner decides", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const token = extractToken(sent.reply);

    const waiting = await stub.describeState();
    expect(waiting.store.proposals).toHaveLength(1);
    expect(waiting.store.proposals[0].status).toBe("pending_approval");
    // No ledger write, no decision, no intent happened while the link waits.
    expect(waiting.store.postings).toHaveLength(0);
    expect(waiting.store.intents).toHaveLength(0);
    expect(waiting.store.bills).toHaveLength(0);
    expect(waiting.store.stock).toHaveLength(0);
    expect(waiting.outbox.map((m) => m.kind)).toEqual(["draft_link"]);
    // The only live work is the approval task, asleep on its signal and deadline.
    const approvalTasks = waiting.liveTasks.filter((t) => t.kind === "app.slice.approval");
    expect(approvalTasks).toHaveLength(1);
    expect(approvalTasks[0].state).toBe("sleeping");
    expect(waiting.liveTasks.every((t) => t.state !== "running")).toBe(true);
    expect(waiting.wake.active).toBe(false);

    // The owner approves; the run continues and posts the bill.
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    expect(approved.reply).toContain("Recorded bill INV-DEMO-1001");
    expect(approved.reply).toContain("Rs 3,370.00");

    const done = await stub.describeState();
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.bills).toHaveLength(1);
    expect(done.store.stock).toHaveLength(3);
    expect(done.liveTasks.filter((t) => t.kind === "app.slice.approval")).toHaveLength(0);
    expect(done.wake.active).toBe(false);
    expect(done.outbox.map((m) => m.kind)).toEqual(["draft_link", "bill_recorded"]);
  });

  it("a rejection records nothing, closes the link and tells the owner", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const token = extractToken(sent.reply);

    const rejected = await submitSliceApproval(stub, { token, decision: "reject" });
    expect(rejected.status).toBe("rejected");
    if (rejected.status !== "rejected") return;
    expect(rejected.reply ?? "").toMatch(/rejected/i);
    expect(rejected.reply ?? "").toMatch(/nothing was recorded/i);

    const state = await stub.describeState();
    expect(state.store.proposals[0].status).toBe("rejected");
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.intents).toHaveLength(0);
    expect(state.store.bills).toHaveLength(0);
    expect(state.store.stock).toHaveLength(0);
    expect(state.store.cases.some((c) => c.type === "owner_rejected" && c.origin === "confirmed")).toBe(true);
    expect(state.liveTasks.filter((t) => t.kind === "app.slice.approval")).toHaveLength(0);
    expect(state.outbox.map((m) => m.kind)).toEqual(["draft_link", "rejected"]);

    // The link is single use: a later approval on the same link is refused.
    const late = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(late.status).toBe("error");
    if (late.status === "error") {
      expect(late.error.code).toBe("APPROVAL_ALREADY_USED");
    }
    const after = await stub.describeState();
    expect(after.store.postings).toHaveLength(0);
    expect(after.store.stock).toHaveLength(0);
  });

  it("an expired link records nothing and is settled by the durable run; a resent link then works", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const firstToken = extractToken(sent.reply);
    const waiting = await stub.describeState();
    const proposalId = waiting.store.proposals[0].proposalId;
    const expiresAt = waiting.store.proposals[0].expiresAt;
    expect(expiresAt).toBe(waiting.nowMs + APPROVAL_TTL_MS);

    // Move the durable clock past the 24-hour link life and fire the alarm.
    const clock = await stub.advanceClock({ ms: APPROVAL_TTL_MS + 1000 });
    expect(clock.nowMs).toBeGreaterThanOrEqual(expiresAt);
    await runDurableObjectAlarm(stub as unknown as AlarmTarget);

    const settled = await waitForState(stub, (s) => s.store.proposals[0]?.status === "expired");
    expect(settled.store.proposals[0].status).toBe("expired");
    expect(settled.store.links[0].status).toBe("expired");
    expect(settled.store.cases.some((c) => c.type === "approval_expired")).toBe(true);
    expect(settled.store.postings).toHaveLength(0);
    expect(settled.store.intents).toHaveLength(0);
    expect(settled.store.bills).toHaveLength(0);
    expect(settled.store.stock).toHaveLength(0);
    const expiredMessage = settled.outbox.find((m) => m.kind === "expired");
    expect(expiredMessage?.text).toMatch(/expired/i);
    expect(expiredMessage?.text).toMatch(/nothing was recorded/i);
    expect(settled.liveTasks.filter((t) => t.kind === "app.slice.approval")).toHaveLength(0);

    const late = await submitSliceApproval(stub, {
      token: firstToken,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(late.status).toBe("error");
    if (late.status === "error") {
      expect(late.error.code).toBe("APPROVAL_EXPIRED");
    }

    // The owner asks for a fresh link; the old one stays dead, the new one approves.
    const resent = await resendSliceApproval(stub, { from: TEST_LINKED_NUMBER, proposalId });
    expect(resent.ok).toBe(true);
    if (!resent.ok) return;
    const secondToken = extractToken(resent.reply);
    expect(secondToken).not.toBe(firstToken);

    const oldPage = await openSliceLink(stub, firstToken);
    expect(oldPage.status).toBe("expired");
    const newPage = await openSliceLink(stub, secondToken);
    expect(newPage.status).toBe("open");
    if (newPage.status !== "open") return;
    expect(newPage.view.status).toBe("pending_approval");
    expect(newPage.view.proposalId).toBe(proposalId);

    const approved = await submitSliceApproval(stub, {
      token: secondToken,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    expect(approved.reply).toContain("Rs 3,370.00");

    const done = await stub.describeState();
    expect(done.store.proposals[0].status).toBe("applied");
    expect(done.store.proposals[0].approvalVersion).toBe(2);
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.bills).toHaveLength(1);
    expect(done.store.stock).toHaveLength(3);
    expect(done.outbox.map((m) => m.kind)).toEqual(["draft_link", "expired", "draft_link", "bill_recorded"]);
  });

  it("resending while a link waits revokes the old link and its waiting task", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const firstToken = extractToken(sent.reply);
    const before = await stub.describeState();
    const proposalId = before.store.proposals[0].proposalId;
    const oldTaskId = before.store.proposals[0].taskId;
    expect(oldTaskId).not.toBeNull();

    const resent = await resendSliceApproval(stub, { from: TEST_LINKED_NUMBER, proposalId });
    expect(resent.ok).toBe(true);
    if (!resent.ok) return;
    const secondToken = extractToken(resent.reply);
    expect(secondToken).not.toBe(firstToken);

    const replaced = await stub.describeState();
    expect(replaced.store.proposals[0].approvalVersion).toBe(2);
    expect(replaced.store.proposals[0].status).toBe("pending_approval");
    expect(replaced.store.links.find((l) => l.version === 1)?.status).toBe("revoked");
    expect(replaced.store.links.find((l) => l.version === 2)?.status).toBe("active");
    // The old waiting task is gone (settled superseded); only the new one sleeps.
    expect(replaced.store.proposals[0].taskId).not.toBe(oldTaskId);
    const approvalTasks = replaced.liveTasks.filter((t) => t.kind === "app.slice.approval");
    expect(approvalTasks).toHaveLength(1);
    expect(approvalTasks[0].state).toBe("sleeping");
    expect(approvalTasks[0].id).not.toBe(oldTaskId);
    expect(replaced.outbox.map((m) => m.kind)).toEqual(["draft_link", "draft_link"]);

    const oldPage = await openSliceLink(stub, firstToken);
    expect(oldPage.status).toBe("revoked");
    const oldSubmit = await submitSliceApproval(stub, {
      token: firstToken,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(oldSubmit.status).toBe("error");
    if (oldSubmit.status === "error") {
      expect(oldSubmit.error.code).toBe("APPROVAL_INVALID");
    }

    const approved = await submitSliceApproval(stub, {
      token: secondToken,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    const done = await stub.describeState();
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.stock).toHaveLength(3);
    expect(done.outbox.map((m) => m.kind)).toEqual(["draft_link", "draft_link", "bill_recorded"]);
    expect(done.liveTasks.filter((t) => t.kind === "app.slice.approval")).toHaveLength(0);
  });

  it("survives a crash right after the ledger write: one posting, one bill, one notification", async () => {
    const { id: conversationId, stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const token = extractToken(sent.reply);

    await setSliceHook(stub, {
      op: "executePostConfirmedBill",
      behaviour: "blockAfterWrite",
    });

    const submitted = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
      wait: false,
    });
    expect(submitted.status).toBe("approved");

    // Wait until the ledger write has happened and the adapter is holding the call open.
    const midCrash = await waitForState(stub, (s) => s.store.postings.length === 1);
    expect(midCrash.store.postings).toHaveLength(1);
    expect(midCrash.store.postings[0].kind).toBe("confirmed_bill");
    expect(midCrash.store.bills).toHaveLength(1);
    expect(midCrash.store.stock).toHaveLength(3);
    // The write happened but the intent is not finalized and nobody was told yet.
    expect(midCrash.store.intents).toHaveLength(1);
    expect(midCrash.store.intents[0].status).toBe("pending");
    expect(midCrash.store.cases.some((c) => c.type === "ledger_posted")).toBe(false);
    expect(midCrash.outbox.map((m) => m.kind)).toEqual(["draft_link"]);
    const writtenPostingId = midCrash.store.postings[0].postingId;

    // The Durable Object dies mid-run: its memory is gone, only durable storage survives.
    await evictDurableObject(stub as unknown as EvictTarget);

    // A fresh object for the same conversation resumes the pending approval run.
    const revived = sliceStub(conversationId);
    const finished = await waitForState(revived, (s) => s.outbox.some((m) => m.kind === "bill_recorded"));

    // Exactly one write: the saved posting was reconciled, not written again.
    expect(finished.store.postings).toHaveLength(1);
    expect(finished.store.postings[0].postingId).toBe(writtenPostingId);
    expect(finished.store.bills).toHaveLength(1);
    expect(finished.store.bills[0].revision).toBe(1);
    expect(finished.store.stock).toHaveLength(3);
    expect(finished.store.stock.every((s) => s.classification === "saleable")).toBe(true);
    // One intent, finalized committed by reconciliation; the claim is completed.
    expect(finished.store.intents).toHaveLength(1);
    expect(finished.store.intents[0].status).toBe("committed");
    expect(finished.store.cases.filter((c) => c.type === "ledger_posted")).toHaveLength(1);
    const claim = finished.store.idempotency.find((c) => c.op === "confirm_bill");
    expect(claim?.status).toBe("completed");

    // One notification, with the golden list; nothing was duplicated.
    const recorded = finished.outbox.filter((m) => m.kind === "bill_recorded");
    expect(recorded).toHaveLength(1);
    expect(recorded[0].text).toContain("Recorded bill INV-DEMO-1001");
    expect(recorded[0].text).toContain("Rs 3,370.00");
    expect(finished.outbox).toHaveLength(2);
    expect(finished.liveTasks.filter((t) => t.kind === "app.slice.approval")).toHaveLength(0);
  });

  it("handles two messages arriving at once in one conversation without losing either", async () => {
    const { stub } = await setupSlice();

    const [billReply, listReply] = await Promise.all([
      sendSliceMessage(stub, {
        from: TEST_LINKED_NUMBER,
        text: ORDER_BILL_MESSAGE,
        photoRef: "photo-clean",
      }),
      sendSliceMessage(stub, {
        from: TEST_LINKED_NUMBER,
        text: EXPIRY_QUESTION_MESSAGE,
      }),
    ]);

    // The bill message produced its read list and a signed link.
    expect(billReply.reply).toContain("INV-DEMO-1001");
    const tokens = extractTokens(billReply.reply);
    expect(tokens).toHaveLength(1);
    // The expiry question was answered from the seeded ledger.
    expect(listReply.reply).toContain("batch DEMO-S01");
    expect(listReply.reply).toContain("Rs 1,290.00");
    expect(extractTokens(listReply.reply)).toHaveLength(0);

    const state = await stub.describeState();
    // Both conversations turns are in the transcript, in order, each answered once.
    expect(state.transcript.filter((t) => t.role === "user")).toHaveLength(2);
    expect(state.outbox.map((m) => m.kind)).toEqual(["draft_link", "info"]);
    expect(state.store.proposals).toHaveLength(1);
    expect(state.store.proposals[0].status).toBe("pending_approval");
    // The bill is not posted until the owner confirms; the seed stock is unchanged.
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.stock).toHaveLength(3);
    expect(state.store.stock.find((s) => s.batch === "DEMO-S01")?.quantity).toBe(12);
  });
});
