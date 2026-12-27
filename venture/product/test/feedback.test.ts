/** Step 26: pilot feedback. Every item here is made up. */
import { describe, expect, it } from "vitest";
import { feedbackText, parseFeedback } from "../src/feedback.ts";

const at = Date.parse("2027-01-06T12:00:00+05:00");
const item = (change: Record<string, unknown> = {}) => ({ kind: "confusion", prompted: false, correlationId: null, note: "Did not find the approve button", at, ...change });

describe("pilot feedback", () => {
  it("keeps a plain note, with small numbers in it", () => {
    expect(parseFeedback(item({ note: "  3 of 12 lines were wrong on 2 bills " })).note).toBe("3 of 12 lines were wrong on 2 bills");
  });

  it.each([
    ["a phone number", "call them on 0300 0000000"],
    ["a phone number with dashes", "call +92-300-000-0000"],
    ["an email", "write to owner@example.com"],
    ["a link", "see https://example.com/a"],
    ["an empty note", "   "],
    ["a very long note", "x".repeat(301)],
  ])("refuses %s", (_name, note) => {
    expect(() => parseFeedback(item({ note }))).toThrow();
  });

  it.each([
    ["an unknown kind", { kind: "idea" }],
    ["a job ID that is not one", { correlationId: "wamid.made-up" }],
    ["a field it does not know, such as a name", { name: "made up" }],
  ])("refuses %s", (_name, change) => {
    expect(() => parseFeedback(item(change))).toThrow();
  });

  it("lists one week, numbers the shops, and keeps a note inside its cell", () => {
    const week = Date.parse("2027-01-04T00:00:00+05:00");
    const text = feedbackText([[], [parseFeedback(item({ note: "Said a | b\nthen left" })), parseFeedback(item({ at: week - 1 }))]], week, week + 7 * 86_400_000 - 1);
    expect(text).toContain("1 in all: 0 bug, 0 request, 0 praise, 1 confusion.");
    expect(text).toContain("| 2027-01-06 | 2 | confusion | no |  | Said a / b then left |");
  });

  it("says so when there is none", () => {
    expect(feedbackText([], at, at)).toContain("No feedback was written down.");
  });
});
