/** Finds a person's own saved checks. The name comes from the verified sign-in, never from input. */
import type { TenantContext } from "../dsor/types.ts";
import type { BillReviewDraft } from "./draft-object.ts";

type Rpc = Pick<BillReviewDraft, "marksOf" | "mark" | "forget" | "wipe" | "holds">;

export function reviewDraftOf(env: Cloudflare.Env, { companyId, subject }: Pick<TenantContext, "companyId" | "subject">): Rpc {
  return env.BILL_REVIEW.get(env.BILL_REVIEW.idFromName(`org:${companyId}:user:${subject}`)) as unknown as Rpc;
}
