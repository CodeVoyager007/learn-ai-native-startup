/** The coordinator as a Durable Object: every change is stored before the caller hears back. */
import { WORKERS } from "../platform/workers.ts";
import { DurableObject } from "cloudflare:workers";
import {
  Coordinator,
  type BeginResult,
  type CoordinatorSnapshot,
  type FinishResult,
  type StopRecord,
} from "./coordinator.ts";

/** A safety cap the founder set, not a cost estimate. The budget is for one month of runs. */
export const MONTHLY_BUDGET_PKR = "500.00";
export const RUN_COST_PKR = WORKERS["expiry-run"].capPkr!;
export const COORDINATOR_NAME = "expiry-return";

const STATE_KEY = "coordinator";
type Saved = { period: string | null; snapshot: CoordinatorSnapshot };

export class ExpiryCoordinator extends DurableObject {
  #coordinator = new Coordinator({ budgetPkr: MONTHLY_BUDGET_PKR });
  #period: string | null = null;

  constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
    super(ctx, env);
    void ctx.blockConcurrencyWhile(async () => {
      const saved = await ctx.storage.get<Saved>(STATE_KEY);
      if (saved === undefined) return;
      this.#period = saved.period;
      this.#coordinator = new Coordinator({ budgetPkr: MONTHLY_BUDGET_PKR, snapshot: saved.snapshot });
    });
  }

  async #save(): Promise<void> {
    await this.ctx.storage.put<Saved>(STATE_KEY, { period: this.#period, snapshot: this.#coordinator.snapshot() });
  }

  async begin(work: { lockKey: string; holder: string; costPkr: string; period: string }): Promise<BeginResult> {
    if (this.#period === null || work.period > this.#period) {
      this.#period = work.period;
      this.#coordinator.refill();
    }
    const result = await this.#coordinator.begin(work);
    await this.#save();
    return result;
  }

  async finish(ticket: string): Promise<FinishResult> {
    const result = await this.#coordinator.finish(ticket);
    await this.#save();
    return result;
  }

  async stop(record: StopRecord): Promise<void> {
    await this.#coordinator.stop(record);
    await this.#save();
  }

  async resume(): Promise<void> {
    await this.#coordinator.resume();
    await this.#save();
  }

  async status(): Promise<{ remainingPkr: string; locks: string[]; stopped: StopRecord | null }> {
    return {
      remainingPkr: this.#coordinator.remainingPkr(),
      locks: this.#coordinator.activeLocks(),
      stopped: this.#coordinator.stopRecord(),
    };
  }
}

/** The binding names this Worker by text, so its methods are typed here, once. */
export function expiryCoordinator(env: Cloudflare.Env, name = COORDINATOR_NAME): DurableObjectStub<ExpiryCoordinator> {
  const namespace = env.EXPIRY_COORDINATOR as unknown as DurableObjectNamespace<ExpiryCoordinator>;
  return namespace.get(namespace.idFromName(name));
}
