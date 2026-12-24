import { defineDoorContract } from "./dsor-contract.ts";
import { defineCrossTenantSuite } from "./cross-tenant.ts";
import { createFakeContractHarness } from "./fake-harness.ts";
import type { ContractFactory } from "./harness-types.ts";

const fakeFactory: ContractFactory = {
  name: "fake adapter",
  create: createFakeContractHarness,
};

defineDoorContract(fakeFactory);
defineCrossTenantSuite(fakeFactory);
