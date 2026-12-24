import type { DsorPort, FakeHook, PortSetup } from "../../src/dsor/port.ts";
import type { CompanyStatus, Role } from "../../src/dsor/types.ts";
import type { Door } from "../../src/dsor/door.ts";
import type { ApprovalSigner } from "../../src/approvals/link.ts";
import type { AdmittedRules } from "../../src/ksor/rules.ts";

export type ContractClock = {
  now(): number;
  advance(ms: number): void;
};

export type ContractHarness = {
  port: DsorPort;
  door: Door;
  signer: ApprovalSigner;
  rules: AdmittedRules;
  clock: ContractClock;
  seed(setup: PortSetup): Promise<void>;
  setMembership(companyId: string, subject: string, patch: { role?: Role; status?: "active" | "revoked"; shopIds?: string[] }): Promise<void>;
  setCompanyStatus(companyId: string, status: CompanyStatus): Promise<void>;
  setHook(companyId: string, hook: FakeHook | null): void;
  tamperAudit(companyId: string, seq: number): Promise<void>;
  cleanup(): Promise<void>;
};

export type ContractFactory = {
  name: string;
  create(): Promise<ContractHarness>;
};
