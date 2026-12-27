/** Step 24: logs are now kept, so they must say what happened without any record, name, email, number or token. Everyone is made up. */
import { afterEach, describe, expect, it, vi } from "vitest";
import config from "../cloudflare.config.ts?raw";
import { overrideExpiryRuntime } from "../src/expiry-run/runtime.ts";
import { problemOf } from "../src/log.ts";
import { callTool, confirmTool, signInMcp } from "./mcp/client.ts";
import { ask, longWorld, reply } from "./long-work/world.ts";
import { linkPhone, overrideCustomer, twoCompanies, until, whatsapp } from "./tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  overrideExpiryRuntime(null);
  vi.restoreAllMocks();
});

function listen() {
  const lines: string[] = [];
  for (const level of ["log", "info", "warn", "error", "debug"] as const) {
    vi.spyOn(console, level).mockImplementation((...parts: unknown[]) => void lines.push(parts.map((p) => (typeof p === "string" ? p : JSON.stringify(p))).join(" ")));
  }
  const calls = (tool: string) => lines.filter((l) => l.includes('"mcp_call"')).map((l) => JSON.parse(l)).filter((l) => l.tool === tool);
  return { lines, calls };
}

describe("step 24: where a yes came from", () => {
  const RETURN = { batch: "ALPHA-1", quantity: 2 };

  it("says a yes came from a form, and which draft it made", async () => {
    const w = await longWorld();
    const { calls } = listen();
    const asked = await ask(w, w.owner, "propose_return", RETURN);
    const done = await reply(w, w.owner, "propose_return", RETURN, asked.result.requestState);
    expect(calls("propose_return")).toMatchObject([
      { outcome: "asked", askedBy: "form" },
      { outcome: "ok", yesFrom: "form", item: done.result.structuredContent.itemId },
    ]);
  });

  it("says a yes came from a code the AI app sent back", async () => {
    const w = await longWorld();
    const { calls } = listen();
    await confirmTool(w, w.owner, "propose_return", RETURN);
    const [asked, done] = calls("propose_return");
    expect(asked).toMatchObject({ outcome: "asked", askedBy: "code" });
    expect(done).toMatchObject({ outcome: "ok", yesFrom: "code" });
  });

  it("claims no yes for a refused code, or for a tool that asks nothing", async () => {
    const w = await longWorld();
    const { calls } = listen();
    await callTool(w, w.owner, "propose_return", { ...RETURN, confirmationCode: "made-up" });
    await callTool(w, w.owner, "list_expiring_stock");
    for (const line of [...calls("propose_return"), ...calls("list_expiring_stock")]) expect(line).not.toHaveProperty("yesFrom");
    expect(calls("propose_return")).toMatchObject([{ outcome: "refused" }]);
  });
});

describe("step 24: nothing private in the logs", () => {
  it("keeps emails out when a sign-in or sign-up fails", async () => {
    const w = await twoCompanies();
    const { lines } = listen();
    await w.call("/api/auth/sign-in/email", { body: { email: "nobody@example.com", password: "a made-up password" } });
    await w.call("/api/auth/sign-in/email", { body: { email: w.ownerA.email, password: "the wrong password" } });
    await w.call("/api/auth/sign-up/email", { body: { name: "Again", email: w.ownerA.email, password: "a made-up password" } });
    expect(lines.join("\n")).not.toMatch(/example\.com|made-up|wrong password/);
  });

  it("keeps a database error's own words out of the app's and WhatsApp's logs", async () => {
    const w = await twoCompanies();
    await linkPhone(w, w.ownerA, "demo-phone-a");
    const { lines } = listen();
    const broken = Object.assign(new Error('duplicate key: (phone, batch)=(demo-phone-a, ALPHA-1), token=made-up'), { code: "23505" });
    vi.spyOn(w.core.door, "listExpiringStock").mockRejectedValue(broken);
    expect((await w.call("/api/v1/expiring-stock", { cookie: w.ownerA.cookie })).status).toBe(500);
    vi.spyOn(w.core.numbers, "touch").mockRejectedValueOnce(broken);
    await whatsapp(w, { from: "demo-phone-a", text: "Which medicines expire soon?" });
    await until(() => lines.some((l) => l.includes("tried again")));
    const all = lines.join("\n");
    expect(all).toContain("23505");
    expect(all).not.toMatch(/demo-phone|ALPHA-1|token=|duplicate key/);
  });

  it("names a problem by its kind, code or the status a service gave, never by its text", () => {
    expect(problemOf(new Error("Meta answered 401"))).toBe("Error, Meta answered 401");
    expect(problemOf(new Error("Meta answered 401 for +00 000"))).toBe("Error");
    expect(problemOf(Object.assign(new TypeError("batch X-1"), { code: "X-1 leaked words" }))).toBe("TypeError");
    expect(problemOf("a thrown text")).toBe("unknown error");
  });

  it("turns logs on without addresses, headers or traces, which can hold links and network addresses", () => {
    const block = /observability: \{[\s\S]*?\n    \},/.exec(config)?.[0] ?? "";
    expect(block).toMatch(/enabled: true/);
    expect(block).toMatch(/invocationLogs: false/);
    expect(block).toMatch(/redactQueryString: true/);
    expect(block).toMatch(/traces: \{ enabled: false \}/);
  });
});
