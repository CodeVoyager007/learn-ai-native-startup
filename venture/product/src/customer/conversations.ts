/** Finds the conversation object whose task waits for a decision. Used by the app and the connector. */
import type { DsorPort } from "../dsor/port.ts";
import type { TenantContext } from "../dsor/types.ts";
import type { SliceRpc } from "../slice/protocol.ts";

export class Refused extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const conversationOf = (env: Cloudflare.Env, name: string) =>
  env.SLICE_WORKER.get(env.SLICE_WORKER.idFromName(name)) as unknown as SliceRpc;

/** An item of another company stops here, with the same answer as one that does not exist. */
export async function waitingConversation(env: Cloudflare.Env, port: DsorPort, tenant: TenantContext, proposalId: string): Promise<SliceRpc> {
  const proposal = await port.getProposal(tenant.companyId, proposalId);
  if (proposal === undefined) throw new Refused(404, "That approval request was not found for your shop.");
  if (!proposal.conversation?.startsWith(`company:${tenant.companyId}:conversation:`)) {
    throw new Refused(409, "That request can no longer be approved here. Please send the bill again.");
  }
  return conversationOf(env, proposal.conversation);
}
