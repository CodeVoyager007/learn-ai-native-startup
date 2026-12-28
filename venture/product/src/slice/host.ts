/**
 * Per-conversation host state shared by the slice A tools, the approval task
 * and the worker: the configured runtime (config, fake adapter, door) and the
 * durable outbox (what would be sent to the owner's WhatsApp number).
 */
import type { Found, Question } from "../search/search.ts";
import type { Door } from "../dsor/door.ts";
import type { DsorPort } from "../dsor/port.ts";
import { formatBillRecorded, formatReturnConfirmed } from "./format.ts";
import type { RecordedPhotoRead } from "./photo-reader.ts";
import type { OutboxKind, OutboxMessage } from "./protocol.ts";

export type OutboxState = {
  messages: OutboxMessage[];
  keys: string[];
};

export type OutboxAppendInput = {
  to: string;
  proposalId: string | null;
  kind: OutboxKind;
  text: string;
  dedupeKey: string;
};

export type ApprovalCompletion = {
  kind: OutboxKind;
  text: string;
  /** The ledger did not say whether it was written, so asking again is safe and needed. */
  again?: boolean;
};

/** What a conversation knows about its shop. Fixed values in tests, live ones on WhatsApp. */
export type HostConfig = {
  readonly companyId: string;
  readonly asOf: string;
  readonly withinDays?: number;
  /** This object's name, so the app can find the task that waits for a decision. */
  readonly conversation: string;
  readPhoto(photoRef: string): Promise<RecordedPhotoRead | undefined>;
  phoneOf(subject: string): Promise<string | null>;
  /** Only in this shop's documents and our approved rules. Missing in step 18's local tests. */
  searchDocuments?(question: Question, correlationId: string): Promise<Found[]>;
};

const KEEP_MESSAGES = 100;
const KEEP_KEYS = 500;

export type SliceHostOptions = {
  /** True where messages really go to WhatsApp. */
  sends: boolean;
  onAppend: () => void;
  outbox: OutboxState;
  persistOutbox: (state: OutboxState) => void | Promise<void>;
  now: () => number;
};

export class SliceHost {
  #config: HostConfig | undefined;
  #adapter: DsorPort | undefined;
  readonly #sends: boolean;
  readonly #onAppend: () => void;
  /** The incoming message being answered. */
  turn: string | undefined;
  #door: Door | undefined;
  #outbox: OutboxState;
  #persistOutbox: (state: OutboxState) => void | Promise<void>;
  #now: () => number;
  #persistChain: Promise<void> = Promise.resolve();
  #decideInFlight = 0;
  #decideWaiters: Array<() => void> = [];

  constructor(options: SliceHostOptions) {
    this.#outbox = {
      messages: Array.isArray(options.outbox?.messages) ? options.outbox.messages.map((m) => ({ ...m })) : [],
      keys: Array.isArray(options.outbox?.keys) ? [...options.outbox.keys] : [],
    };
    this.#persistOutbox = options.persistOutbox;
    this.#now = options.now;
    this.#sends = options.sends;
    this.#onAppend = options.onAppend;
  }

  setRuntime(config: HostConfig, adapter: DsorPort, door: Door): void {
    this.#config = config;
    this.#adapter = adapter;
    this.#door = door;
  }

  get config(): HostConfig {
    if (this.#config === undefined) throw new Error("Slice conversation is not configured.");
    return this.#config;
  }

  get adapter(): DsorPort {
    if (this.#adapter === undefined) throw new Error("Slice conversation is not configured.");
    return this.#adapter;
  }

  get door(): Door {
    if (this.#door === undefined) throw new Error("Slice conversation is not configured.");
    return this.#door;
  }

  get outbox(): OutboxMessage[] {
    return this.#outbox.messages.map((m) => ({ ...m }));
  }

  async resetOutbox(): Promise<void> {
    this.#outbox = { messages: [], keys: [] };
    await this.#persist({ messages: [], keys: [] });
  }

  async appendOutbox(input: OutboxAppendInput): Promise<void> {
    // Nobody to tell: that person has no linked number, and finds it in the app.
    if (input.to === "" || this.#outbox.keys.includes(input.dedupeKey)) return;
    const message: OutboxMessage = {
      id: crypto.randomUUID(),
      at: this.#now(),
      to: input.to,
      proposalId: input.proposalId,
      kind: input.kind,
      text: input.text,
      ...(this.turn === undefined ? {} : { turn: this.turn }),
      ...(this.#sends ? { delivery: "waiting" as const } : {}),
    };
    this.#outbox.messages.push(message);
    this.#outbox.keys.push(input.dedupeKey);
    if (this.#sends) {
      this.#outbox.messages = this.#outbox.messages.filter((m, i, all) => m.delivery === "waiting" || i >= all.length - KEEP_MESSAGES);
      this.#outbox.keys = this.#outbox.keys.slice(-KEEP_KEYS);
    }
    await this.#save();
    this.#onAppend();
  }

  async setDelivery(id: string, delivery: OutboxMessage["delivery"]): Promise<void> {
    const message = this.#outbox.messages.find((m) => m.id === id);
    if (message === undefined) return;
    message.delivery = delivery;
    await this.#save();
  }

  #save(): Promise<void> {
    return this.#persist({ messages: this.#outbox.messages.map((m) => ({ ...m })), keys: [...this.#outbox.keys] });
  }

  #persist(state: OutboxState): Promise<void> {
    const run = this.#persistChain.then(async () => {
      await this.#persistOutbox(state);
    });
    this.#persistChain = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }

  /** Marks an approval decide phase as running so state reads can wait for it. */
  beginDecide(): () => void {
    this.#decideInFlight += 1;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.#decideInFlight -= 1;
      if (this.#decideInFlight === 0) {
        const waiters = this.#decideWaiters;
        this.#decideWaiters = [];
        for (const wake of waiters) wake();
      }
    };
  }

  async waitForDecideToSettle(timeoutMs: number): Promise<void> {
    if (this.#decideInFlight === 0) return;
    await new Promise<void>((resolve) => {
      let done = false;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const finish = () => {
        if (done) return;
        done = true;
        if (timer !== undefined) clearTimeout(timer);
        this.#decideWaiters = this.#decideWaiters.filter((w) => w !== finish);
        resolve();
      };
      timer = setTimeout(finish, timeoutMs);
      this.#decideWaiters.push(finish);
    });
  }

  /**
   * Applies an owner-approved proposal through the door (bill, correction or
   * return). The door makes replays and post-crash reconciliation safe, so a
   * rerun after eviction posts at most once.
   */
  async completeApproved(input: { companyId: string; proposalId: string }): Promise<ApprovalCompletion> {
    const adapter = this.adapter;
    const door = this.door;
    const config = this.config;
    const proposal = await adapter.getProposal(input.companyId, input.proposalId);
    if (proposal === undefined) {
      return {
        kind: "unknown",
        text: "The approved request could not be found, so nothing was recorded.",
      };
    }
    const tenant = await door.approvalTenant(input.companyId, input.proposalId);
    if (proposal.mode === "return") {
      const result = await door.confirmReturn(tenant, { proposalId: input.proposalId }, { asOf: config.asOf });
      if (result.ok) return { kind: "return_recorded", text: formatReturnConfirmed(result.data) };
      return { kind: "unknown", text: result.error.message, again: result.error.retry === "after_reconciliation" };
    }
    const result = await door.confirmBill(tenant, { proposalId: input.proposalId }, { asOf: config.asOf });
    if (result.ok) return { kind: "bill_recorded", text: formatBillRecorded(result.data) };
    return { kind: "unknown", text: result.error.message, again: result.error.retry === "after_reconciliation" };
  }
}
