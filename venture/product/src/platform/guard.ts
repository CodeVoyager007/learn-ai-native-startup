/** Puts a worker's role contract around its tools. A tool outside the contract can't even be registered. */
import { withoutPersonal } from "./context.ts";
import { requireTool, type WorkerId } from "./workers.ts";

type Output = { type: string; text?: string };
type AnyTool = { name: string; execute(...given: never[]): Promise<{ output?: unknown }> };

export function underContract<T extends AnyTool>(worker: WorkerId, tool: T): T {
  requireTool(worker, tool.name);
  return {
    ...tool,
    execute: async (...given: never[]) => {
      requireTool(worker, tool.name);
      const result = await tool.execute(...given);
      if (!Array.isArray(result.output)) return result;
      // What a tool answers goes to the model too.
      const output = (result.output as Output[]).map((part) => (part.text === undefined ? part : { ...part, text: withoutPersonal(part.text) }));
      return { ...result, output };
    },
  };
}
