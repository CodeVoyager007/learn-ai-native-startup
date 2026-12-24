/**
 * Waits for the owner's review of the month's return drafts. No review within
 * the window ends the run as expired_unreviewed; it is never read as approval.
 */
export const REVIEW_TIMEOUT = "7 days";
export const REVIEW_EVENT_TYPE = "owner-review";

export type ReviewStep = {
  waitForEvent(
    name: string,
    options: { type: string; timeout: typeof REVIEW_TIMEOUT },
  ): Promise<{ payload: unknown }>;
};

export type ReviewOutcome =
  | { status: "reviewed"; runId: string; review: unknown }
  | { status: "expired_unreviewed"; runId: string };

export type ReviewCaseRecord = { kind: "owner_review"; runId: string; status: ReviewOutcome["status"] };

/** Cloudflare throws WorkflowTimeoutError, "Execution timed out after <n>ms". */
function isTimeout(error: unknown): boolean {
  return error instanceof Error && (error.name === "WorkflowTimeoutError" || /timed out/i.test(error.message));
}

/**
 * A Workflow can replay this, so recordCase must be safe to repeat
 * (inside the Workflow, wrap it in step.do).
 */
export async function awaitOwnerReview(input: {
  step: ReviewStep;
  runId: string;
  recordCase(record: ReviewCaseRecord): Promise<void>;
}): Promise<ReviewOutcome> {
  const { step, runId, recordCase } = input;
  let outcome: ReviewOutcome;
  try {
    const event = await step.waitForEvent("wait for owner review", {
      type: REVIEW_EVENT_TYPE,
      timeout: REVIEW_TIMEOUT,
    });
    outcome = { status: "reviewed", runId, review: event.payload };
  } catch (error) {
    // Anything but a timeout is a real failure and must not look like a quiet owner.
    if (!isTimeout(error)) throw error;
    outcome = { status: "expired_unreviewed", runId };
  }
  await recordCase({ kind: "owner_review", runId, status: outcome.status });
  return outcome;
}
