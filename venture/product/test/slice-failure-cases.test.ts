/**
 * Slice A failure cases (docs/foundation-test-spec.md section 5, ten failure
 * cases) plus the golden path, the expiry question, returns and refusals, all
 * on the slice worker with a recorded (scripted) model. Every shop, number,
 * bill, batch and bill photo is made up.
 */
import { describe, expect, it } from "vitest";
import {
  APPROVAL_TTL_MS,
  BLURRY_FIXED_LINES,
  CLEAN_CONFIRMED_LINES,
  CLEAN_TOTAL_PKR,
  DUP_DIFF_CONFIRMED_LINES,
  EXPIRY_QUESTION_MESSAGE,
  EXPIRED_CONFIRMED_LINES,
  MESSY_CONFIRMED_LINES,
  MMYY_CONFIRMED_LINES,
  ORDER_BILL_MESSAGE,
  OUT_OF_SCOPE_MESSAGE,
  RETURN_E41_MESSAGE,
  RETURN_E42_MESSAGE,
  RETURN_S01_MESSAGE,
  SLICE_AS_OF,
  SLICE_THROUGH_DATE,
  TEST_LINKED_NUMBER,
  TEST_UNLINKED_NUMBER,
  extractToken,
  extractTokens,
} from "./slice-fixtures.ts";
import {
  SLICE_BASE_CLOCK_MS,
  openSliceLink,
  sendSliceMessage,
  setupSlice,
  submitSliceApproval,
  waitForState,
} from "./slice-helpers.ts";

describe("slice A golden path with a recorded model", () => {
  it("reads a clean bill photo, gets owner approval on a signed link and posts the 30-day list", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });

    // The reply is the AI's read list, with checks marked and a signed link.
    expect(sent.reply).toContain("Demo Distributor (made-up)");
    expect(sent.reply).toContain("INV-DEMO-1001");
    expect(sent.reply).toContain("Paracetamol 500mg (made-up)");
    expect(sent.reply).toContain("Cough Syrup 100ml (made-up)");
    expect(sent.reply).toContain("batch DEMO-N11");
    expect(sent.reply).toContain("Rs 85.00");
    const token = extractToken(sent.reply);

    const drafted = await stub.describeState();
    expect(drafted.store.proposals).toHaveLength(1);
    expect(drafted.store.proposals[0].mode).toBe("bill");
    expect(drafted.store.proposals[0].status).toBe("pending_approval");
    expect(drafted.store.bills).toHaveLength(0);
    expect(drafted.store.postings).toHaveLength(0);
    expect(drafted.store.stock).toHaveLength(0);
    expect(drafted.outbox.map((m) => m.kind)).toEqual(["draft_link"]);

    // The signed page opens and shows the AI's read, never treated as confirmed.
    const page = await openSliceLink(stub, token);
    expect(page.status).toBe("open");
    if (page.status !== "open") return;
    expect(page.view.mode).toBe("bill");
    expect(page.view.bill?.lines).toHaveLength(3);
    expect(page.view.bill?.recordedLines).toBeNull();

    // The owner corrects the medicine name (100ml -> 120ml) and approves.
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    const reply = approved.reply ?? "";

    expect(reply).toContain("Recorded bill INV-DEMO-1001");
    expect(reply).toContain("Cough Syrup 120ml (made-up)");
    expect(reply).toMatch(/1 correction/i);
    expect(reply).toContain(`Rs ${formatComma(CLEAN_TOTAL_PKR)}`);
    expect(reply).toContain(SLICE_AS_OF);
    expect(reply).toContain(SLICE_THROUGH_DATE);
    // List order: DEMO-N12 (2026-12-28), DEMO-N11 (2027-01-05), DEMO-N13 (2027-01-18).
    const posN12 = reply.indexOf("batch DEMO-N12");
    const posN11 = reply.indexOf("batch DEMO-N11");
    const posN13 = reply.indexOf("batch DEMO-N13");
    expect(posN12).toBeGreaterThan(-1);
    expect(posN11).toBeGreaterThan(posN12);
    expect(posN13).toBeGreaterThan(posN11);

    const done = await stub.describeState();
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.postings[0].kind).toBe("confirmed_bill");
    expect(done.store.postings[0].result.lines).toHaveLength(3);
    expect(done.store.postings[0].result.lines?.find((l) => l.batch === "DEMO-N12")?.medicine).toBe(
      "Cough Syrup 120ml (made-up)",
    );
    expect(done.store.postings[0].result.stockVersion).toBeTruthy();
    expect(done.store.bills).toHaveLength(1);
    expect(done.store.bills[0].revision).toBe(1);
    expect(done.store.bills[0].recordedOn).toBe(SLICE_AS_OF);
    expect(done.store.stock).toHaveLength(3);
    expect(done.store.stock.every((s) => s.classification === "saleable")).toBe(true);

    // The case file keeps the AI's original read (superseded) and the owner's correction.
    const aiRead = done.store.cases.find((c) => c.type === "ai_read_inferred");
    expect(aiRead).toBeDefined();
    expect(aiRead?.origin).toBe("inferred");
    expect(aiRead?.status).toBe("superseded");
    expect(JSON.stringify(aiRead?.data)).toContain("Cough Syrup 100ml (made-up)");
    const corrected = done.store.cases.find((c) => c.type === "owner_corrected");
    expect(corrected).toBeDefined();
    expect(corrected?.origin).toBe("confirmed");
    expect(corrected?.supersedesId).toBe(aiRead?.recordId);
    expect(JSON.stringify(corrected?.data)).toContain("Cough Syrup 120ml (made-up)");
    expect(done.store.cases.some((c) => c.type === "bill_photo_observed" && c.origin === "observed")).toBe(true);
    expect(done.store.cases.some((c) => c.type === "owner_confirmed" && c.origin === "confirmed")).toBe(true);
    const posted = done.store.cases.find((c) => c.type === "ledger_posted");
    expect(posted).toBeDefined();
    expect(posted?.dsorIntentId).toBe(done.store.postings[0].intentId);
    expect(posted?.dsorDecisionId).toBe(done.store.postings[0].decisionId);

    // The posted list is exactly the bill lines (stock was empty).
    expect(done.store.postings[0].result.kind).toBe("confirmed_bill");
    expect(done.outbox.map((m) => m.kind)).toEqual(["draft_link", "bill_recorded"]);
  });
});

describe("slice A failure cases (ten failures)", () => {
  it("failure 1a: a blurry or cut-off photo marks what could not be read and writes nothing unread", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-blurry",
    });
    expect(sent.reply).toContain("Zinc Tablets (made-up)");
    expect(sent.reply).toContain("check: expiry, quantity");
    expect(sent.reply).toContain("DEMO-B11");
    const token = extractToken(sent.reply);

    // The signed page shows the same uncertain fields and nothing is posted yet.
    const page = await openSliceLink(stub, token);
    expect(page.status).toBe("open");
    if (page.status !== "open") return;
    const line2 = page.view.bill?.lines.find((l) => l.lineNo === 2);
    expect(line2?.uncertain).toBe(true);
    expect(line2?.uncertainFields).toEqual(["expiry", "quantity"]);
    const before = await stub.describeState();
    expect(before.store.postings).toHaveLength(0);
    expect(before.store.stock).toHaveLength(0);

    // Approving with an unread field left blank is refused; the link stays usable.
    const incomplete = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: [
        BLURRY_FIXED_LINES[0],
        { ...BLURRY_FIXED_LINES[1], expiry: "" },
      ],
    });
    expect(incomplete.status).toBe("error");
    if (incomplete.status === "error") {
      expect(incomplete.error.code).toBe("VALIDATION_ERROR");
    }
    const stillOpen = await openSliceLink(stub, token);
    expect(stillOpen.status).toBe("open");

    // After the owner fixes the unread fields, only the owner's values are written.
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: BLURRY_FIXED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    expect(approved.reply).toContain("batch DEMO-B12");
    expect(approved.reply).toContain("Rs 905.00");

    const done = await stub.describeState();
    expect(done.store.stock).toHaveLength(2);
    const b12 = done.store.stock.find((s) => s.batch === "DEMO-B12");
    expect(b12?.expiry).toBe("2027-01-20");
    expect(b12?.quantity).toBe(8);
    expect(done.store.stock.every((s) => s.classification === "saleable")).toBe(true);
  });

  it("failure 1b: a photo with no readable line saves no draft and records nothing", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-unreadable",
    });
    expect(sent.reply).toMatch(/could not read any line/i);
    expect(sent.reply).toMatch(/nothing was recorded/i);
    expect(extractTokens(sent.reply)).toHaveLength(0);

    const state = await stub.describeState();
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.evidence).toHaveLength(0);
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.bills).toHaveLength(0);
    expect(state.store.stock).toHaveLength(0);
  });

  it("failure 2: messy handwriting asks the owner for the doubtful quantity and writes nothing until confirmed", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-messy",
    });
    expect(sent.reply).toContain("Amoxicillin 250mg (made-up)");
    expect(sent.reply).toContain("check: quantity");
    expect(sent.reply).toContain("Ibuprofen 400mg (made-up)");
    const token = extractToken(sent.reply);

    const before = await stub.describeState();
    expect(before.store.proposals[0].status).toBe("pending_approval");
    expect(before.store.bills).toHaveLength(0);
    expect(before.store.postings).toHaveLength(0);
    expect(before.store.stock).toHaveLength(0);

    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: MESSY_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    // 6 * 310.00 + 9 * 95.00 = 1860.00 + 855.00 = 2715.00
    expect(approved.reply).toContain("Rs 2,715.00");
    expect(approved.reply).toContain("batch DEMO-M21 — expires 2027-01-15 — qty 6");
  });

  it("failure 3: an expiry written as MM/YY becomes the end of that month and is marked for checking", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-mmyy",
    });
    expect(sent.reply).toContain("end of Feb 2027");
    expect(sent.reply).toContain("check: expiry");
    const token = extractToken(sent.reply);

    const page = await openSliceLink(stub, token);
    expect(page.status).toBe("open");
    if (page.status !== "open") return;
    const line = page.view.bill?.lines[0];
    expect(line?.expiryRaw).toBe("02/27");
    expect(line?.expiry).toBe("2027-02-28");
    expect(line?.expiryDisplay).toBe("end of Feb 2027");
    expect(line?.uncertain).toBe(true);
    expect(line?.uncertainFields).toContain("expiry");
    expect((line?.notes ?? []).join(" ")).toMatch(/KSoR/);

    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: MMYY_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    expect(approved.reply).toContain("Recorded bill INV-DEMO-1301");
    // 2027-02-28 is past the 30-day window (through 2027-01-23), so the list is empty.
    expect(approved.reply).toContain("No batches expire in the next 30 days");
    expect(approved.reply).toContain("Rs 0.00");
    expect(approved.reply).not.toContain("DEMO-Y31");

    const done = await stub.describeState();
    expect(done.store.stock).toHaveLength(1);
    expect(done.store.stock[0].batch).toBe("DEMO-Y31");
    expect(done.store.stock[0].expiry).toBe("2027-02-28");
    expect(done.store.stock[0].quantity).toBe(7);
  });

  it("failure 4a: the same bill twice is refused as already recorded; a different read offers a correction link", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const first = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    const token1 = extractToken(first.reply);
    const recorded = await submitSliceApproval(stub, {
      token: token1,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(recorded.status).toBe("approved");

    // The same bill photo again with the same values: refused, nothing changes, no link.
    const again = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-dup",
    });
    expect(again.reply).toMatch(/already recorded/i);
    expect(again.reply).toContain("2026-12-24");
    expect(again.reply).toMatch(/nothing was changed/i);
    expect(extractTokens(again.reply)).toHaveLength(0);

    const afterDup = await stub.describeState();
    expect(afterDup.store.bills).toHaveLength(1);
    expect(afterDup.store.postings).toHaveLength(1);
    expect(afterDup.store.proposals).toHaveLength(1);
    expect(afterDup.store.stock).toHaveLength(3);

    // Same bill, different quantity: still refused as a duplicate, and a correction link is offered.
    const diff = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-dup-diff",
    });
    expect(diff.reply).toMatch(/already recorded/i);
    const token2 = extractToken(diff.reply);
    expect(token2).not.toBe(token1);

    const diffState = await stub.describeState();
    expect(diffState.store.proposals).toHaveLength(2);
    const correction = diffState.store.proposals.find((p) => p.mode === "bill_correction");
    expect(correction?.status).toBe("pending_approval");

    const page = await openSliceLink(stub, token2);
    expect(page.status).toBe("open");
    if (page.status !== "open") return;
    expect(page.view.mode).toBe("bill_correction");
    expect(page.view.bill?.recordedLines).toHaveLength(3);
    expect(page.view.bill?.recordedOn).toBe("2026-12-24");

    const corrected = await submitSliceApproval(stub, {
      token: token2,
      decision: "approve",
      lines: DUP_DIFF_CONFIRMED_LINES,
    });
    expect(corrected.status).toBe("approved");
    if (corrected.status !== "approved") return;
    expect(corrected.reply).toContain("Corrected bill INV-DEMO-1001");
    expect(corrected.reply).toMatch(/revision 2/i);
    expect(corrected.reply).toContain("batch DEMO-N13 — expires 2027-01-18 — qty 12");
    // 880.00 + 2040.00 + 540.00 = 3460.00
    expect(corrected.reply).toContain("Rs 3,460.00");

    const done = await stub.describeState();
    expect(done.store.bills).toHaveLength(1);
    expect(done.store.bills[0].revision).toBe(2);
    expect(done.store.postings).toHaveLength(2);
    expect(done.store.stock.find((s) => s.batch === "DEMO-N13")?.quantity).toBe(12);
  });

  it("failure 4b: a bill whose invoice number and date cannot be read saves no draft and asks the owner", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-no-invoice",
    });
    expect(sent.reply).toMatch(/invoice number/i);
    expect(sent.reply).toMatch(/bill date/i);
    expect(sent.reply).toMatch(/nothing was recorded/i);
    expect(extractTokens(sent.reply)).toHaveLength(0);

    const state = await stub.describeState();
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.bills).toHaveLength(0);
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.stock).toHaveLength(0);
  });

  it("failure 5: a wrong medicine name is corrected by the owner; the AI's original read stays in the case file", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    expect(sent.reply).toContain("Cough Syrup 100ml (made-up)");
    const token = extractToken(sent.reply);
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: CLEAN_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");

    const state = await stub.describeState();
    const proposal = state.store.proposals[0];
    expect(proposal.approvalVersion).toBe(1);
    // The ledger has what the owner confirmed; the AI's read is kept but not trusted.
    expect(state.store.bills[0].lines.find((l) => l.batch === "DEMO-N12")?.medicine).toBe(
      "Cough Syrup 120ml (made-up)",
    );
    expect(state.store.stock.find((s) => s.batch === "DEMO-N12")?.medicine).toBe(
      "Cough Syrup 120ml (made-up)",
    );
    const aiRead = state.store.evidence.find((e) => e.kind === "ai_original_read");
    expect(JSON.stringify(aiRead?.summary)).toContain("Cough Syrup 100ml (made-up)");
    expect(aiRead?.companyId).toBe("test-company");
  });

  it("failure 6: uncertain lines are marked for checking and nothing is recorded without the owner's approval", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-blurry",
    });
    expect(sent.reply).toMatch(/check/i);
    expect(sent.reply).toMatch(/before confirming/i);
    const token = extractToken(sent.reply);

    // While the link waits, nothing is posted, regardless of the AI's read.
    const waiting = await stub.describeState();
    expect(waiting.store.postings).toHaveLength(0);
    expect(waiting.store.bills).toHaveLength(0);
    expect(waiting.store.stock).toHaveLength(0);

    // The link covers only this one proposal and is single use.
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: BLURRY_FIXED_LINES,
    });
    expect(approved.status).toBe("approved");
    const reused = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: BLURRY_FIXED_LINES,
    });
    expect(reused.status).toBe("error");
    if (reused.status === "error") {
      expect(reused.error.code).toBe("APPROVAL_ALREADY_USED");
    }
    const done = await stub.describeState();
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.proposals).toHaveLength(1);
  });

  it("failure 7: a batch already expired on arrival is marked expired, not for sale and left out of the 30-day list", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-expired",
    });
    const token = extractToken(sent.reply);
    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      lines: EXPIRED_CONFIRMED_LINES,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    const reply = approved.reply ?? "";

    expect(reply).toMatch(/expired, not for sale/i);
    const expiredSection = reply.indexOf("Expired, not for sale");
    const listStart = reply.indexOf("Batches expiring in the next 30 days");
    expect(expiredSection).toBeGreaterThan(-1);
    expect(listStart).toBeGreaterThan(expiredSection);
    // The expired batch is named in the separate section and never in the 30-day list.
    const beforeList = reply.slice(0, listStart);
    const listPart = reply.slice(listStart);
    expect(beforeList).toContain("batch DEMO-E41");
    expect(listPart).not.toContain("DEMO-E41");
    expect(listPart).toContain("batch DEMO-E42");
    // Only DEMO-E42 (10 * 85.00 = 850.00) is saleable and in the list.
    expect(listPart).toContain("Rs 850.00");
    expect(reply).toContain("Rs 300.00");

    const state = await stub.describeState();
    const e41 = state.store.stock.find((s) => s.batch === "DEMO-E41");
    const e42 = state.store.stock.find((s) => s.batch === "DEMO-E42");
    expect(e41?.classification).toBe("expired_not_for_sale");
    expect(e42?.classification).toBe("saleable");
    expect(state.store.cases.some((c) => c.type === "expired_arrival")).toBe(true);
    // Rule 1 was cited on the door's decision.
    const allow = state.store.decisions.find((d) => d.op === "confirm_bill" && d.outcome === "ALLOW");
    expect(allow?.ruleCitations.some((c) => c.control === "expired-medicines-not-for-sale")).toBe(true);
  });

  it("failure 8a: a return is proposed on a link, nothing changes until confirmed, then the batch leaves the 30-day list", async () => {
    const { stub } = await setupSlice();

    const asked = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: RETURN_S01_MESSAGE,
    });
    expect(asked.reply).toMatch(/waiting for your confirmation/i);
    expect(asked.reply).toContain("batch DEMO-S01");
    const token = extractToken(asked.reply);

    const waiting = await stub.describeState();
    expect(waiting.store.stock.find((s) => s.batch === "DEMO-S01")?.quantity).toBe(12);
    expect(waiting.store.postings).toHaveLength(0);
    expect(waiting.store.proposals).toHaveLength(1);
    expect(waiting.store.proposals[0].mode).toBe("return");
    expect(waiting.store.proposals[0].status).toBe("pending_approval");

    const approved = await submitSliceApproval(stub, {
      token,
      decision: "approve",
      returnQuantity: 4,
    });
    expect(approved.status).toBe("approved");
    if (approved.status !== "approved") return;
    expect(approved.reply).toMatch(/return confirmed/i);
    expect(approved.reply).toContain("batch DEMO-S01");
    // 8 * 85.00 = 680.00 and 6 * 45.00 = 270.00 -> 950.00
    expect(approved.reply).toContain("Rs 950.00");

    const done = await stub.describeState();
    expect(done.store.postings).toHaveLength(1);
    expect(done.store.postings[0].kind).toBe("return");
    expect(done.store.stock.find((s) => s.batch === "DEMO-S01")?.quantity).toBe(8);

    const question = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: EXPIRY_QUESTION_MESSAGE,
    });
    expect(question.reply).toContain("batch DEMO-S01 — expires 2027-01-05 — qty 8");
    expect(question.reply).toContain("Rs 950.00");
  });

  it("failure 8b: returning an expired batch or more than the shop holds is refused and recorded in the case file", async () => {
    const { stub } = await setupSlice({
      stock: [
        { medicine: "Zinc Tablets (made-up)", batch: "DEMO-E41", expiry: "2026-12-20", quantity: 5, unitPricePkr: "60.00", classification: "expired_not_for_sale" },
        { medicine: "Paracetamol 500mg (made-up)", batch: "DEMO-S01", expiry: "2027-01-05", quantity: 12, unitPricePkr: "85.00", classification: "saleable" },
        { medicine: "ORS Sachet (made-up)", batch: "DEMO-S02", expiry: "2027-01-18", quantity: 6, unitPricePkr: "45.00", classification: "saleable" },
      ],
    });

    const expired = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: RETURN_E41_MESSAGE,
    });
    expect(expired.reply).toMatch(/not in saleable stock/i);
    expect(expired.reply).toMatch(/nothing was recorded/i);
    expect(extractTokens(expired.reply)).toHaveLength(0);

    const tooMany = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: "Return 99 of batch DEMO-S02 to the distributor.",
    });
    expect(tooMany.reply).toMatch(/only 6 in saleable stock/i);
    expect(tooMany.reply).toMatch(/nothing was recorded/i);

    const unknown = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: "Return 2 of batch DEMO-Z99 to the distributor.",
    });
    expect(unknown.reply).toMatch(/not found|no batch/i);
    expect(unknown.reply).toMatch(/nothing was recorded/i);

    const state = await stub.describeState();
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.stock.find((s) => s.batch === "DEMO-E41")?.quantity).toBe(5);
    expect(state.store.cases.filter((c) => c.type === "return_refused")).toHaveLength(3);
  });

  it("failure 9: a photo that is not a bill is refused, no draft or evidence is kept", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-not-bill",
    });
    expect(sent.reply).toMatch(/does not look like a distributor bill/i);
    expect(sent.reply).toMatch(/nothing was recorded/i);
    expect(extractTokens(sent.reply)).toHaveLength(0);

    const state = await stub.describeState();
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.evidence).toHaveLength(0);
    expect(state.store.cases).toHaveLength(0);
    expect(state.store.bills).toHaveLength(0);
    expect(state.store.postings).toHaveLength(0);
    // The model looked at the photo but never asked to save a draft.
    expect(state.transcript.some((t) => t.toolName === "read_bill_photo")).toBe(true);
    expect(state.transcript.some((t) => t.toolName === "save_bill_draft")).toBe(false);
  });

  it("failure 10: a message from a number that is not linked is refused without a model turn or shop details", async () => {
    const { stub } = await setupSlice();

    const sent = await sendSliceMessage(stub, {
      from: TEST_UNLINKED_NUMBER,
      text: ORDER_BILL_MESSAGE,
      photoRef: "photo-clean",
    });
    expect(sent.refused).toBe(true);
    expect(sent.reply).toMatch(/not linked/i);
    expect(sent.reply).toMatch(/nothing was recorded/i);
    // No shop, stock or bill details leak in the reply.
    expect(sent.reply).not.toContain("DEMO-S01");
    expect(sent.reply).not.toContain("INV-DEMO-1001");

    const state = await stub.describeState();
    expect(state.transcript).toHaveLength(0);
    expect(state.refusals).toHaveLength(1);
    expect(state.refusals[0].reason).toBe("unlinked_number");
    // The refusal log never keeps the raw number.
    expect(JSON.stringify(state.refusals)).not.toContain(TEST_UNLINKED_NUMBER);
    expect(state.store.decisions).toHaveLength(0);
    expect(state.store.audit).toHaveLength(0);
    expect(state.store.evidence).toHaveLength(0);
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.stock).toHaveLength(3);
  });
});

describe("slice A expiry question and refusals", () => {
  it("answers which batches expire in the next 30 days from the ledger, with the exact total", async () => {
    const { stub } = await setupSlice();

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: EXPIRY_QUESTION_MESSAGE,
    });
    expect(sent.reply).toContain("Batches expiring in the next 30 days");
    expect(sent.reply).toContain(SLICE_AS_OF);
    expect(sent.reply).toContain(SLICE_THROUGH_DATE);
    expect(sent.reply).toContain("batch DEMO-S01");
    expect(sent.reply).toContain("batch DEMO-S02");
    expect(sent.reply).not.toContain("DEMO-S03");
    // 12 * 85.00 + 6 * 45.00 = 1020.00 + 270.00 = 1290.00
    expect(sent.reply).toContain("Rs 1,290.00");
    expect(sent.reply.indexOf("DEMO-S01")).toBeLessThan(sent.reply.indexOf("DEMO-S02"));

    const state = await stub.describeState();
    expect(state.store.decisions.some((d) => d.op === "list_expiring_stock" && d.outcome === "ALLOW")).toBe(true);
    expect(state.store.evidence.some((e) => e.kind === "stock_list")).toBe(true);
    expect(state.store.postings).toHaveLength(0);
  });

  it("says plainly when no batch expires in the window", async () => {
    const { stub } = await setupSlice({ stock: [] });

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: EXPIRY_QUESTION_MESSAGE,
    });
    expect(sent.reply).toMatch(/no batches expire in the next 30 days/i);
    expect(sent.reply).toContain("Rs 0.00");
  });

  it("refuses out-of-scope work (sales, profit) and records nothing", async () => {
    const { stub } = await setupSlice();

    const sent = await sendSliceMessage(stub, {
      from: TEST_LINKED_NUMBER,
      text: OUT_OF_SCOPE_MESSAGE,
    });
    expect(sent.reply).toMatch(/nothing was recorded/i);
    expect(sent.reply).toMatch(/cannot record (a )?sale/i);

    const state = await stub.describeState();
    expect(state.store.postings).toHaveLength(0);
    expect(state.store.intents).toHaveLength(0);
    expect(state.store.proposals).toHaveLength(0);
    expect(state.store.stock).toHaveLength(3);
    expect(state.store.cases).toHaveLength(0);
  });
});

function formatComma(amount: string): string {
  const [whole, fraction = "00"] = amount.split(".");
  return `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${fraction}`;
}
