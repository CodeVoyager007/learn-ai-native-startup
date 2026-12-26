/** Puts the same bill screen on the signed approval page. The page's own script calls showBill(). */
import { createRoot } from "react-dom/client";
import { countsOf, reviewLines, type Marks, type ReadLine } from "../review/lines.ts";
import { BillReview, type BillHead, type Decision } from "./bill-review.tsx";

export function showBill(
  where: HTMLElement,
  { bill, marks, onDecide }: { bill: BillHead & { lines: ReadLine[] }; marks: Marks; onDecide(decision: Decision): Promise<void> },
): void {
  const lines = reviewLines(bill.lines, marks);
  const root = document.createElement("div");
  where.replaceChildren(root);
  createRoot(root).render(
    <BillReview bill={bill} lines={lines} counts={countsOf(lines)} totalLines={lines.length} message="" mode={{ kind: "sign", onDecide }} />,
  );
}
