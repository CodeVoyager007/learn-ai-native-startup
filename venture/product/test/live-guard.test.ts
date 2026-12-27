/** The database tests empty their database, so they must refuse the live one. Every address here is made up. */
import { describe, expect, it } from "vitest";
import { refuseLiveDatabase } from "../scripts/live-guard.mjs";

const url = (host: string, name = "shop") => ["postgresql:/", ["made-up:made-up", host].join("@"), `${name}?sslmode=require`].join("/");
const LIVE = "ep-made-up-live.example.com";

describe("the live database guard", () => {
  it.each([
    ["the same address", url(LIVE), `DATABASE_URL=${url(LIVE)}\n`],
    ["quotes and other lines", url(LIVE), `OTHER=1\r\nDATABASE_URL="${url(LIVE)}"\r\n`],
    ["the pooled address of the same database", url("ep-made-up-live-pooler.example.com"), `DATABASE_URL='${url(LIVE)}'`],
  ])("refuses %s", (_what, testUrl, devVars) => {
    expect(() => refuseLiveDatabase(testUrl, devVars)).toThrow(/live database/);
  });

  it("says nothing of the address or password it refuses", () => {
    try {
      refuseLiveDatabase(url(LIVE), `DATABASE_URL=${url(LIVE)}`);
    } catch (error) {
      expect(String(error)).not.toMatch(/made-up|example\.com/);
    }
  });

  it.each([
    ["another branch", `DATABASE_URL=${url(LIVE)}`],
    ["no address saved", "GEMINI_API_KEY=made-up"],
    ["a line that is switched off", `# DATABASE_URL=${url("ep-made-up-test.example.com")}`],
  ])("allows %s", (_what, devVars) => {
    expect(() => refuseLiveDatabase(url("ep-made-up-test.example.com"), devVars)).not.toThrow();
  });
});
