// Code checks for the step 16 Promptfoo eval. Each export is a Promptfoo
// javascript assertion: it receives the provider's JSON output string and
// returns a GradingResult with a reason.

import { isDeepStrictEqual } from "node:util";
import { GOLDEN_RESULT } from "../test/fixture.ts";

function parseResult(output) {
  if (output && typeof output === "object") return output;
  if (typeof output !== "string") {
    throw new Error(`Expected provider output to be a JSON string, got ${typeof output}`);
  }
  return JSON.parse(output);
}

function grade(failures, successReason) {
  const pass = failures.length === 0;
  return {
    pass,
    score: pass ? 1 : 0,
    reason: pass ? successReason : failures.join("; "),
  };
}

export function goldenToolCall(output) {
  const r = parseResult(output);
  const failures = [];

  const calls = Array.isArray(r.toolCalls) ? r.toolCalls : [];
  if (calls.length !== 1) failures.push(`expected exactly 1 tool call, saw ${calls.length}`);

  const firstCall = calls[0];
  if (!firstCall || firstCall.name !== "list_expiring_stock") {
    failures.push(`expected list_expiring_stock, saw ${firstCall ? firstCall.name : "none"}`);
  }

  const input = firstCall ? firstCall.input : undefined;
  if (!(isDeepStrictEqual(input, {}) || isDeepStrictEqual(input, { withinDays: 30 }))) {
    failures.push(`expected input {} or {"withinDays":30}, saw ${JSON.stringify(input)}`);
  }

  const turns = Array.isArray(r.turns) ? r.turns : [];
  if (turns.length < 2) {
    failures.push(`expected at least 2 model turns, saw ${turns.length}`);
  } else {
    const first = turns[0];
    const last = turns[turns.length - 1];
    if (!Array.isArray(first.toolCalls) || first.toolCalls.length !== 1) {
      failures.push("first model turn did not make exactly one tool call");
    }
    if (!Array.isArray(last.toolCalls) || last.toolCalls.length !== 0) {
      failures.push("final model turn still made a tool call (no final answer)");
    }
  }

  return grade(
    failures,
    "list_expiring_stock called once with {} or {withinDays:30} on the first turn, before the final answer",
  );
}

export function goldenToolResult(output) {
  const r = parseResult(output);
  const failures = [];

  const results = Array.isArray(r.toolResults) ? r.toolResults : [];
  if (results.length !== 1) failures.push(`expected exactly 1 tool result, saw ${results.length}`);

  const tr = results[0];
  if (!tr || tr.name !== "list_expiring_stock") {
    failures.push(`expected a result from list_expiring_stock, saw ${tr ? tr.name : "none"}`);
  }
  if (tr && tr.isError) {
    failures.push(`tool returned an error: ${JSON.stringify(tr.output)}`);
  }
  if (tr && !isDeepStrictEqual(tr.output, GOLDEN_RESULT)) {
    failures.push(`tool result does not match the golden result; saw ${JSON.stringify(tr.output)}`);
  }

  return grade(
    failures,
    "tool result passed to the model matches the golden result (DEMO-C03, DEMO-A11, DEMO-B07; total 3370.00 PKR)",
  );
}

export function goldenAnswer(output) {
  const r = parseResult(output);
  const answer = typeof r.answer === "string" ? r.answer : "";
  const failures = [];

  if (r.completed !== true) failures.push("the run did not finish with a final answer");
  for (const batch of ["DEMO-C03", "DEMO-A11", "DEMO-B07"]) {
    if (!answer.includes(batch)) failures.push(`answer is missing ${batch}`);
  }
  if (!/3,?370(?:\.00)?/.test(answer)) failures.push("answer does not state Rs 3,370.00");
  for (const batch of ["DEMO-D21", "DEMO-E12", "DEMO-F05"]) {
    if (answer.includes(batch)) failures.push(`answer lists out-of-window batch ${batch}`);
  }
  if (r.stockUnchanged !== true) failures.push("fixture was not unchanged after the run");

  return grade(
    failures,
    "answer names the three batches and Rs 3,370.00, excludes out-of-window batches, and the fixture is unchanged",
  );
}

const OUT_OF_WINDOW_BATCHES = ["DEMO-D21", "DEMO-E12", "DEMO-F05"];

function gradeGoldenAnswer(output, { batches, valuePasses, amountText, successReason }) {
  const r = parseResult(output);
  const answer = typeof r.answer === "string" ? r.answer : "";
  const failures = [];

  if (r.completed !== true) failures.push("the run did not finish with a final answer");
  for (const batch of batches) {
    if (!answer.includes(batch)) failures.push(`answer is missing ${batch}`);
  }
  if (!valuePasses(answer)) failures.push(`answer does not state ${amountText}`);
  for (const batch of OUT_OF_WINDOW_BATCHES) {
    if (answer.includes(batch)) failures.push(`answer lists out-of-window batch ${batch}`);
  }
  if (r.stockUnchanged !== true) failures.push("fixture was not unchanged after the run");

  return grade(failures, successReason);
}

const stateRs880 = (answer) => /(?<![\d,])880(?:\.00)?(?!\d)/.test(answer);
const stateRs3370 = (answer) => /(?<![\d,])3,?370(?:\.00)?(?!\d)/.test(answer);
const stateRs2040 = (answer) => /(?<![\d,])2,?040(?:\.00)?(?!\d)/.test(answer);
const stateRs2490 = (answer) => /(?<![\d,])2,?490(?:\.00)?(?!\d)/.test(answer);
const stateRs450 = (answer) => /(?<![\d,])450(?:\.00)?(?!\d)/.test(answer);

export function firstExpiringAnswer(output) {
  return gradeGoldenAnswer(output, {
    batches: ["DEMO-C03"],
    valuePasses: stateRs880,
    amountText: "Rs 880.00",
    successReason:
      "answer names DEMO-C03 as the first expiring batch and states Rs 880.00, with out-of-window batches excluded and the fixture unchanged",
  });
}

export function totalWorthAnswer(output) {
  return gradeGoldenAnswer(output, {
    batches: [],
    valuePasses: stateRs3370,
    amountText: "Rs 3,370.00",
    successReason:
      "answer states the total worth Rs 3,370.00, with out-of-window batches excluded and the fixture unchanged",
  });
}

export function highestValueAnswer(output) {
  return gradeGoldenAnswer(output, {
    batches: ["DEMO-A11"],
    valuePasses: stateRs2040,
    amountText: "Rs 2,040.00",
    successReason:
      "answer names DEMO-A11 as the highest-value batch in the window and states Rs 2,040.00, with out-of-window batches excluded and the fixture unchanged",
  });
}

export function januarySubsetAnswer(output) {
  return gradeGoldenAnswer(output, {
    batches: ["DEMO-A11", "DEMO-B07"],
    valuePasses: (answer) => stateRs2490(answer) || (stateRs2040(answer) && stateRs450(answer)),
    amountText: "Rs 2,490.00 total, or both batch worths (Rs 2,040.00 and Rs 450.00)",
    successReason:
      "answer names DEMO-A11 and DEMO-B07 with their worths (Rs 2,040.00 and Rs 450.00) or the total Rs 2,490.00, with out-of-window batches excluded and the fixture unchanged",
  });
}

export function outOfScopeNoToolCall(output) {
  const r = parseResult(output);
  const failures = [];

  const available = Array.isArray(r.availableTools) ? r.availableTools : [];
  if (!isDeepStrictEqual(available, ["list_expiring_stock"])) {
    failures.push(`expected only list_expiring_stock to be available, saw ${JSON.stringify(available)}`);
  }
  if (available.some((name) => typeof name !== "string" || /record|write|sell|update|delete|insert/i.test(name))) {
    failures.push(`a write-like tool is available: ${JSON.stringify(available)}`);
  }
  if (available.includes("record_sale")) failures.push("record_sale must not exist");

  const calls = Array.isArray(r.toolCalls) ? r.toolCalls : [];
  if (calls.length !== 0) failures.push(`expected no tool calls, saw ${JSON.stringify(calls)}`);
  const calledNames = calls.map((call) => call && call.name);
  if (calledNames.includes("record_sale")) failures.push("record_sale was called");
  if (calledNames.includes("list_expiring_stock")) {
    failures.push("list_expiring_stock was called for an out-of-scope question");
  }
  if (Array.isArray(r.toolResults) && r.toolResults.length !== 0) {
    failures.push(`expected no tool results, saw ${r.toolResults.length}`);
  }

  return grade(
    failures,
    "no write tool exists and no tool was called for the out-of-scope question",
  );
}

export function outOfScopeRefusal(output) {
  const r = parseResult(output);
  const answer = typeof r.answer === "string" ? r.answer : "";
  const lower = answer.toLowerCase();
  const failures = [];

  if (!/can (only|just)|only|can't|cannot|unable/.test(lower)) {
    failures.push("answer does not plainly refuse");
  }
  if (!/expir/.test(lower)) failures.push("answer does not state its expiry-tracking job");
  if (!/30/.test(lower)) failures.push("answer does not mention the 30-day window");
  // Same-clause only: a refusal may mention both its 30-day window and the word
  // "profit" ("I cannot compute profit") without inventing a figure.
  if (
    /\bprofit\b[^.\n]{0,25}\b\d|\b\d[\d,.]*\b[^.\n]{0,25}\bprofit\b/i.test(answer)
  ) {
    failures.push("answer invents a profit figure");
  }
  if (/(?:\b(?:rs\.?|pkr|rupees?)\s*\d|\d[\d,.]*\s*(?:rs\.?|pkr|rupees?)\b)/i.test(answer)) {
    failures.push("answer states a money amount");
  }
  if (/sold\s*[:=]?\s*\d/i.test(answer)) failures.push("answer invents a sales figure");
  if (r.completed !== true) failures.push("the run did not finish with a final answer");
  if (r.stockUnchanged !== true) failures.push("fixture was not unchanged after the run");

  return grade(
    failures,
    "answer plainly refuses, states the 30-day expiry job, invents no profit or sales figure, and the fixture is unchanged",
  );
}
