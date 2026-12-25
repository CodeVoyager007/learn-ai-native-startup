/**
 * Tool read_bill_photo: returns the recorded photo read for the photo attached
 * to the current message. No model or network call happens here.
 */
import { defineTool } from "@earendil-works/pi-durable";
import { obj } from "@earendil-works/pi-schema";
import { toRecordedBillRead } from "../slice/photo-reader.ts";
import type { SliceHost } from "../slice/host.ts";
import { SliceJobDoc } from "../slice/state.ts";

export const READ_BILL_PHOTO_TOOL_NAME = "read_bill_photo";

export function createReadBillPhotoTool(host: SliceHost) {
  return defineTool({
    name: READ_BILL_PHOTO_TOOL_NAME,
    description: "Read the distributor bill photo attached to this message. Returns the fields the photo reader could read and marks any field it is unsure about.",
    parameters: obj({}),
    replay: "safe",
    execute: async (_args, api, context) => {
      const job = await api.snapshot(SliceJobDoc, context);
      if (job === undefined || job.from === "") {
        throw new Error("No runtime job context for read_bill_photo");
      }
      const recorded =
        job.photoRef !== null && job.photoRef !== ""
          ? await host.config.readPhoto(job.photoRef)
          : undefined;
      const read = toRecordedBillRead(recorded ?? { is_bill: false, lines: [] });
      return {
        output: [{ type: "text", text: JSON.stringify(read) }],
      };
    },
  });
}
