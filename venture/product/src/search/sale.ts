/**
 * Selling and expiry: a fixed rule in code, never the AI's judgment (the founder's decision, 28 December 2026).
 * The shop's own rule comes first and the law is the minimum. Without a shop rule, a pharmacist or the drug inspector
 * is asked. "A customer's health matters more than one sale."
 */
import { RULE1_DOCUMENT } from "../ksor/rules.ts";
import { karachiDate } from "../expiry-run/schedule.ts";
import type { Found } from "./search.ts";

/** English, and how it is typed in Roman Urdu and Urdu, because on WhatsApp code reads the words before any AI does. */
const SELLING = /\b(bech\w*|farokht|sell|sells|selling|sold|resell|sale|sales|dispens\w*|hand(ing)? (it )?(out|over)|give (it )?to (a |the |my )?(customer|patient)s?)\b|بیچ|فروخت/i;
const EXPIRY = /\b(expir\w*|xpir\w*|out[- ]of[- ]date|past (its|the) date|after (its|the) date|use[- ]by|best[- ]before|old (medicine|stock|tablets?|syrups?))\b|ایکسپائر|میعاد/i;
/** A line of the shop's that is about selling, not about sending goods back. */
const ABOUT_SELLING = /\b(sell|selling|sold|sale|shelf|shelves|customers?)\b/i;
const ABOUT_TIME = /\b(expir\w*|days?|weeks?|months?|dates?)\b/i;
/** About the stock's value, or what to sell first. Asking whether it may be sold is never one of these. */
const ABOUT_STOCK = /\b(lose|loss|at risk|worth|value|nuqsan|sell first|pehle bech\w*)\b/i;
const MAY_I = /\b(can|may|could) (i|we|you|my \w+)( still| even)? (sell|give|dispense|hand)|\b(legal|allowed|safe|fine|ok|okay|theek|sakt[aei])\b/i;

/** What the shop's documents are searched for, whatever words the person used. So a clever question can't miss the rule. */
export const SALE_QUESTION = "When must a medicine be taken off the shelf and no longer sold before its expiry date?";

export const LAW = { source: "rule" as const, document: RULE1_DOCUMENT, heading: "The rule" };
export type SaleRule = "shop rule first" | "no shop rule";

export const asksAboutSale = (question: string) =>
  SELLING.test(question) && EXPIRY.test(question) && (MAY_I.test(question) || !ABOUT_STOCK.test(question));

const isLaw = (line: Found) => line.source === LAW.source && line.document === LAW.document;
const isShopRule = (line: Found) => line.source === "shop" && line.match === "found" && ABOUT_SELLING.test(line.text) && ABOUT_TIME.test(line.text);

const quoted = ({ document, line, text }: Found) => `"${text}" (${document}, line ${line})`;
const dated = (line: Found) => (line.addedAt === undefined ? quoted(line) : `${quoted(line)}, ${line.appliesFrom ? `applies from ${line.appliesFrom}` : `added on ${karachiDate(line.addedAt)}`}`);

/** The whole answer on WhatsApp, written here and not by an AI. It never says that selling is fine. */
export function saleReply({ found, sale }: { found: readonly Found[]; sale: SaleRule }): string {
  const rules = found.filter(isShopRule);
  const several = new Set(rules.map(({ document }) => document)).size > 1;
  const law = found.filter(isLaw).slice(0, 1).map(quoted);
  const minimum = law.length === 0 ? [] : [`The law is only the minimum: ${law[0]}`];
  return sale === "shop rule first"
    ? [`Your shop's own rule comes first: ${rules.map(several ? dated : quoted).join("; ")}`,
        ...(several ? ["If these disagree, the newer one probably applies. Ask the owner."] : []), ...minimum, "Follow your shop's rule. If you are not sure, ask the owner or a pharmacist.",
        "Pehle apni dukaan ka rule follow karein. Qanoon sirf kam se kam hadd hai."].join("\n\n")
    : ["Your shop has no rule of its own about this in the app.", ...minimum, "Ask a pharmacist or the drug inspector before you sell it.",
        "Bechne se pehle pharmacist ya drug inspector se poochein."].join("\n\n");
}

/** The shop's rule, then the law, then the rest. The law is always there. */
export function inSaleOrder(found: readonly Found[], law: readonly Found[]): { found: Found[]; sale: SaleRule } {
  const shop = found.filter(isShopRule);
  const lawLines = [...found.filter(isLaw), ...law.filter((line) => !found.some((f) => isLaw(f) && f.line === line.line))].sort((x, y) => x.line - y.line);
  const rest = found.filter((line) => !isShopRule(line) && !isLaw(line));
  return { found: [...shop, ...lawLines, ...rest], sale: shop.length > 0 ? "shop rule first" : "no shop rule" };
}
