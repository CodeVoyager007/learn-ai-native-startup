/** In-memory UsageStore for tests. down makes every write fail, as when the database can't be reached. */
import { assertOwnRows, type UsageRow, type UsageStore } from "../src/usage.ts";

export class MemoryUsageStore implements UsageStore {
  rows: UsageRow[] = [];
  down = false;
  async add(companyId: string, rows: readonly UsageRow[]) {
    assertOwnRows(companyId, rows);
    if (this.down) throw new Error("made-up: the database is down");
    for (const row of rows) if (!this.rows.some((r) => r.companyId === companyId && r.usageId === row.usageId)) this.rows.push({ ...row });
  }
  async list(companyId: string) {
    return this.rows.filter((r) => r.companyId === companyId);
  }
}
