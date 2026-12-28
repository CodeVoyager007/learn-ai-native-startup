/**
 * "Who may approve?" is answered from the roles in the app, by code (the founder's decision, 28 December 2026): "The AI
 * can miss things, but code reading the roles can't." Names are personal data, so on WhatsApp this is added after the
 * AI has finished, and Google never sees it.
 */
export type Approver = { name: string; role: "owner" | "reviewer" };

const APPROVE = String.raw`(?:approv\w*|manzoor\w*|ijazat|authori[sz]\w*|sign (?:off|it off))`;
const MAY = String.raw`(?:can|may|could|allowed|able|counts? as|sakt[aei]|sakte)`;
const WHO = [
  new RegExp(String.raw`\b(?:who|kaun|kis)\b[^.?!]*\b${APPROVE}\b`, "i"),
  new RegExp(String.raw`\b${MAY}\b[^.?!]*\b${APPROVE}\b`, "i"),
  new RegExp(String.raw`\b${APPROVE}\b[^.?!]*\b${MAY}\b`, "i"),
  /\bcounts? as (?:the |a )?(?:reviewer|owner)\b/i,
];

/** Asking who may, not asking for the list of what waits, or for something to be approved now. */
export const asksWhoApproves = (question: string) => WHO.some((pattern) => pattern.test(question));

const MAX_NAMES = 10;
/** A name is what a person typed when they signed up, so it is cut to one short line. */
const plain = (name: string) => name.replace(/\s+/g, " ").trim().slice(0, 60);

export function approversLine(approvers: readonly Approver[]): string {
  const list = approvers.slice(0, MAX_NAMES).map(({ name, role }) => `${role} ${plain(name)}`);
  const more = approvers.length > MAX_NAMES ? `, and ${approvers.length - MAX_NAMES} more` : "";
  const reviewers = approvers.some(({ role }) => role === "reviewer") ? " A reviewer can't approve what they sent themselves." : "";
  return `Approvers in this shop: ${list.join(", ")}${more}.${reviewers} Nobody else can approve. Being family doesn't count.`;
}
