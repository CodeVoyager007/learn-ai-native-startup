/**
 * Our records use company:<companyId>:expiry-return:<yyyy-mm>. Cloudflare only
 * allows letters, digits, - and _ (100 characters at most), so it gets the same
 * id with underscores. The words around the company id are fixed, so two
 * companies can never share an instance.
 */
import type { ExpiryRunParams, WorkflowStartPort } from "./starter.ts";

const RUN_ID = /^company:([A-Za-z0-9_-]+):expiry-return:(\d{4}-(?:0[1-9]|1[0-2]))$/;
const CLOUDFLARE_ID_MAX = 100;

export function parseRunId(runId: string): { companyId: string; period: string } {
  const match = RUN_ID.exec(runId);
  if (match === null) throw new Error(`not an expiry run id: ${runId}`);
  return { companyId: match[1], period: match[2] };
}

export function cloudflareInstanceId(runId: string): string {
  const { companyId, period } = parseRunId(runId);
  const id = `company_${companyId}_expiry-return_${period}`;
  if (id.length > CLOUDFLARE_ID_MAX) {
    throw new Error(`the Cloudflare instance id would be over ${CLOUDFLARE_ID_MAX} characters: ${id}`);
  }
  return id;
}

export type WorkflowBinding = {
  create(options: { id: string; params: ExpiryRunParams }): Promise<{ id: string }>;
  get(id: string): Promise<{ id: string }>;
};

/** Translates ids on the way out only; callers and records keep the colon id. */
export function cloudflareWorkflowPort(binding: WorkflowBinding): WorkflowStartPort {
  return {
    async create({ id, params }) {
      await binding.create({ id: cloudflareInstanceId(id), params });
      return { id };
    },
    async get(id) {
      await binding.get(cloudflareInstanceId(id));
      return { id };
    },
  };
}
