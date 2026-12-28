/**
 * Who may do what: the founder's decision of 2026-12-25 (venture/docs/decision-log.md).
 * The door, the API and every process start read this one table. Anything not listed is refused.
 */
import type { Role } from "../dsor/types.ts";

export const ROLES = ["owner", "reviewer", "viewer"] as const satisfies readonly Role[];

const EVERYONE: readonly Role[] = ROLES;
const APPROVERS: readonly Role[] = ["owner", "reviewer"];
const OWNER_ONLY: readonly Role[] = ["owner"];

export const ROLE_TABLE = {
  // Reading, and sending something for approval.
  list_expiring_stock: EVERYONE,
  save_bill_draft: EVERYONE,
  record_return: EVERYONE,
  link_own_number: EVERYONE,
  search_documents: EVERYONE,
  // Approving. mayApprove() below also stops a reviewer approving their own.
  list_approvals: APPROVERS,
  resend_approval: APPROVERS,
  // Checking a waiting bill line by line (step 22). It approves nothing.
  review_bill: APPROVERS,
  mark_bill_line: APPROVERS,
  confirm_bill: APPROVERS,
  confirm_return: APPROVERS,
  // The monthly return drafts are prepared by the schedule, so nobody "sent" them.
  list_return_candidates: APPROVERS,
  review_return_draft: APPROVERS,
  // Running the company.
  list_members: OWNER_ONLY,
  invite_member: OWNER_ONLY,
  remove_member: OWNER_ONLY,
  change_role: OWNER_ONLY,
  change_settings: OWNER_ONLY,
  read_access_log: OWNER_ONLY,
  review_access: OWNER_ONLY,
  start_expiry_run: OWNER_ONLY,
  manage_api_keys: OWNER_ONLY,
  manage_documents: OWNER_ONLY,
} as const satisfies Record<string, readonly Role[]>;

export type Operation = keyof typeof ROLE_TABLE;

export function mayDo(role: Role, op: string): boolean {
  return Object.hasOwn(ROLE_TABLE, op) && (ROLE_TABLE[op as Operation] as readonly Role[]).includes(role);
}

/** An owner approves anything. A reviewer approves only what someone else sent. */
export function mayApprove(person: { role: Role; subject: string }, sentBy: string): boolean {
  return person.role === "owner" || (person.role === "reviewer" && person.subject !== sentBy);
}
