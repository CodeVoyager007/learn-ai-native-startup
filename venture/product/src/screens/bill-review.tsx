/**
 * The one bill screen. In Claude and ChatGPT it accepts or flags lines; on the signed page the same
 * component corrects and approves. Everything from the bill is rendered as text by React.
 */
import { useId, useState, type FormEvent } from "react";
import { FIELD_NAMES, FIELDS, type Counts, type Field, type Mark, type ReviewLine } from "../review/lines.ts";

export type BillHead = { distributor: string | null; invoiceNumber: string | null; billDate: string | null; totalPkr?: string | null };
export type EditedLine = { lineNo: number; medicine: string; batch: string; expiry: string; quantity: number; unitPricePkr: string };
export type Decision = { decision: "approve"; lines: EditedLine[] } | { decision: "reject" };

type Chat = {
  kind: "chat";
  canMark: boolean;
  busy: boolean;
  onMark(lineNo: number, mark: "accept" | "flag" | "clear"): void;
  onOpenPage(): void;
  /** Null when every line is already here. */
  onMore: (() => void) | null;
  /** How the monthly expiry run is going, or null when there is nothing to say. */
  jobStatus: string | null;
};
type Sign = { kind: "sign"; onDecide(decision: Decision): Promise<void> };
type Props = { bill: BillHead; lines: ReviewLine[]; counts: Counts; totalLines: number; message: string; mode: Chat | Sign };

const LABELS: Record<Field, string> = { medicine: "Medicine", batch: "Batch", expiry: "Expiry", quantity: "Quantity", unitPricePkr: "Price of one (Rs)" };
const MARKED: Record<Mark, string> = { accepted: "You accepted this line", flagged: "You flagged this line" };
const nameOf = (line: ReviewLine) => `line ${line.lineNo}, ${line.medicine ?? "medicine not read"}`;
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

function Values({ line }: { line: ReviewLine }) {
  return (
    <dl>
      {FIELDS.map((field) => (
        <div key={field} className={line.doubtful.includes(field) ? "check" : undefined}>
          <dt>{LABELS[field]}{line.doubtful.includes(field) ? " (please check)" : ""}</dt>
          <dd>{line[field] ?? "Not read"}</dd>
        </div>
      ))}
    </dl>
  );
}

function Inputs({ line }: { line: ReviewLine }) {
  const type = { medicine: "text", batch: "text", expiry: "date", quantity: "number", unitPricePkr: "text" } as const;
  return (
    <div className="fields">
      {FIELDS.map((field) => (
        <label key={field} className={line.doubtful.includes(field) ? "check" : undefined}>
          {LABELS[field]}{line.doubtful.includes(field) ? " (please check)" : ""}
          <input name={`${line.lineNo}:${field}`} type={type[field]} defaultValue={line[field] ?? ""} />
        </label>
      ))}
    </div>
  );
}

function Line({ line, mode }: { line: ReviewLine; mode: Chat | Sign }) {
  const title = useId();
  const button = (mark: Mark, word: "Accept" | "Flag", chat: Chat) => (
    <button
      type="button" aria-pressed={line.mark === mark} aria-label={`${word} ${nameOf(line)}`} aria-disabled={chat.busy}
      onClick={() => !chat.busy && chat.onMark(line.lineNo, line.mark === mark ? "clear" : (word.toLowerCase() as "accept" | "flag"))}
    >
      {word}
    </button>
  );
  return (
    <li className={line.doubtful.length > 0 ? "line doubtful" : "line"} aria-labelledby={title}>
      <h3 id={title}>
        Line {line.lineNo}
        {line.doubtful.length > 0 && <span className="tag">Doubtful: check the {line.doubtful.map((f) => FIELD_NAMES[f]).join(", ")}</span>}
      </h3>
      {mode.kind === "sign" ? <Inputs line={line} /> : <Values line={line} />}
      {line.mark !== null && <p className={`mark ${line.mark}`}>{MARKED[line.mark]}{mode.kind === "sign" ? " in the chat" : ""}</p>}
      {mode.kind === "chat" && mode.canMark && <div className="buttons">{button("accepted", "Accept", mode)}{button("flagged", "Flag", mode)}</div>}
    </li>
  );
}

export function BillReview({ bill, lines, counts, totalLines, message, mode }: Props) {
  const [deciding, setDeciding] = useState(false);
  const [problem, setProblem] = useState("");

  const decide = async (decision: Decision) => {
    if (mode.kind !== "sign" || deciding) return;
    setDeciding(true);
    setProblem("");
    try {
      await mode.onDecide(decision);
    } catch (error) {
      setProblem(error instanceof Error ? error.message : "That did not work.");
    } finally {
      setDeciding(false);
    }
  };
  const approve = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (line: ReviewLine, field: Field) => String(form.get(`${line.lineNo}:${field}`) ?? "");
    void decide({
      decision: "approve",
      lines: [...lines].sort((a, b) => a.lineNo - b.lineNo).map((line) => ({
        lineNo: line.lineNo, medicine: read(line, "medicine"), batch: read(line, "batch"), expiry: read(line, "expiry"),
        quantity: Number(read(line, "quantity")), unitPricePkr: read(line, "unitPricePkr"),
      })),
    });
  };

  const list = <ul className="lines">{lines.map((line) => <Line key={line.lineNo} line={line} mode={mode} />)}</ul>;
  return (
    <section className="bill-review" aria-label="Check the bill">
      <h2>{bill.distributor ?? "Distributor not read"}</h2>
      <p>Bill {bill.invoiceNumber ?? "number not read"}, {bill.billDate ?? "date not read"}{bill.totalPkr ? `, lines add up to Rs ${bill.totalPkr}` : ""}</p>
      <p className="counts">
        {plural(totalLines, "line")}, {counts.doubtful} doubtful.{" "}
        {mode.kind === "chat" ? <strong>{counts.unchecked} not checked yet, {counts.flagged} flagged.</strong> : counts.flagged > 0 && <strong>You flagged {counts.flagged} in the chat.</strong>}
      </p>
      {mode.kind === "chat" ? (
        <>
          <p>{mode.canMark ? "Compare every line with the paper bill. Nothing is approved here." : "You sent this bill, so you can only read it. The shop's owner checks and approves it."}</p>
          {mode.jobStatus && <p className="job"><strong>Monthly expiry run:</strong> {mode.jobStatus}</p>}
          {list}
          {mode.onMore && <button type="button" onClick={mode.onMore} aria-disabled={mode.busy}>Show more lines ({totalLines - lines.length} left)</button>}
          <p role="status" className="status">{message}</p>
          {mode.canMark && <button type="button" className="main" aria-disabled={mode.busy} onClick={() => !mode.busy && mode.onOpenPage()}>Open the signed page to correct or approve</button>}
        </>
      ) : (
        <form onSubmit={approve}>
          <p>Check every line against the paper bill. Nothing is recorded until you approve.</p>
          {list}
          <p role="status" className="status">{problem || message}</p>
          <div className="buttons">
            <button type="submit" className="main" aria-disabled={deciding}>Approve</button>
            <button type="button" aria-disabled={deciding} onClick={() => void decide({ decision: "reject" })}>Reject</button>
          </div>
        </form>
      )}
    </section>
  );
}
