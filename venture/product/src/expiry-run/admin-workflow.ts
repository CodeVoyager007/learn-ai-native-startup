/**
 * The founder's stop switch. It has no web address: only someone signed in to
 * the Cloudflare account can start it. It needs no database, so it still works
 * when Neon does not. Stopping refuses new runs; it does not end one already waiting.
 */
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from "cloudflare:workers";
import { NonRetryableError } from "cloudflare:workflows";
import { z } from "zod";
import type { StopRecord } from "./coordinator.ts";
import { expiryCoordinator } from "./coordinator-object.ts";

const FOUNDER = "human:founder";
const reason = z.string().trim().min(1).max(200);

const AdminCommand = z.discriminatedUnion("action", [
  z.strictObject({ action: z.literal("stop"), reason }),
  z.strictObject({ action: z.literal("resume"), reason }),
  z.strictObject({ action: z.literal("status") }),
]);
export type AdminCommand = z.infer<typeof AdminCommand>;

export type AdminOutput = {
  action: AdminCommand["action"];
  reason: string | null;
  stopped: StopRecord | null;
  remainingPkr: string;
  locks: string[];
};

export class ExpiryAdminWorkflow extends WorkflowEntrypoint<Cloudflare.Env, AdminCommand> {
  override async run(event: Readonly<WorkflowEvent<AdminCommand>>, step: WorkflowStep): Promise<AdminOutput> {
    const parsed = AdminCommand.safeParse(event.payload);
    if (!parsed.success) {
      throw new NonRetryableError('use {"action":"stop","reason":"..."}, {"action":"resume","reason":"..."} or {"action":"status"}');
    }
    const command = parsed.data;
    return step.do(command.action, async () => {
      const coordinator = expiryCoordinator(this.env);
      if (command.action === "stop") await coordinator.stop({ by: FOUNDER, reason: command.reason });
      if (command.action === "resume") await coordinator.resume();
      const { stopped, remainingPkr, locks } = await coordinator.status();
      return {
        action: command.action,
        reason: command.action === "status" ? null : command.reason,
        stopped,
        remainingPkr,
        locks,
      };
    });
  }
}
