import type { RuleCitation } from "../dsor/types.ts";

export const RULE1_DOCUMENT = "rules/01-expired-medicines-removed-from-saleable-stock.md";
export const RULE1_CONTROL = "expired-medicines-not-for-sale";

export type AdmittedRuleDocument = {
  path: string;
  title: string;
  status: string;
  admitted: string[];
  approval: { by: string; at: string } | null;
  sha256: string;
  content: string;
};

export type AdmittedRulesBundle = {
  buildId: string;
  ksorVersion: string;
  asOf: string;
  documents: AdmittedRuleDocument[];
};

export type AdmittedRules = {
  documents(): AdmittedRuleDocument[];
  rule1(): RuleCitation | null;
  list(): RuleCitation[];
};

export class RuleAdmissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RuleAdmissionError";
  }
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function citationOf(doc: AdmittedRuleDocument, bundle: AdmittedRulesBundle): RuleCitation {
  const citation: RuleCitation = {
    document: doc.path,
    title: doc.title,
    ksorVersion: bundle.ksorVersion,
    buildId: bundle.buildId,
    sha256: doc.sha256,
    approval: doc.approval,
  };
  if (doc.path === RULE1_DOCUMENT) citation.control = RULE1_CONTROL;
  return citation;
}

/**
 * Loads only rules the ksor build admitted: stable, admitted for public use,
 * and approved by an actor recorded as a human. Every document's content must
 * still match the hash recorded at build time, or loading fails closed.
 */
export async function loadAdmittedRules(bundle: AdmittedRulesBundle): Promise<AdmittedRules> {
  const admittedDocs: AdmittedRuleDocument[] = [];
  const seen = new Set<string>();
  for (const doc of bundle.documents) {
    const actual = await sha256Hex(doc.content);
    if (actual !== doc.sha256) {
      throw new RuleAdmissionError(
        `KSoR document ${doc.path} does not match its recorded hash (expected ${doc.sha256}, got ${actual})`,
      );
    }
    if (doc.status !== "stable") continue;
    if (!doc.admitted.includes("public")) continue;
    if (doc.approval === null || !doc.approval.by.startsWith("human:")) continue;
    if (seen.has(doc.path)) continue;
    seen.add(doc.path);
    admittedDocs.push(doc);
  }

  const citations = admittedDocs.map((doc) => citationOf(doc, bundle));
  return {
    documents: () => admittedDocs,
    list: () => citations,
    rule1: () => citations.find((c) => c.document === RULE1_DOCUMENT) ?? null,
  };
}
