// The made-up shops' documents, our approved rules and the questions, as the app would cut and number them.
import { readFileSync } from "node:fs";
import { ADMITTED_RULES_BUNDLE } from "../../src/ksor/admitted-rules.generated.ts";
import { loadAdmittedRules } from "../../src/ksor/rules.ts";
import { withoutPersonal } from "../../src/platform/context.ts";
import { knowledgePassages } from "../../src/search/knowledge.ts";
import { embeddable, passagesOf } from "../../src/search/passages.ts";

const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
export const QUESTIONS = read("../retrieval.jsonl").trim().split("\n").map((line) => JSON.parse(line));
export const SHOPS = Object.fromEntries(Object.entries({
  alpha: ["distributor-return-policy.md", "shop-rules.md"], bravo: ["distributor-terms.md", "shop-rules.md"],
}).map(([shop, names]) => [shop, names.map((title) => ({ title, content: read(`${shop}/${title}`) }))]));
export const shopPassages = (shop) => SHOPS[shop].flatMap(({ title, content }) =>
  passagesOf(withoutPersonal(content)).map((passage) => ({ document: title, ...passage, embed: embeddable(title, passage) })));
export const RULES = knowledgePassages(await loadAdmittedRules(ADMITTED_RULES_BUNDLE));
