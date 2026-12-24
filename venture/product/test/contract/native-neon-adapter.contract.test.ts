import { env } from "cloudflare:test";
import { describe } from "vitest";
import { defineDoorContract } from "./dsor-contract.ts";
import { defineCrossTenantSuite } from "./cross-tenant.ts";
import { createNativeNeonContractHarness } from "./native-neon-harness.ts";
import type { ContractFactory } from "./harness-types.ts";

function resolveDatabaseUrl(): string | undefined {
  const fromBindings = (env as unknown as { DATABASE_URL?: unknown }).DATABASE_URL;
  if (typeof fromBindings === "string" && fromBindings.length > 0) return fromBindings;
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const fromProcess = proc?.env?.DATABASE_URL;
  return typeof fromProcess === "string" && fromProcess.length > 0 ? fromProcess : undefined;
}

const connectionString = resolveDatabaseUrl();
const hasDatabase = connectionString !== undefined;

const nativeNeonFactory: ContractFactory = {
  name: "native neon adapter",
  create: () => createNativeNeonContractHarness(connectionString as string),
};

describe.skipIf(!hasDatabase)("native neon contract suites", () => {
  defineDoorContract(nativeNeonFactory);
  defineCrossTenantSuite(nativeNeonFactory);
});
