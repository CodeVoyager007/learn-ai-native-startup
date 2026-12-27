/**
 * Shapes exchanged between the slice A Durable Object and its tests.
 * Types only; no logic lives here.
 */
import type { Wipeable } from "../deletion/wipe.ts";
import type {
  DoorError,
  EditableLine,
  OpenApprovalResult,
  RefusalLogEntry,
  SignedIn,
  StockBatch,
  StockClass,
  StoreSnapshot,
} from "../dsor/types.ts";
import type { FakeHook } from "../dsor/port.ts";
import type { RecordedPhotoRead } from "./photo-reader.ts";

export type SliceConfig = {
  companyId: string;
  companyName?: string;
  shopId: string;
  shopName?: string;
  ownerSubject: string;
  linkedNumber: string;
  stock: Array<StockBatch & { classification?: StockClass }>;
  photoReads: Record<string, RecordedPhotoRead>;
  asOf: string;
  withinDays?: number;
  approvalTtlMs?: number;
  approvalBaseUrl: string;
  clockMs?: number;
};

export type ReceiveMessageInput = {
  from: string;
  text: string;
  photoRef?: string;
};

export type ReceiveMessageResult = {
  reply: string;
  refused?: boolean;
};

export type OutboxKind =
  | "return_drafts"
  | "draft_link"
  | "bill_recorded"
  | "return_recorded"
  | "rejected"
  | "expired"
  | "unknown"
  | "info"
  | "refusal";

/**
 * What happened to a WhatsApp send. "sending" is saved before the call, so after a crash the
 * message is "unknown" and is never sent again. "held": the person has not written in 24 hours, or the phone is no longer linked to this shop.
 */
export type Delivery = "waiting" | "sending" | "sent" | "held" | "refused" | "unknown";

export type WhatsAppInput = {
  messageId: string;
  from: string;
  text: string;
  photo?: { bytes: Uint8Array; mime: string };
};

export type IssueLinkInput = { signedIn: SignedIn; proposalId: string };

/** From the connector. The person comes from the tenant module, never from the tool's input. */
export type ProposeReturnInput = { signedIn: SignedIn; shopId: string; batch: string; quantity: number; correlationId: string };

export type ProposeReturnResult =
  | {
      ok: true;
      status: "waiting_for_approval" | "already_waiting";
      itemId: string;
      line: { batch: string; medicine: string; expiry: string; quantity: number };
      youMayApprove: boolean;
    }
  | { ok: false; message: string };

export type OutboxMessage = {
  /** Set only where messages really go to WhatsApp. */
  delivery?: Delivery;
  /** The incoming message this answers. */
  turn?: string;
  id: string;
  at: number;
  to: string;
  proposalId: string | null;
  kind: OutboxKind;
  text: string;
};

export type SubmitApprovalRpcInput = {
  token: string;
  /** From the tenant module, never from the request. */
  signedIn: SignedIn;
  decision: "approve" | "reject";
  lines?: readonly EditableLine[];
  returnQuantity?: number;
  wait?: boolean;
};

export type SubmitApprovalRpcResult =
  | { status: "approved"; reply: string | null }
  | { status: "rejected"; reply: string | null }
  | { status: "error"; error: DoorError };

export type ResendApprovalRpcInput = {
  from: string;
  proposalId: string;
};

export type ResendApprovalRpcResult =
  | { ok: true; reply: string; token: string; url: string }
  | { ok: false; error: DoorError };

export type AdvanceClockInput = { ms: number };

export type SliceTranscriptEntry = {
  role: string;
  toolName?: string;
  text?: string;
};

export type SliceTaskInfo = {
  id: number;
  kind: string;
  state: string;
};

export type SliceStateView = {
  conversationName: string;
  nowMs: number;
  wake: { active: boolean; at?: number };
  store: StoreSnapshot;
  refusals: RefusalLogEntry[];
  outbox: OutboxMessage[];
  transcript: SliceTranscriptEntry[];
  liveTasks: SliceTaskInfo[];
};

export type SliceRpc = Wipeable & {
  configure(config: SliceConfig): Promise<{ ok: true }>;
  receiveMessage(input: ReceiveMessageInput): Promise<ReceiveMessageResult>;
  openApprovalLink(input: { token: string; signedIn: SignedIn }): Promise<OpenApprovalResult>;
  submitApproval(input: SubmitApprovalRpcInput): Promise<SubmitApprovalRpcResult>;
  resendApproval(input: ResendApprovalRpcInput): Promise<ResendApprovalRpcResult>;
  receiveWhatsApp(input: WhatsAppInput): Promise<void>;
  issueApprovalLink(input: IssueLinkInput): Promise<ResendApprovalRpcResult>;
  proposeReturn(input: ProposeReturnInput): Promise<ProposeReturnResult>;
  advanceClock(input: AdvanceClockInput): Promise<{ nowMs: number }>;
  describeState(): Promise<SliceStateView>;
  testSetStoreHook(input: { hook: FakeHook | null }): Promise<{ ok: true }>;
};
