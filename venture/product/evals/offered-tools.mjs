// The tools exactly as an AI app's model sees them, and a fingerprint of them, so a recorded eval
// can be tied to the texts it was run on.
import { INSTRUCTIONS } from "../src/mcp/instructions.ts";
import { asOffered } from "../src/mcp/confirm.ts";
import { MCP_TOOLS } from "../src/tools/index.ts";
import { parametersOf } from "../src/tools/shared.ts";

// AI apps hide the screen's own tools from the model.
export const OFFERED_TOOLS = MCP_TOOLS.filter((tool) => tool.ui?.visibility?.includes("model") ?? true)
  .map((tool) => ({ ...tool, ...asOffered(tool) }))
  .map((tool) => ({ name: tool.name, description: tool.description, parameters: parametersOf(tool) }));

export async function fingerprintOf(tools = OFFERED_TOOLS) {
  const text = JSON.stringify({ instructions: INSTRUCTIONS, tools });
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
