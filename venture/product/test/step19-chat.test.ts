/** Step 19: waiting return drafts appear in the owner's next chat, and never break it. Made-up data. */
import { afterEach, describe, expect, it } from "vitest";
import { prepareShopDrafts } from "../src/expiry-run/prepare.ts";
import { overrideExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { expiryRunId } from "../src/expiry-run/starter.ts";
import { TEST_COMPANY_ID, TEST_LINKED_NUMBER } from "./slice-fixtures.ts";
import { sendSliceMessage, setupSlice } from "./slice-helpers.ts";
import { makeWorld, OWNER, SHOP } from "./step19-fixtures.ts";

const message = { from: TEST_LINKED_NUMBER, text: "Which medicines expire soon?" };
afterEach(() => overrideExpiryRuntime(null));

describe("step 19 drafts in the chat", () => {
  it("shows each draft with a fresh link, marked draft with credit unknown", async () => {
    const world = await makeWorld(TEST_COMPANY_ID);
    const runId = expiryRunId(TEST_COMPANY_ID, "2027-01");
    await prepareShopDrafts(world.runtime, { runId, companyId: TEST_COMPANY_ID, period: "2027-01", shopId: SHOP, ownerSubject: OWNER, asOf: "2027-01-01" });
    overrideExpiryRuntime(async () => world.runtime);
    const { stub } = await setupSlice();
    await sendSliceMessage(stub, message);
    const shown = (await stub.describeState()).outbox.filter((m) => m.kind === "return_drafts");
    expect(shown).toHaveLength(1);
    expect(shown[0].text.match(/DRAFT return for/g)).toHaveLength(2);
    expect(shown[0].text).toContain("credit amount unknown");
    expect(shown[0].text).toContain("token=");
  });

  it("still answers when the drafts cannot be read", async () => {
    overrideExpiryRuntime(async () => { throw new Error("simulated outage"); });
    const { stub } = await setupSlice();
    const { reply } = await sendSliceMessage(stub, message);
    expect(reply).not.toBe("");
    expect((await stub.describeState()).outbox.some((m) => m.kind === "return_drafts")).toBe(false);
  });
});
