/** Step 33: the owner's access log and monthly check. Everyone here is made up. */
import { createExecutionContext, createScheduledController } from "cloudflare:test";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker from "../../src/index.ts";
import { CLEAN_UP_CRON } from "../../src/expiry-run/schedule.ts";
import { overrideCustomer } from "../../src/customer/runtime.ts";
import { testEnv, twoCompanies } from "./world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});

const signIn = (actor: string | null, detail: string | null = null) => ({ at: 1, actor, action: "signed_in", subject: null, detail });

describe("access log", () => {
  it("shows an owner their own shop only, with names and never an ID", async () => {
    const w = await twoCompanies();
    w.accessEntries.set(w.a, { access: [signIn(w.ownerA.userId), { ...signIn(null), action: "changed_directly", subject: "gone-id" }], records: [{ at: 2, actor: w.ownerA.userId, op: "confirm_bill", outcome: "ALLOW" }] });
    w.accessEntries.set(w.b, { access: [signIn(w.ownerB.userId, "BRAVO-SECRET")], records: [] });
    const seen = await w.call("/api/v1/access-log", { cookie: w.ownerA.cookie });
    expect(seen.json).toEqual({
      access: [
        { at: 1, action: "signed_in", detail: null, who: "owner-a", whom: null },
        { at: 1, action: "changed_directly", detail: null, who: null, whom: "someone no longer in the shop" },
      ],
      records: [{ at: 2, who: "owner-a", op: "confirm_bill", outcome: "ALLOW" }],
    });
    for (const secret of ["BRAVO-SECRET", w.ownerB.userId, w.ownerA.userId, "gone-id"]) expect(seen.text).not.toContain(secret);
  });

  it("refuses everyone but the owner, on every address", async () => {
    const w = await twoCompanies();
    for (const role of ["reviewer", "viewer"] as const) {
      const person = await w.join(w.ownerA, `made-up-${role}`, role);
      expect((await w.call("/api/v1/access-log", { cookie: person.cookie })).status).toBe(403);
      expect((await w.call("/api/v1/access-review", { cookie: person.cookie })).status).toBe(403);
      expect((await w.call("/api/v1/access-review/confirm", { cookie: person.cookie, body: { people: [{ userId: person.userId, role }] } })).status).toBe(403);
    }
    expect((await w.call("/api/v1/access-log")).status).toBe(401);
  });

  it("names the signed-in person before a change is made", async () => {
    const w = await twoCompanies();
    const helper = await w.join(w.ownerA, "made-up-helper", "viewer");
    w.actors.length = 0;
    await w.call("/api/v1/members/role", { cookie: w.ownerA.cookie, body: { userId: helper.userId, role: "reviewer" } });
    expect(w.actors).toEqual([w.ownerA.userId]);
  });
});

describe("the monthly access check", () => {
  it("is confirmed once, by its own shop, for the list that was shown", async () => {
    const w = await twoCompanies();
    const review = (cookie: string) => w.call("/api/v1/access-review", { cookie });
    const confirm = (people: unknown) => w.call("/api/v1/access-review/confirm", { cookie: w.ownerA.cookie, body: { people } });
    const alone = (await review(w.ownerA.cookie)).json;
    expect(alone).toEqual({ period: "2026-12", confirmedAt: null, people: [{ userId: w.ownerA.userId, name: "owner-a", role: "owner" }] });

    // Someone joined after the owner opened the page.
    const helper = await w.join(w.ownerA, "made-up-helper", "viewer");
    expect((await confirm([{ userId: w.ownerA.userId, role: "owner" }])).status).toBe(409);
    expect((await confirm([{ userId: w.ownerA.userId, role: "owner" }, { userId: helper.userId, role: "viewer" }])).status).toBe(200);
    expect((await review(w.ownerA.cookie)).json.confirmedAt).not.toBeNull();
    expect((await review(w.ownerB.cookie)).json.confirmedAt).toBeNull();

    w.clock.now = Date.parse("2027-01-02T00:00:00Z");
    expect((await review(w.ownerA.cookie)).json).toMatchObject({ period: "2027-01", confirmedAt: null });
  });
});

describe("the daily clean-up", () => {
  it("runs on its own schedule, and logs counts only", async () => {
    const w = await twoCompanies();
    const lines: string[] = [];
    vi.spyOn(console, "log").mockImplementation((line) => void lines.push(String(line)));
    w.core.access.forgetExpired = async () => ({ sessions: 2 });
    await worker.scheduled(createScheduledController({ scheduledTime: w.clock.now, cron: CLEAN_UP_CRON }), testEnv, createExecutionContext());
    expect(lines).toEqual(['{"event":"clean_up","deleted":{"sessions":2}}']);
  });
});
