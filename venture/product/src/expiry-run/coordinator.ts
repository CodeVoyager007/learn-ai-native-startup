/**
 * One coordinator per worker: budget, locks and the stop switch.
 * State is in memory; coordinator-object.ts persists it in a Durable Object.
 * Checks and changes happen with no await between them, so two begins
 * cannot both take the same lock or the same budget.
 */
import { minorToMoney, parseMoneyToMinor } from "../money.ts";

export type BeginResult =
  | { ok: true; ticket: string }
  | { ok: false; reason: "stopped" | "locked" | "over_budget" };

export type FinishResult = { ok: true } | { ok: false; reason: "unknown_ticket" };

export type StopRecord = { by: string; reason: string };

export type CoordinatorSnapshot = {
  remainingPkr: string;
  stopped: StopRecord | null;
  running: Array<[ticket: string, lockKey: string]>;
};

export class Coordinator {
  readonly #budget: bigint;
  #remaining: bigint;
  #stopped: StopRecord | null = null;
  /** ticket -> lock key */
  readonly #running = new Map<string, string>();

  constructor(options: { budgetPkr: string; snapshot?: CoordinatorSnapshot }) {
    const { snapshot } = options;
    this.#budget = parseMoneyToMinor(options.budgetPkr, "budgetPkr");
    this.#remaining = snapshot === undefined ? this.#budget : parseMoneyToMinor(snapshot.remainingPkr, "remainingPkr");
    this.#stopped = snapshot?.stopped ?? null;
    for (const [ticket, lockKey] of snapshot?.running ?? []) this.#running.set(ticket, lockKey);
  }

  /** With a holder, asking again for the same lock returns the same ticket and costs nothing. */
  async begin(work: { lockKey: string; costPkr: string; holder?: string }): Promise<BeginResult> {
    const cost = parseMoneyToMinor(work.costPkr, "costPkr");
    if (work.holder !== undefined && this.#running.get(work.holder) === work.lockKey) {
      return { ok: true, ticket: work.holder };
    }
    if (this.#stopped !== null) return { ok: false, reason: "stopped" };
    if (this.activeLocks().includes(work.lockKey)) return { ok: false, reason: "locked" };
    if (cost > this.#remaining) return { ok: false, reason: "over_budget" };

    const ticket = work.holder ?? crypto.randomUUID();
    this.#remaining -= cost;
    this.#running.set(ticket, work.lockKey);
    return { ok: true, ticket };
  }

  /** Works after a stop too: a step already running may finish. The cost stays spent. */
  async finish(ticket: string): Promise<FinishResult> {
    return this.#running.delete(ticket) ? { ok: true } : { ok: false, reason: "unknown_ticket" };
  }

  /** Refuses new work from now on. The first stop is the one kept. */
  async stop(record: StopRecord): Promise<void> {
    this.#stopped ??= { ...record };
  }

  async resume(): Promise<void> {
    this.#stopped = null;
  }

  /** A new budget period. Locks and the stop switch stay as they are. */
  refill(): void {
    this.#remaining = this.#budget;
  }

  snapshot(): CoordinatorSnapshot {
    return { remainingPkr: this.remainingPkr(), stopped: this.#stopped, running: [...this.#running] };
  }

  stopRecord(): StopRecord | null {
    return this.#stopped;
  }

  activeLocks(): string[] {
    return [...this.#running.values()];
  }

  remainingPkr(): string {
    return minorToMoney(this.#remaining);
  }
}
