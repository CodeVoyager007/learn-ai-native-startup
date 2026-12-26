/** Step 23: nothing that can't be undone happens before the person says yes. Everyone and everything here is made up. */
import { afterEach, describe, expect, it } from "vitest";
import { overrideExpiryRuntime } from "../../src/expiry-run/runtime.ts";
import { callTool, signInMcp, textOf } from "../mcp/client.ts";
import { overrideCustomer } from "../tenant/world.ts";
import { ask, longWorld, reply, type LongWorld } from "./world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
});

const RETURN = { batch: "ALPHA-1", quantity: 2 };
const proposals = async (w: LongWorld) => (await w.port.snapshot(w.a)).proposals.length;
const questionOf = (answer: { result?: any }): string => answer.result.inputRequests.confirm.params.message;

describe("step 23 confirmation with a form", () => {
  it("asks the founder's question for a return, does nothing until yes, then does it once", async () => {
    const w = await longWorld();
    const asked = await ask(w, w.owner, "propose_return", RETURN);
    expect(asked.result.resultType).toBe("input_required");
    expect(asked.result.inputRequests.confirm).toMatchObject({ method: "elicitation/create", params: { mode: "form" } });
    expect(questionOf(asked)).toMatch(/^Send a return request for 2 of Medicine ALPHA-1 \(made-up\), batch ALPHA-1, to its distributor for Alpha Medical Store \(made-up\)\?/);
    // The product sends nothing to a distributor, so the question must say so.
    expect(questionOf(asked)).toMatch(/draft.*Nothing goes to the distributor/);
    expect(await proposals(w)).toBe(0);

    const done = await reply(w, w.owner, "propose_return", RETURN, asked.result.requestState);
    expect(done.result.structuredContent).toMatchObject({ status: "waiting_for_approval", batch: "ALPHA-1", quantity: 2 });
    expect(await proposals(w)).toBe(1);
    // A repeated yes gives back the same draft.
    expect((await reply(w, w.owner, "propose_return", RETURN, asked.result.requestState)).result.structuredContent.status).toBe("already_waiting");
    expect(await proposals(w)).toBe(1);
  });

  it("names the distributor to someone who may see bills, and not to a viewer", async () => {
    const w = await longWorld();
    await w.fake.executePostConfirmedBill(
      { companyId: w.a, shopId: "main", subject: w.ownerA.userId, role: "owner", auth: { method: "session", detail: "test" } },
      { intentId: "i-1", decisionId: "d-1", billKey: "b-1", asOf: "2026-12-26", evidenceId: null, bill: {
        distributor: "Demo Distributor (made-up)", invoiceNumber: "INV-1", billDate: "2026-12-26",
        lines: [{ lineNo: 1, medicine: "ORS Sachet (made-up)", batch: "ORS-1", expiry: "2027-01-20", quantity: 6, unitPricePkr: "45.00" }],
      } },
    );
    const viewer = (await signInMcp(w, await w.join(w.ownerA, "viewer-a", "viewer"))).token;
    const args = { batch: "ORS-1", quantity: 1 };
    expect(questionOf(await ask(w, w.owner, "propose_return", args))).toContain("to Demo Distributor (made-up) for");
    const seen = await ask(w, viewer, "propose_return", args);
    expect(questionOf(seen)).toContain("to its distributor for");
    expect(seen.text).not.toContain("Demo Distributor");
  });

  it("asks the founder's question before a run", async () => {
    const w = await longWorld();
    const asked = await ask(w, w.owner, "start_expiry_run", {});
    expect(questionOf(asked)).toMatch(/^Start this month's expiry run for Alpha Medical Store \(made-up\)\? It uses part of the Rs 500 monthly safety limit\./);
    expect(await w.store.findStart(w.runId)).toBeNull();
  });

  it("does nothing when the person declines, cancels, or the answer is missing", async () => {
    const w = await longWorld();
    const { requestState } = (await ask(w, w.owner, "propose_return", RETURN)).result;
    for (const action of ["decline", "cancel"]) {
      const answer = await reply(w, w.owner, "propose_return", RETURN, requestState, action);
      expect(textOf(answer)).toMatch(/Nothing was done/);
    }
    // A yes with no sealed state, or the state with no yes, only asks again.
    const { modern } = await import("./world.ts");
    const params = { name: "propose_return", arguments: RETURN };
    const caps = { elicitation: { form: {} } };
    const bare = await modern(w, w.owner, "tools/call", { ...params, inputResponses: { confirm: { action: "accept", content: {} } } }, caps);
    const silent = await modern(w, w.owner, "tools/call", { ...params, requestState }, caps);
    expect([bare.result.resultType, silent.result.resultType]).toEqual(["input_required", "input_required"]);
    expect(await proposals(w)).toBe(0);
  });

  it("refuses a sealed state from another person, another shop, other arguments, another tool, a changed one, or after expiry", async () => {
    const w = await longWorld();
    const colleague = (await signInMcp(w, await w.join(w.ownerA, "reviewer-a", "reviewer"))).token;
    w.stock(w.b, "ALPHA-1");
    const { requestState } = (await ask(w, w.owner, "propose_return", RETURN)).result;
    const tries = {
      person: () => reply(w, colleague, "propose_return", RETURN, requestState),
      shop: () => reply(w, w.other, "propose_return", RETURN, requestState),
      arguments: () => reply(w, w.owner, "propose_return", { ...RETURN, quantity: 5 }, requestState),
      tool: () => reply(w, w.owner, "start_expiry_run", {}, requestState),
      changed: () => reply(w, w.owner, "propose_return", RETURN, `${requestState.slice(0, -2)}AA`),
    };
    for (const [what, run] of Object.entries(tries)) {
      const tried = await run();
      expect([what, tried.error !== undefined || tried.result?.isError === true]).toEqual([what, true]);
    }
    const real = Date.now;
    Date.now = () => real() + 11 * 60_000;
    try {
      const late = await reply(w, w.owner, "propose_return", RETURN, requestState);
      expect(late.error).toBeDefined();
    } finally {
      Date.now = real;
    }
    expect(await proposals(w)).toBe(0);
    expect((await w.port.snapshot(w.b)).proposals).toEqual([]);
    expect(await w.store.findStart(w.runId)).toBeNull();
  });

  it("uses the person's role at the moment they say yes", async () => {
    const w = await longWorld();
    const second = await w.join(w.ownerA, "owner-two", "owner");
    const token = (await signInMcp(w, second)).token;
    const { requestState } = (await ask(w, token, "start_expiry_run", {})).result;
    await w.call("/api/v1/members/role", { cookie: w.ownerA.cookie, body: { userId: second.userId, role: "viewer" } });
    const late = await reply(w, token, "start_expiry_run", {}, requestState);
    expect(late.result.isError).toBe(true);
    expect(await w.store.findStart(w.runId)).toBeNull();
  });
});

describe("step 23 confirmation in two calls", () => {
  it("returns a code first, and acts only when the same request comes back with it", async () => {
    const w = await longWorld();
    const first = await callTool(w, w.owner, "propose_return", RETURN);
    const { needsConfirmation } = first.result.structuredContent;
    expect(needsConfirmation.question).toMatch(/^Send a return request for 2 of Medicine ALPHA-1/);
    expect(first.result.content[0].text).toMatch(/Nothing has been done yet/);
    // Names from the shop's records stay inside the data part.
    expect(first.result.content[0].text).not.toContain("ALPHA-1");
    expect(await proposals(w)).toBe(0);
    const { confirmationCode } = needsConfirmation;
    const done = await callTool(w, w.owner, "propose_return", { ...RETURN, confirmationCode });
    expect(done.result.structuredContent.status).toBe("waiting_for_approval");
    expect(await proposals(w)).toBe(1);
  });

  it("refuses the code from another person or shop, for other arguments, made up, or after expiry", async () => {
    const w = await longWorld();
    const colleague = (await signInMcp(w, await w.join(w.ownerA, "reviewer-a", "reviewer"))).token;
    w.stock(w.b, "ALPHA-1");
    const { confirmationCode } = (await callTool(w, w.owner, "propose_return", RETURN)).result.structuredContent.needsConfirmation;
    const real = Date.now;
    const tries: Array<[string, string, object, number]> = [
      ["person", colleague, { ...RETURN, confirmationCode }, 0],
      ["shop", w.other, { ...RETURN, confirmationCode }, 0],
      ["arguments", w.owner, { ...RETURN, quantity: 5, confirmationCode }, 0],
      ["made up", w.owner, { ...RETURN, confirmationCode: "yes" }, 0],
      ["expired", w.owner, { ...RETURN, confirmationCode }, 11 * 60_000],
    ];
    for (const [what, token, args, wait] of tries) {
      Date.now = () => real() + wait;
      try {
        const tried = await callTool(w, token, "propose_return", args);
        expect([what, tried.result.isError]).toEqual([what, true]);
      } finally {
        Date.now = real;
      }
    }
    expect(await proposals(w)).toBe(0);
    expect((await w.port.snapshot(w.b)).proposals).toEqual([]);
  });

  it("does not let a code skip the form in an app that can show one", async () => {
    const w = await longWorld();
    const { confirmationCode } = (await callTool(w, w.owner, "propose_return", RETURN)).result.structuredContent.needsConfirmation;
    expect((await ask(w, w.owner, "propose_return", { ...RETURN, confirmationCode })).result.resultType).toBe("input_required");
    // An app that can only open links gets the two calls.
    expect((await ask(w, w.owner, "propose_return", RETURN, { elicitation: { url: {} } })).result.structuredContent.needsConfirmation).toBeDefined();
    expect(await proposals(w)).toBe(0);
  });
});
