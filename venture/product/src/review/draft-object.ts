/**
 * One person's half-finished checks of waiting bills, so they can stop in Claude and go on in ChatGPT.
 * One object per company and person, named from the verified sign-in and never from tool input.
 * It holds item IDs, line numbers and marks only: no bill contents, and nothing that approves.
 */
import { DurableObject } from "cloudflare:workers";
import { thingsIn, wipeAll } from "../deletion/wipe.ts";
import type { Mark, Marks } from "./lines.ts";

const BILL = "bill:";
const KEEP_MS = 30 * 24 * 60 * 60 * 1000;

type Saved = { at: number; marks: Marks };

export class BillReviewDraft extends DurableObject<Cloudflare.Env> {
  async marksOf(itemId: string): Promise<Marks> {
    return (await this.ctx.storage.get<Saved>(BILL + itemId))?.marks ?? {};
  }

  async mark(itemId: string, lineNo: number, mark: Mark | null): Promise<Marks> {
    const { storage } = this.ctx;
    const marks = await this.marksOf(itemId);
    if (mark === null) delete marks[lineNo];
    else marks[lineNo] = mark;
    await storage.put<Saved>(BILL + itemId, { at: Date.now(), marks });
    if ((await storage.getAlarm()) === null) await storage.setAlarm(Date.now() + KEEP_MS);
    return marks;
  }

  async forget(itemId: string): Promise<void> {
    await this.ctx.storage.delete(BILL + itemId);
  }

  wipe(): Promise<number> {
    return wipeAll(this.ctx.storage);
  }

  holds(): Promise<number> {
    return thingsIn(this.ctx.storage);
  }

  /** Forgets checks nobody has touched for 30 days. */
  override async alarm(): Promise<void> {
    const { storage } = this.ctx;
    const saved = await storage.list<Saved>({ prefix: BILL });
    const old = [...saved].filter(([, s]) => s.at + KEEP_MS <= Date.now()).map(([key]) => key);
    for (const key of old) await storage.delete(key);
    const left = [...saved].filter(([key]) => !old.includes(key)).map(([, s]) => s.at);
    if (left.length > 0) await storage.setAlarm(Math.min(...left) + KEEP_MS);
  }
}
