/** Step 29: the read-only API for a shop's own software. Made-up shops. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { openApi, PUBLIC_TOOLS } from "../../src/customer/public-api.ts";
import { CALLS_A_MINUTE, MAX_KEYS } from "../../src/tenant/api-keys.ts";
import { MCP_TOOLS } from "../../src/tools/index.ts";
import { BASE, overrideCustomer, twoCompanies } from "../tenant/world.ts";

afterEach(() => {
  overrideCustomer(null);
  vi.restoreAllMocks();
});
const STOCK = "/api/v1/data/list_expiring_stock";

async function world() {
  const w = await twoCompanies();
  const make = async (cookie: string, name = "Till software") => (await w.call("/api/v1/api-keys", { cookie, body: { name } })).json as { keyId: string; secret: string };
  const read = (secret: string, path = STOCK, method = "GET") => w.call(path, { method, headers: { authorization: `Bearer ${secret}` } });
  return { ...w, make, read };
}

describe("step 29 the public API", () => {
  it("reads the key's own shop only, whatever the request names", async () => {
    const w = await world();
    const { secret } = await w.make(w.ownerA.cookie);
    const seen = await w.read(secret, `${STOCK}?days=60`);
    expect(seen.status).toBe(200);
    expect(seen.text).toContain("ALPHA-1");
    expect(seen.text).not.toContain("BRAVO-1");
    expect(seen.text).not.toContain(w.ownerA.userId);
    for (const extra of [`companyId=${w.b}`, `company_id=${w.b}`, "days=0", "days=91", "days=x", "days=1&days=2"]) {
      expect((await w.read(secret, `${STOCK}?${extra}`)).status, extra).toBe(400);
    }
    expect((await w.read(secret, "/api/v1/data/get_stock_value_at_risk")).status).toBe(200);
  });

  it("has only tools that read, and refuses every other tool and method", async () => {
    const w = await world();
    const { secret } = await w.make(w.ownerA.cookie);
    expect(PUBLIC_TOOLS.every(({ tool }) => tool.readOnly && tool.confirm === undefined)).toBe(true);
    const open = new Set<string>(PUBLIC_TOOLS.map(({ tool }) => tool.name));
    for (const { name } of MCP_TOOLS.filter((tool) => !open.has(tool.name))) expect((await w.read(secret, `/api/v1/data/${name}`)).status, name).toBe(404);
    for (const method of ["POST", "PUT", "DELETE"]) expect((await w.read(secret, STOCK, method)).status, method).toBe(405);
    // A key is not a sign-in: it opens nothing in the app.
    for (const path of ["/api/v1/me", "/api/v1/members", "/api/v1/api-keys", "/api/v1/access-log"]) expect((await w.read(secret, path)).status, path).toBe(401);
  });

  it("refuses no key, a wrong key, a stopped key at once, and a key whose owner left or lost the role", async () => {
    const w = await world();
    const { keyId, secret } = await w.make(w.ownerA.cookie);
    for (const bad of ["", "exp_short", `${secret}x`, "exp_".padEnd(47, "a")]) expect((await w.read(bad)).status).toBe(401);
    // The app's own cookie does not open the API either.
    expect((await w.call(STOCK, { cookie: w.ownerA.cookie })).status).toBe(401);
    expect((await w.read(secret)).status).toBe(200);
    expect((await w.call("/api/v1/api-keys/revoke", { cookie: w.ownerB.cookie, body: { keyId } })).status).toBe(404);
    expect((await w.call("/api/v1/api-keys/revoke", { cookie: w.ownerA.cookie, body: { keyId } })).status).toBe(200);
    expect((await w.read(secret)).status).toBe(401);

    const second = await w.make(w.ownerA.cookie);
    w.apiKeys.rows.find((r) => r.keyId === second.keyId)!.createdBy = "someone-who-left";
    expect((await w.read(second.secret)).status).toBe(401);
    const third = await w.make(w.ownerA.cookie);
    w.apiKeys.rows.find((r) => r.keyId === third.keyId)!.scopes = [];
    expect((await w.read(third.secret)).status).toBe(403);
  });

  it("only the owner makes, sees and stops keys, and a key is shown once and kept as a hash", async () => {
    const w = await world();
    for (const role of ["reviewer", "viewer"] as const) {
      const person = await w.join(w.ownerA, `made-up-${role}`, role);
      expect((await w.call("/api/v1/api-keys", { cookie: person.cookie })).status).toBe(403);
      expect((await w.call("/api/v1/api-keys", { cookie: person.cookie, body: { name: "Mine" } })).status).toBe(403);
      expect((await w.call("/api/v1/api-keys/revoke", { cookie: person.cookie, body: { keyId: "x" } })).status).toBe(403);
    }
    const { secret } = await w.make(w.ownerA.cookie);
    expect(secret).toMatch(/^exp_[\w-]{43}$/);
    const listed = await w.call("/api/v1/api-keys", { cookie: w.ownerA.cookie });
    expect(listed.json.keys).toHaveLength(1);
    expect(listed.text).not.toContain(secret);
    expect(JSON.stringify(w.apiKeys.rows)).not.toContain(secret);
    expect((await w.call("/api/v1/api-keys", { cookie: w.ownerB.cookie })).json.keys).toEqual([]);
    for (let n = 1; n < MAX_KEYS; n += 1) await w.make(w.ownerA.cookie);
    expect((await w.call("/api/v1/api-keys", { cookie: w.ownerA.cookie, body: { name: "One more" } })).status).toBe(409);
  });

  it("limits each key by the minute, and does not write a key or a record to the log", async () => {
    const w = await world();
    const { secret } = await w.make(w.ownerA.cookie);
    const other = await w.make(w.ownerB.cookie);
    const lines: string[] = [];
    for (const level of ["log", "error"] as const) vi.spyOn(console, level).mockImplementation((...parts) => void lines.push(parts.join(" ")));
    for (let n = 0; n < CALLS_A_MINUTE; n += 1) expect((await w.read(secret)).status).toBe(200);
    const stopped = await w.read(secret);
    expect([stopped.status, stopped.headers.get("retry-after")]).toEqual([429, "60"]);
    expect((await w.read(other.secret)).status).toBe(200);
    w.clock.now += 60_000;
    expect((await w.read(secret)).status).toBe(200);
    await w.read(secret, `/api/v1/data/${secret}`);
    expect(lines.length).toBeGreaterThan(CALLS_A_MINUTE);
    for (const hidden of [secret, "ALPHA-1", w.ownerA.userId]) expect(lines.join("\n")).not.toContain(hidden);
  }, 30_000);

  it("describes itself from the tools' own schemas", async () => {
    const w = await world();
    const served = await w.call("/api/v1/openapi.json");
    expect(served.status).toBe(200);
    expect(served.json).toEqual(JSON.parse(JSON.stringify(openApi(BASE))));
    expect(Object.keys(served.json.paths)).toEqual(PUBLIC_TOOLS.map(({ tool }) => `/api/v1/data/${tool.name}`));
    const { get, ...rest } = served.json.paths[STOCK];
    expect(rest).toEqual({});
    expect(get.parameters).toMatchObject([{ name: "days", in: "query", required: false, schema: { type: "integer", minimum: 1, maximum: 90 } }]);
    // A real answer fits the description it is published with.
    const { secret } = await w.make(w.ownerA.cookie);
    const { data } = (await w.read(secret)).json;
    expect(Object.keys(data).sort()).toEqual(Object.keys(get.responses[200].content["application/json"].schema.properties.data.properties).sort());
  });
});
