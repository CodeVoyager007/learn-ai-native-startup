import { defineRunStoreContract } from "./contract/run-store-contract.ts";
import { MemoryRunStore } from "./step19-memory-store.ts";

defineRunStoreContract("memory", async () => {
  const store = new MemoryRunStore();
  return {
    store,
    seedCompany: async (companyId, shopId, ownerSubject) => store.seedCompany(companyId, [{ shopId, ownerSubject }]),
    cleanup: async () => store.reset(),
  };
});
