/** Google or Meta may never answer. Each call gives up, so one stuck call cannot hold a shop's chat. No network is used. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { createGeminiPhotoReader } from "../src/slice/gemini.ts";
import { graphSender, SendRefused } from "../src/whatsapp/graph.ts";

const photo = { bytes: new Uint8Array([1, 2, 3]), mime: "image/png" };
const sender = () => graphSender({ accessToken: "made-up", phoneNumberId: "made-up", timeoutMs: 20 });

/** A service that takes the call and never answers. It stops only when the caller gives up. */
function neverAnswers() {
  return vi.spyOn(globalThis, "fetch").mockImplementation((_url, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
  }));
}

describe("an outside service that never answers", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    ["reading a bill photo", () => createGeminiPhotoReader("made-up", 20)(photo)],
    ["sending a WhatsApp message", () => sender().sendText("made-up", "hello")],
    ["fetching a WhatsApp photo", () => sender().fetchMedia("made-up")],
  ])("%s gives up after its time limit", async (_what, call) => {
    neverAnswers();
    const error = await call().then(() => null, (reason: unknown) => reason);
    expect(error).toMatchObject({ name: "TimeoutError" });
    // Meta may have sent it, so it is not a refusal: the caller marks it unknown and never sends it twice.
    expect(error).not.toBeInstanceOf(SendRefused);
  }, 2000);
});
