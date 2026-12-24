import { describe, expect, it } from "vitest";
import { AS_OF, FIXTURE_STOCK, GOLDEN_RESULT } from "./fixture.ts";

// The tool implementation does not exist yet (written after these tests are approved).
import { listExpiringStock } from "../src/list-expiring-stock.ts";

describe("list_expiring_stock (docs/foundation-test-spec.md section 2)", () => {
  it("returns the golden result for 2026-12-23, default 30 days (window inclusive)", () => {
    const result = listExpiringStock({
      stock: FIXTURE_STOCK,
      asOf: AS_OF,
      withinDays: 30,
    });

    expect(result).toEqual(GOLDEN_RESULT);
    expect(result.totalValuePkr).toBe("3370.00");
    expect(result.currency).toBe("PKR");
    expect(result.asOf).toBe("2026-12-23");
    expect(result.throughDate).toBe("2027-01-22");
    expect(result.withinDays).toBe(30);
  });

  it("includes boundary days (as-of and throughDate are both inclusive) and excludes outside batches", () => {
    const result = listExpiringStock({
      stock: FIXTURE_STOCK,
      asOf: AS_OF,
      withinDays: 30,
    });

    const batches = result.items.map((i) => i.batch);
    // In window: DEMO-C03 (2026-12-28), DEMO-A11 (2027-01-05), DEMO-B07 (2027-01-18)
    expect(batches).toEqual(["DEMO-C03", "DEMO-A11", "DEMO-B07"]);
    // Excluded: DEMO-F05 already expired (2026-12-15), DEMO-D21/DEMO-E12 later
    expect(batches).not.toContain("DEMO-F05");
    expect(batches).not.toContain("DEMO-D21");
    expect(batches).not.toContain("DEMO-E12");
  });

  it("defaults withinDays to 30 and computes exact decimal PKR values in code", () => {
    const result = listExpiringStock({ stock: FIXTURE_STOCK, asOf: AS_OF });

    expect(result.withinDays).toBe(30);
    expect(result.items.map((i) => i.lineValuePkr)).toEqual(["880.00", "2040.00", "450.00"]);
    expect(result.totalValuePkr).toBe("3370.00");
  });

  it("returns an empty list and total 0.00 when nothing matches", () => {
    const result = listExpiringStock({
      stock: FIXTURE_STOCK,
      asOf: "2029-01-01",
      withinDays: 30,
    });

    expect(result.items).toEqual([]);
    expect(result.totalValuePkr).toBe("0.00");
    expect(result.currency).toBe("PKR");
  });
});
