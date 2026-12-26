/** Step 21: the WhatsApp worker and the connector use the same tool definitions, not copies. */
import { z } from "zod";
import { describe, expect, it } from "vitest";
import type { SliceHost } from "../../src/slice/host.ts";
import { createListExpiringStockTool } from "../../src/tools/list-expiring-stock.ts";
import { createProposeReturnTool } from "../../src/tools/propose-return.ts";
import { MCP_TOOLS } from "../../src/tools/index.ts";

describe("step 21 one tool layer, two callers", () => {
  it("gives the worker the same name, description and input as the connector", () => {
    const worker = [createListExpiringStockTool({} as SliceHost), createProposeReturnTool({} as SliceHost, {} as never)];
    for (const tool of worker) {
      const shared = MCP_TOOLS.find((t) => t.name === tool.name)!;
      expect(shared).toBeDefined();
      expect(tool.description).toBe(shared.description);
      expect(tool.parameters).toEqual(z.toJSONSchema(shared.input, { io: "input" }));
    }
  });
});
