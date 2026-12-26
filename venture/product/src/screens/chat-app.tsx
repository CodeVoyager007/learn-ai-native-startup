/** The bill screen inside Claude, ChatGPT and other AI apps. Standard MCP Apps API only: every click is a tool call through the host. */
import { useApp, useHostStyles, type App } from "@modelcontextprotocol/ext-apps/react";
import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { Counts, Marks, ReviewLine } from "../review/lines.ts";
import { BillReview, type BillHead } from "./bill-review.tsx";

type Review = BillHead & { itemId: string; canMark: boolean; totalLines: number; nextOffset: number | null; counts: Counts; jobStatus?: string | null; lines: ReviewLine[] };
type Result = Awaited<ReturnType<App["callServerTool"]>>;

const FAILED = "That did not reach our server, so nothing was saved. Try again.";
const textOf = (result: Result) => result.content?.find((c) => c.type === "text")?.text ?? FAILED;

function Screen() {
  const [review, setReview] = useState<Review | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const working = useRef(false);

  const { app, error } = useApp({
    appInfo: { name: "expiry-bill-review", version: "1.0.0" },
    capabilities: {},
    onAppCreated: (created) => {
      created.ontoolresult = (result) => {
        if (result.isError || !result.structuredContent) setMessage(textOf(result as Result));
        else setReview(result.structuredContent as unknown as Review);
      };
    },
  });
  useHostStyles(app, app?.getHostContext());

  /** One call at a time. The screen changes only after the server has answered. */
  const ask = async (name: string, args: Record<string, unknown>, then: (data: Record<string, unknown>) => void | Promise<void>) => {
    if (app === null || working.current) return;
    working.current = true;
    setBusy(true);
    setMessage("Working…");
    try {
      const result = await app.callServerTool({ name, arguments: args });
      if (result.isError || !result.structuredContent) return setMessage(textOf(result));
      setMessage("");
      await then(result.structuredContent as Record<string, unknown>);
    } catch {
      setMessage(FAILED);
    } finally {
      working.current = false;
      setBusy(false);
    }
  };

  if (error) return <p role="alert">This screen could not start. Ask for the bill's lines as text instead.</p>;
  if (review === null) return <p role="status">{message || "Loading the bill…"}</p>;
  const { itemId } = review;
  return (
    <BillReview
      bill={review} lines={review.lines} counts={review.counts} totalLines={review.totalLines} message={message}
      mode={{
        kind: "chat", canMark: review.canMark, busy, jobStatus: review.jobStatus ?? null,
        onMark: (lineNo, mark) => void ask("save_bill_line_mark", { itemId, lineNo, mark }, (data) => {
          const marks = data.marks as Marks;
          setReview((r) => r && { ...r, counts: data.counts as Counts, lines: r.lines.map((l) => ({ ...l, mark: marks[l.lineNo] ?? null })) });
          setMessage(`Line ${lineNo}: ${marks[lineNo] ?? "mark removed"}. Nothing is approved yet.`);
        }),
        onMore: review.nextOffset === null ? null : () => void ask("review_waiting_bill", { itemId, offset: review.nextOffset }, (data) => {
          const next = data as unknown as Review;
          setReview((r) => r && { ...next, lines: [...r.lines, ...next.lines.filter((l) => !r.lines.some((have) => have.lineNo === l.lineNo))] });
        }),
        onOpenPage: () => void ask("get_approval_link", { itemId }, async (data) => {
          const url = String(data.approvalLink);
          const opened = await app!.openLink({ url }).catch(() => ({ isError: true }));
          setMessage(opened.isError ? `Your AI app did not open the page. Copy this address into your browser: ${url}` : "Correct and approve on the signed page. Nothing is approved yet.");
        }),
      }}
    />
  );
}

createRoot(document.getElementById("root")!).render(<Screen />);
