// Switches one of our workers on or off for every shop. A worker that is off gets no new work.
//   node --env-file=.dev.vars scripts/worker.mjs list
//   node --env-file=.dev.vars scripts/worker.mjs suspend chat-assistant "why, without names"
//   resume undoes suspend. retire can't be undone here.
import { neon } from "@neondatabase/serverless";
import { WORKERS } from "../src/platform/workers.ts";

const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL is not set");
const sql = neon(DATABASE_URL);
const [, , action, worker, reason] = process.argv;
const TO = { suspend: "suspended", resume: "active", retire: "retired" };

if (action !== "list") {
  if (!Object.hasOwn(TO, action ?? "")) throw new Error("say list, suspend, resume or retire");
  if (!Object.hasOwn(WORKERS, worker ?? "")) throw new Error(`say which worker: ${Object.keys(WORKERS).join(" or ")}`);
  if (!reason?.trim()) throw new Error("say why");
  const changed = await sql.query(
    "update worker_states set status = $2, reason = $3, changed_at = now() where worker_id = $1 and status <> 'retired' returning 1", [worker, TO[action], reason.trim().slice(0, 200)]);
  if (changed.length === 0) throw new Error("nothing changed: that worker is retired or was never registered");
}
for (const row of await sql.query("select worker_id, status, reason, changed_at from worker_states order by worker_id")) {
  console.log(`${row.worker_id} v${WORKERS[row.worker_id]?.version ?? "?"}: ${row.status}, since ${new Date(row.changed_at).toISOString().slice(0, 16)} UTC (${row.reason})`);
}
