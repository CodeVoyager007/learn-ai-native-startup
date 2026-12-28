// Step 31: how much a filter finds (recall), and how much of what it marks is really personal (precision).
//   node evals/privacy/measure.mjs                               our own rules
//   node evals/privacy/measure.mjs http://127.0.0.1:8791         also OpenAI's Privacy Filter, and both together
// The filter must be running: privacy-filter/README.md. A detector is a function: text in, a list of { start, end, label } out.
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
      const count = (labels[span.label] ??= { found: 0, partly: 0, of: 0 });
      count.of += 1;
      // Every letter must be covered: half a phone number is still a phone number.
      const covered = Array.from({ length: span.end - span.start }, (_, i) => span.start + i).every((at) => found.some((mark) => at >= mark.start && at < mark.end));
      if (covered) count.found += 1;
      else {
        const partly = found.some((mark) => overlaps(mark, span));
        if (partly) count.partly += 1;
        misses.push({ kind, label: span.label, partly });
      }
    }
  }
  return { texts: TEXTS.length, labels, precision: { good, of: marks }, misses, falseMarks };
}

export function report(name, { texts, labels, precision, misses, falseMarks }) {
  const byKind = Map.groupBy(misses, ({ kind, label, partly }) => `${label}, ${kind}${partly ? ", only partly found" : ""}`);
  const wrong = Map.groupBy(falseMarks, ({ kind }) => kind);
  return [
    `## ${name}`, "", `${texts} made-up texts.`, "", "| Kind | Found whole | Only partly | Missed |", "| --- | --- | --- | --- |",
    ...Object.entries(labels).map(([label, { found, partly, of }]) => `| ${label} | ${found} of ${of} | ${partly} | ${of - found - partly} |`), "",
    `Of ${precision.of} marks, ${precision.good} were on something personal and ${precision.of - precision.good} were mistakes.`, "",
    "Not found whole:", ...[...byKind].map(([kind, list]) => `- ${kind}: ${list.length}`), "",
    "Marked by mistake:", ...(falseMarks.length === 0 ? ["- nothing"] : [...wrong].map(([kind, list]) => `- ${kind}: ${list.map(({ marked }) => `"${marked}"`).join(", ")}`)), "",
  ].join("\n");
}

if (import.meta.main) {
  const rules = async (text) => findPersonal(text);
  console.log(report("Our own rules", await measure(rules)));
  const address = process.argv[2];
  if (address !== undefined) {
    const answers = new Map();
    const times = [];
    let unplaced = 0;
    let memoryMb = 0;
    for (const { text } of TEXTS) {
      const response = await fetch(address, { method: "POST", body: JSON.stringify({ text }) });
      if (!response.ok) throw new Error(`the filter answered ${response.status}`);
      const answer = await response.json();
      answers.set(text, answer.spans);
      times.push(answer.ms);
      unplaced += answer.unplaced;
      memoryMb = Math.max(memoryMb, answer.memoryMb);
    }
    const filter = async (text) => answers.get(text);
    console.log(report("OpenAI's Privacy Filter", await measure(filter)));
    console.log(report("Both together", await measure(async (text) => [...findPersonal(text), ...answers.get(text)])));
    times.sort((x, y) => x - y);
    const letters = TEXTS.reduce((sum, { text }) => sum + text.length, 0);
    console.log(`The filter on this computer: middle time ${times[times.length >> 1]} ms, slowest ${times.at(-1)} ms, ${letters} letters in ${times.reduce((x, y) => x + y, 0)} ms, ${memoryMb} MB of memory. ${unplaced} marks could not be placed in the text.`);
  }
}
