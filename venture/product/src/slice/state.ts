import { defineDoc } from "@earendil-works/pi-durable";

/**
 * Session-scoped job context for one incoming message: who it came from and
 * which recorded photo (if any) it carried. Tools read this document; model
 * arguments can never set the caller, shop or photo.
 */
export type SliceJobState = {
  from: string;
  photoRef: string | null;
  /** The job this message is. Missing only in a conversation last used before step 25. */
  correlationId?: string;
};

export const SliceJobDoc = defineDoc<SliceJobState>({
  kind: "app.slice-job",
  version: 1,
  scope: "session",
  initial: () => ({ from: "", photoRef: null }),
  checkpointWhen: () => false,
});
