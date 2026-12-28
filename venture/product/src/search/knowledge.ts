/** Our approved rules, cut the same way as a shop's documents. Only rules the ksor build admitted ever get here. */
import type { AdmittedRules } from "../ksor/rules.ts";
import { embeddable, passagesOf, type Passage } from "./passages.ts";

export type KnowledgePassage = Passage & { document: string; title: string; version: string; embed: string };

/** Where a rule came from, and its made-up worked example, stay with the rule. Neither is an answer to a shop's question. */
const ABOUT_THE_RULE = /^(Source|Example)/;

export const knowledgePassages = (rules: AdmittedRules): KnowledgePassage[] =>
  rules.documents().flatMap(({ path, title, content, sha256 }) =>
    passagesOf(content).filter(({ heading }) => !ABOUT_THE_RULE.test(heading))
      .map((passage) => ({ ...passage, document: path, title, version: sha256.slice(0, 12), embed: embeddable(title, passage) })));
