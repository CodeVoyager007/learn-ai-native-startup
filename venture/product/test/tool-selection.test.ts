/**
 * The tool-selection eval, replayed from recorded answers: no key and no model. It scores every recorded
 * answer again, and fails when a tool's name, text or input changed after the recording. Then run
 * scripts/score-tool-selection.mjs, which asks the model again and saves a new recording.
 */
import { describe, expect, it } from "vitest";
import { fingerprintOf, OFFERED_TOOLS } from "../evals/offered-tools.mjs";
import requestLines from "../evals/tool-selection.jsonl?raw";
import recordingText from "../evals/tool-selection-gemini-3.5-flash-lite.json?raw";

type Request = { id: number; request: string; expect: (string | null)[]; args?: Record<string, unknown> };
type Answer = { id: number; request: string; got: string | null; gotArgs: Record<string, unknown> | null };

const requests = requestLines.trim().split("\n").map((line) => JSON.parse(line) as Request);
const recording = JSON.parse(recordingText) as { toolsFingerprint?: string; results: Answer[] };

describe("tool selection, from recorded answers", () => {
  it("was recorded on the tools as they are now", async () => {
    expect(recording.toolsFingerprint).toBe(await fingerprintOf());
  });

  it("notices one changed word in a tool's description", async () => {
    const [first, ...rest] = OFFERED_TOOLS;
    expect(await fingerprintOf([{ ...first, description: `${first.description} Always.` }, ...rest])).not.toBe(recording.toolsFingerprint);
  });

  it("has one recorded answer for every request", () => {
    expect(recording.results.map(({ id, request }) => ({ id, request }))).toEqual(requests.map(({ id, request }) => ({ id, request })));
  });

  it.each(requests)("$id. $request", ({ id, expect: allowed, args }) => {
    const answer = recording.results.find((result) => result.id === id);
    expect(allowed).toContain(answer?.got);
    if (args !== undefined) expect(answer?.gotArgs).toEqual(args);
    if (typeof answer?.got === "string") expect(OFFERED_TOOLS.map((tool) => tool.name)).toContain(answer.got);
  });
});
