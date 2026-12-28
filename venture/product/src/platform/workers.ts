/**
 * The workers we run: what each is for, and what it may touch. This is the founder's policy of 27 December 2026
 * (docs/platform-policy.md) in code, so a worker that asks for more is refused, whatever its model says.
 * Change a definition by raising its version. Every usage row carries the version it ran on.
 */
import { neon } from "@neondatabase/serverless";
import { parseMoneyToMinor } from "../money.ts";
import { AS_LEDGER } from "../neon-roles.ts";

/** made_up is a test shop's data. personal is a person's name, number, email or CNIC. */
export const DATA_CLASSES = ["public", "made_up", "shop", "personal"] as const;
export type DataClass = (typeof DATA_CLASSES)[number];
export type Activity = "chat" | "read_photo" | "embed";
export type WorkerId = "chat-assistant" | "expiry-run" | "document-index";

export type WorkerDefinition = {
  version: number;
  job: string;
  /** What its model may call. */
  tools: readonly string[];
  /** Which Workflows it may start. */
  processes: readonly string[];
  /** What it may send to a model, and for what. Which model is decided in models.ts. */
  activities: readonly Activity[];
  dataClasses: readonly DataClass[];
  /** The most one assignment may spend, in rupees. Null where the free plan's own limits hold. */
  capPkr: string | null;
};

export const WORKERS: Record<WorkerId, WorkerDefinition> = {
  // Never approves, changes stock or messages a distributor by itself.
  "chat-assistant": {
    version: 2,
    job: "Reads a bill photo, answers about expiring stock and from the shop's documents, and drafts a bill or a return for a person to approve.",
    tools: ["read_bill_photo", "save_bill_draft", "propose_return", "list_expiring_stock", "search_documents"],
    processes: [],
    activities: ["chat", "read_photo"],
    dataClasses: ["public", "made_up", "shop"],
    capPkr: null,
  },
  // Never spends over Rs 10, and has nothing to contact anyone outside the shop with.
  "expiry-run": {
    version: 1,
    job: "On the 1st, finds what expires and drafts returns for the owner. It uses no AI model.",
    tools: [],
    processes: ["expiry-return"],
    activities: [],
    dataClasses: [],
    capPkr: "10.00",
  },
  // Only turns text into numbers. It writes no answer and decides nothing.
  "document-index": {
    version: 1,
    job: "Makes documents and questions searchable by meaning.",
    tools: [],
    processes: ["document-ingest"],
    activities: ["embed"],
    dataClasses: ["public", "made_up", "shop"],
    capPkr: "0.00",
  },
};

/** For our log. What a person is told is written where it is caught. */
export class NotAllowed extends Error {}
export const RUN_PAUSED = "The monthly run is paused for every shop right now, so nothing was started. Please try again later.";

export function requireTool(worker: WorkerId, tool: string): void {
  if (!WORKERS[worker].tools.includes(tool)) throw new NotAllowed(`${worker} may not use ${tool}`);
}

export function requireProcess(worker: WorkerId, process: string, costPkr: string): void {
  const { processes, capPkr } = WORKERS[worker];
  if (!processes.includes(process)) throw new NotAllowed(`${worker} may not start ${process}`);
  if (capPkr === null || parseMoneyToMinor(costPkr, "costPkr") > parseMoneyToMinor(capPkr, "capPkr")) {
    throw new NotAllowed(`${worker} may not spend Rs ${costPkr} on ${process}`);
  }
}

export type WorkerStatus = "active" | "suspended" | "retired";
export interface WorkerStates {
  /** Null when it was never registered. Only the founder's command changes it (scripts/worker.mjs). */
  status(worker: WorkerId): Promise<WorkerStatus | null>;
}

/** A worker that is not active gets no new work. What already runs is left to finish. */
export async function requireActive(states: WorkerStates, worker: WorkerId): Promise<void> {
  const status = await states.status(worker);
  if (status !== "active") throw new NotAllowed(`${worker} is ${status ?? "not registered"}`);
}

export class NeonWorkerStates implements WorkerStates {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async status(worker: WorkerId): Promise<WorkerStatus | null> {
    const [, rows] = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER), txn.query("select status from worker_states where worker_id = $1", [worker]),
    ]);
    return ((rows as Array<{ status: WorkerStatus }>)[0]?.status) ?? null;
  }
}
