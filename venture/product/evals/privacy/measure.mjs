// Step 31: how much a filter finds (recall), and how much of what it marks is really personal (precision).
//   node evals/privacy/measure.mjs
// Today it measures our own rules only. A detector is a function: text in, a list of { start, end, label } out.
import { findPersonal } from "../../src/platform/context.ts";
import { TEXTS } from "./texts.mjs";

const overlaps = (x, y) => x.start < y.end && y.start < x.end;

export async function measure(detect) {
  const labels = {};
  const misses = [];
  const falseMarks = [];
  let marks = 0;
  let good = 0;
  for (const { kind, text, spans } of TEXTS) {
    const found = await detect(text);
    marks += found.length;
    for (const mark of found) {
      if (spans.some((span) => overlaps(mark, span))) good += 1;
      else falseMarks.push({ kind, marked: text.slice(mark.start, mark.end) });
    }
    for (const span of spans) {
      const count = (labels[span.label] ??= { found: 0, of: 0 });
      count.of += 1;
      // Every letter must be covered: half a phone number is still a phone number.
      const covered = Array.from({ length: span.end - span.start }, (_, i) => span.start + i).every((at) => found.some((mark) => at >= mark.start && at < mark.end));
      if (covered) count.found += 1;
      else misses.push({ kind, label: span.label });
    }
  }
  return { texts: TEXTS.length, labels, precision: { good, of: marks }, misses, falseMarks };
}

export function report(name, { texts, labels, precision, misses, falseMarks }) {
  const byKind = Map.groupBy(misses, ({ kind, label }) => `${label}, ${kind}`);
  return [
    `## ${name}`, "", `${texts} made-up texts.`, "", "| Kind | Found |", "| --- | --- |",
    ...Object.entries(labels).map(([label, { found, of }]) => `| ${label} | ${found} of ${of} |`), "",
    `Of ${precision.of} marks, ${precision.good} were really personal.`, "",
    "Missed:", ...[...byKind].map(([kind, list]) => `- ${kind}: ${list.length}`), "",
    "Marked by mistake:", ...(falseMarks.length === 0 ? ["- nothing"] : falseMarks.map(({ kind, marked }) => `- "${marked}" (${kind})`)), "",
  ].join("\n");
}

if (import.meta.main) console.log(report("Our own rules", await measure(async (text) => findPersonal(text))));
