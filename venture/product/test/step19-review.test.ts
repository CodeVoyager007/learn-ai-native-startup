/** Step 19: return candidates through the door, fresh links, stale drafts and authority. Made-up data. */
import { describe, expect, it } from "vitest";
import { prepareShopDrafts } from "../src/expiry-run/prepare.ts";
import { decideReturnDraft, surfaceReturnDrafts } from "../src/expiry-run/owner-review.ts";
import { matterIdOf } from "../src/expiry-run/case-file.ts";
import { expiryRunId } from "../src/expiry-run/starter.ts";
import { DISTRIBUTOR, makeWorld, sellOne, SHOP, OWNER, type World } from "./step19-fixtures.ts";

const A = "test-company";
const RUN = expiryRunId(A, "2027-01");
const MATTER = matterIdOf(RUN, SHOP);
const prepare = (world: World) =>
  prepareShopDrafts(world.runtime, { runId: RUN, companyId: world.companyId, period: "2027-01", shopId: SHOP, ownerSubject: OWNER, asOf: "2027-01-01" });
const known = async (world: World) => (await surfaceReturnDrafts(world.runtime, world.tenant)).find((d) => d.distributor === DISTRIBUTOR)!;

describe("step 19 return drafts", () => {
  it("drafts expired and 30-day batches per distributor, with the decision recorded first", async () => {
    const world = await makeWorld(A);
    expect(await prepare(world)).toEqual({ drafts: 2 });
    expect(await prepare(world)).toEqual({ drafts: 2 });
    const drafts = await world.store.listDrafts(A, { runId: RUN });
    expect(drafts.map((d) => [d.distributor, d.lines.map((l) => [l.batch, l.condition])])).toEqual([
      [DISTRIBUTOR, [["DEMO-S02", "expiring"]]],
      [null, [["DEMO-OLD", "expired"], ["DEMO-EDGE", "expiring"]]],
    ]);
    const records = await world.store.listRecords(A, MATTER);
    expect(records.map((r) => r.type)).toEqual([
      "run_started", "stock_checked", "prepare_decided", "draft_prepared", "draft_prepared", "waiting_on_owner",
    ]);
    expect(records[2]).toMatchObject({ kind: "decision", evidenceId: records[1].evidenceId });
    expect(records[2].ksorVersions[0].document).toContain("01-expired-medicines");
    expect(records[3].data).toMatchObject({ status: "draft", credit: "unknown" });
  });

  it("gives each chat a fresh 24-hour link and revokes the old one", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const first = await known(world);
    const second = await known(world);
    expect(second.expiresAt).toBe(world.clock.now + 86_400_000);
    expect(await decideReturnDraft(world.runtime, first.token, "approve", world.tenant)).toEqual({ status: "link_not_valid" });
    expect(await decideReturnDraft(world.runtime, second.token, "approve", world.tenant)).toMatchObject({ status: "approved" });
    expect(await decideReturnDraft(world.runtime, second.token, "approve", world.tenant)).toEqual({ status: "already_decided" });
    const events = await world.store.listUnpublished(A, 10);
    expect(events.filter((e) => e.type === "draft.decided")).toHaveLength(1);
    expect((await world.store.listRecords(A, MATTER)).at(-1)).toMatchObject({ type: "owner_approved", origin: "confirmed" });
  });

  it("refuses the link for anyone but the signed-in person it names", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const { token } = await known(world);
    for (const person of [{ companyId: A, subject: "demo-viewer" }, { companyId: "other-company", subject: OWNER }]) {
      expect(await decideReturnDraft(world.runtime, token, "approve", person)).toEqual({ status: "link_not_valid" });
    }
  });

  it("refuses an expired link", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const { token } = await known(world);
    world.clock.now += 86_400_000;
    expect(await decideReturnDraft(world.runtime, token, "approve", world.tenant)).toEqual({ status: "link_not_valid" });
  });

  it("rebuilds a draft when stock changed instead of approving the old one", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const { token } = await known(world);
    await sellOne(world, "sale-1");
    expect(await decideReturnDraft(world.runtime, token, "approve", world.tenant)).toEqual({ status: "stale_rebuilt" });
    const [draft] = await world.store.listDrafts(A, { runId: RUN });
    expect(draft).toMatchObject({ status: "pending", version: 2, tokenHash: null });
    expect(draft.lines[0].quantity).toBe(5);
    const versions = (await world.store.listRecords(A, MATTER)).filter((r) => r.data.draftId === draft.draftId);
    expect(versions.map((r) => r.superseded)).toEqual([true, false]);
    expect(await decideReturnDraft(world.runtime, (await known(world)).token, "approve", world.tenant)).toMatchObject({ status: "approved" });
  });

  it("closes a rebuilt draft that has nothing left", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const { token } = await known(world);
    for (let i = 0; i < 6; i += 1) await sellOne(world, `sale-${i}`);
    expect(await decideReturnDraft(world.runtime, token, "approve", world.tenant)).toEqual({ status: "nothing_left" });
    expect((await world.store.listUnpublished(A, 10)).some((e) => e.type === "draft.decided")).toBe(true);
  });

  it("checks authority again when the link is used, and gives a viewer no links", async () => {
    const world = await makeWorld(A);
    await prepare(world);
    const viewer = { ...world.tenant, subject: "demo-viewer", role: "viewer" as const };
    expect(await surfaceReturnDrafts(world.runtime, viewer)).toEqual([]);
    const { token } = await known(world);
    world.adapter.updateMembership(A, OWNER, { status: "revoked" });
    for (const decision of ["approve", "reject"] as const) {
      expect(await decideReturnDraft(world.runtime, token, decision, world.tenant)).toEqual({ status: "forbidden" });
    }
    expect((await world.store.listDrafts(A, {})).every((d) => d.status === "pending")).toBe(true);
  });
});
