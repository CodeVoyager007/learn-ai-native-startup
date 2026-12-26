/**
 * The run's records in Neon. The company is set for each transaction, so forced
 * row-level security covers every statement. Neon's HTTP driver sends a whole
 * transaction at once, so anything conditional is decided inside the SQL.
 */
import { neon } from "@neondatabase/serverless";
import { AS_LEDGER } from "../neon-roles.ts";
import type { RuleCitation } from "../dsor/types.ts";
import { toCaseRow, type CaseEntry, type StoredCaseRow } from "./case-file.ts";
import {
  assertOneCompany,
  type DeliveredEvent,
  type DraftTransition,
  type EventPosition,
  type OutboxEvent,
  type ReturnDraftRecord,
  type ReturnLine,
  type RunChange,
  type RunStore,
} from "./run-store.ts";
import { parseRunId } from "./workflow-id.ts";

type Row = Record<string, unknown>;
type Spec = { text: string; params: unknown[] };

const snake = (key: string) => key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
const toJsonRows = (rows: readonly object[]) =>
  JSON.stringify(rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [snake(key), value]))));

const RECORD_COLUMNS = `record_id text, matter_id text, company_id text, shop_id text, type text, kind text,
  origin text, data jsonb, supersedes_id text, occurred_at text, recorded_at double precision,
  ksor_versions jsonb, dsor_decision_id text, evidence_id text`;
const EVENT_COLUMNS = "event_id text, company_id text, type text, payload jsonb, created_at double precision";
const DRAFT_COLUMNS = `draft_id text, company_id text, shop_id text, run_id text, matter_id text, distributor text,
  lines jsonb, fingerprint text, as_of text, through_date text, version integer, status text, token_hash text,
  link_expires_at double precision, prepared_record_id text, created_at double precision, updated_at double precision`;
const names = (columns: string) => columns.split(",").map((column) => column.trim().split(/\s+/)[0]).join(", ");

const insertRecords = (param: string, gate = "") =>
  `insert into case_records (case_id, status, ${names(RECORD_COLUMNS)})
   select matter_id, 'active', ${names(RECORD_COLUMNS)}
     from jsonb_to_recordset(${param}::jsonb) as r(${RECORD_COLUMNS}) ${gate}
   on conflict (record_id) do nothing`;
const insertEvents = (param: string, gate = "") =>
  `insert into outbox (${names(EVENT_COLUMNS)})
   select ${names(EVENT_COLUMNS)} from jsonb_to_recordset(${param}::jsonb) as e(${EVENT_COLUMNS}) ${gate}
   on conflict (company_id, event_id) do nothing`;

function mapDraft(row: Row): ReturnDraftRecord {
  return {
    draftId: String(row.draft_id),
    companyId: String(row.company_id),
    shopId: String(row.shop_id),
    runId: String(row.run_id),
    matterId: String(row.matter_id),
    distributor: row.distributor as string | null,
    lines: row.lines as ReturnLine[],
    fingerprint: String(row.fingerprint),
    asOf: String(row.as_of),
    throughDate: String(row.through_date),
    version: Number(row.version),
    status: row.status as ReturnDraftRecord["status"],
    tokenHash: row.token_hash as string | null,
    linkExpiresAt: row.link_expires_at === null ? null : Number(row.link_expires_at),
    preparedRecordId: String(row.prepared_record_id),
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

export class NeonRunStore implements RunStore {
  readonly #sql: ReturnType<typeof neon>;

  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(setting: { name: string; value: string }, specs: Spec[]): Promise<Row[][]> {
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER),
      txn.query("select set_config($1::text, $2::text, true)", [setting.name, setting.value]),
      ...specs.map((spec) => txn.query(spec.text, spec.params)),
    ]);
    return results.slice(2) as unknown as Row[][];
  }

  #tenant(companyId: string, specs: Spec[]): Promise<Row[][]> {
    return this.#run({ name: "app.company_id", value: companyId }, specs);
  }

  async listActiveCompanies(): Promise<string[]> {
    const [rows] = await this.#run({ name: "app.scheduler", value: "expiry-return" }, [
      { text: "select company_id from companies where status = 'active' order by company_id", params: [] },
    ]);
    return rows.map((row) => String(row.company_id));
  }

  async listShops(companyId: string): Promise<Array<{ shopId: string; ownerSubject: string | null }>> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: `select s.shop_id,
                      (select m.subject from memberships m
                        where m.company_id = s.company_id and m.role = 'owner' and m.status = 'active'
                          and m.shop_ids @> to_jsonb(s.shop_id)
                        order by m.ord limit 1) as owner_subject
                 from company_shops s where s.company_id = $1 order by s.ord`,
        params: [companyId],
      },
    ]);
    return rows.map((row) => ({ shopId: String(row.shop_id), ownerSubject: row.owner_subject as string | null }));
  }

  async findStart(runId: string): Promise<string | null> {
    const { companyId } = parseRunId(runId);
    const [rows] = await this.#tenant(companyId, [
      { text: "select instance_id from expiry_runs where company_id = $1 and run_id = $2", params: [companyId, runId] },
    ]);
    return rows.length === 0 ? null : String(rows[0].instance_id);
  }

  async startedAt(companyId: string, runId: string): Promise<number | null> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: "select (extract(epoch from started_at) * 1000)::double precision as at from expiry_runs where company_id = $1 and run_id = $2",
        params: [companyId, runId],
      },
    ]);
    return rows.length === 0 ? null : Math.round(Number(rows[0].at));
  }

  async recordStart(runId: string, instanceId: string): Promise<void> {
    const { companyId } = parseRunId(runId);
    await this.#tenant(companyId, [
      {
        text: "insert into expiry_runs (run_id, company_id, instance_id) values ($1, $2, $3) on conflict (run_id) do nothing",
        params: [runId, companyId, instanceId],
      },
    ]);
  }

  async commit(companyId: string, change: RunChange): Promise<number> {
    assertOneCompany(companyId, change);
    const specs: Spec[] = [];
    for (const m of change.matters ?? []) {
      specs.push({
        text: `insert into matters (matter_id, company_id, shop_id, run_id, period, opened_at)
               values ($1, $2, $3, $4, $5, $6) on conflict (matter_id) do nothing`,
        params: [m.matterId, m.companyId, m.shopId, m.runId, m.period, m.openedAt],
      });
    }
    if (change.records?.length) {
      specs.push({ text: insertRecords("$1"), params: [toJsonRows(change.records.map(toCaseRow))] });
    }
    if (change.drafts?.length) {
      specs.push({
        text: `insert into return_drafts (${names(DRAFT_COLUMNS)})
               select ${names(DRAFT_COLUMNS)} from jsonb_to_recordset($1::jsonb) as d(${DRAFT_COLUMNS})
               on conflict (draft_id) do nothing`,
        params: [toJsonRows(change.drafts)],
      });
    }
    if (change.events?.length) {
      specs.push({ text: `${insertEvents("$1")} returning event_id`, params: [toJsonRows(change.events)] });
    }
    if (specs.length === 0) return 0;
    const results = await this.#tenant(companyId, specs);
    return change.events?.length ? results[results.length - 1].length : 0;
  }

  async transitionDraft(companyId: string, move: DraftTransition): Promise<boolean> {
    assertOneCompany(companyId, { records: move.records, events: move.events });
    const params: unknown[] = [companyId, move.draftId, move.expect.status, move.expect.version];
    const add = (value: unknown) => `$${params.push(value)}`;
    const { patch } = move;
    const sets = [`updated_at = ${add(patch.updatedAt)}::double precision`];
    if (patch.status !== undefined) sets.push(`status = ${add(patch.status)}::text`);
    if (patch.version !== undefined) sets.push(`version = ${add(patch.version)}::integer`);
    if (patch.lines !== undefined) sets.push(`lines = ${add(JSON.stringify(patch.lines))}::jsonb`);
    if (patch.fingerprint !== undefined) sets.push(`fingerprint = ${add(patch.fingerprint)}::text`);
    if (patch.tokenHash !== undefined) sets.push(`token_hash = ${add(patch.tokenHash)}::text`);
    if (patch.linkExpiresAt !== undefined) sets.push(`link_expires_at = ${add(patch.linkExpiresAt)}::double precision`);
    if (patch.preparedRecordId !== undefined) sets.push(`prepared_record_id = ${add(patch.preparedRecordId)}::text`);
    const link = move.expect.tokenHash === undefined ? "" : `and token_hash = ${add(move.expect.tokenHash)}::text`;
    const gate = "where exists (select 1 from moved)";
    const [rows] = await this.#tenant(companyId, [
      {
        text: `with moved as (
                 update return_drafts set ${sets.join(", ")}
                  where company_id = $1 and draft_id = $2 and status = $3 and version = $4 ${link}
                 returning draft_id
               ), recorded as (${insertRecords(add(toJsonRows(move.records.map(toCaseRow))), gate)}
               ), queued as (${insertEvents(add(toJsonRows(move.events)), gate)}
               ) select count(*)::int as moved from moved`,
        params,
      },
    ]);
    return Number(rows[0].moved) === 1;
  }

  async getDraft(companyId: string, draftId: string): Promise<ReturnDraftRecord | null> {
    const [rows] = await this.#tenant(companyId, [
      { text: "select * from return_drafts where company_id = $1 and draft_id = $2", params: [companyId, draftId] },
    ]);
    return rows.length === 0 ? null : mapDraft(rows[0]);
  }

  async listDrafts(companyId: string, filter: { runId?: string; shopId?: string }): Promise<ReturnDraftRecord[]> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: `select * from return_drafts
                where company_id = $1 and ($2::text is null or run_id = $2) and ($3::text is null or shop_id = $3)
                order by ord`,
        params: [companyId, filter.runId ?? null, filter.shopId ?? null],
      },
    ]);
    return rows.map(mapDraft);
  }

  async listRecords(companyId: string, matterId: string): Promise<StoredCaseRow[]> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: `select r.*, exists (select 1 from case_records n
                                    where n.company_id = r.company_id and n.supersedes_id = r.record_id) as superseded
                 from case_records r where r.company_id = $1 and r.matter_id = $2 order by r.ord`,
        params: [companyId, matterId],
      },
    ]);
    return rows.map((row) => ({
      recordId: String(row.record_id),
      matterId: String(row.matter_id),
      companyId: String(row.company_id),
      shopId: String(row.shop_id),
      type: row.type as StoredCaseRow["type"],
      kind: row.kind as StoredCaseRow["kind"],
      origin: row.origin as StoredCaseRow["origin"],
      data: row.data as Record<string, unknown>,
      supersedesId: row.supersedes_id as string | null,
      occurredAt: String(row.occurred_at),
      recordedAt: Number(row.recorded_at),
      ksorVersions: row.ksor_versions as RuleCitation[],
      dsorDecisionId: row.dsor_decision_id as string | null,
      evidenceId: row.evidence_id as string | null,
      superseded: row.superseded === true,
    }));
  }

  async listUnpublished(companyId: string, limit: number): Promise<OutboxEvent[]> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: `select event_id, company_id, type, payload, created_at from outbox
                where company_id = $1 and published_at is null order by ord limit $2`,
        params: [companyId, limit],
      },
    ]);
    return rows.map(
      (row) =>
        ({
          eventId: row.event_id,
          companyId: row.company_id,
          type: row.type,
          payload: row.payload,
          createdAt: Number(row.created_at),
        }) as OutboxEvent,
    );
  }

  async markPublished(companyId: string, eventIds: string[], at: number): Promise<void> {
    await this.#tenant(companyId, [
      {
        text: "update outbox set published_at = $3 where company_id = $1 and event_id = any($2::text[])",
        params: [companyId, eventIds, at],
      },
    ]);
  }

  async listDelivered(companyId: string, types: OutboxEvent["type"][], after: EventPosition, limit: number): Promise<DeliveredEvent[]> {
    const [rows] = await this.#tenant(companyId, [
      {
        text: `select o.event_id, o.type, o.payload->>'runId' as run_id, h.handled_at
                 from outbox o join handled_events h on h.company_id = o.company_id and h.event_id = o.event_id
                where o.company_id = $1 and o.type = any($2::text[])
                  and (h.handled_at, o.event_id) > ($3::double precision, $4::text)
                order by h.handled_at, o.event_id limit $5`,
        params: [companyId, types, after.at, after.eventId, limit],
      },
    ]);
    return rows.map((row) => ({
      eventId: String(row.event_id), type: row.type as DeliveredEvent["type"], runId: String(row.run_id), at: Number(row.handled_at),
    }));
  }

  async wasConsumed(companyId: string, eventId: string): Promise<boolean> {
    const [rows] = await this.#tenant(companyId, [
      { text: "select 1 as ok from handled_events where company_id = $1 and event_id = $2", params: [companyId, eventId] },
    ]);
    return rows.length > 0;
  }

  async consumeOnce(companyId: string, input: { eventId: string; at: number; records: CaseEntry[] }): Promise<boolean> {
    assertOneCompany(companyId, { records: input.records });
    const [rows] = await this.#tenant(companyId, [
      {
        text: `with claimed as (
                 insert into handled_events (company_id, event_id, handled_at) values ($1, $2, $3)
                 on conflict (company_id, event_id) do nothing returning event_id
               ), recorded as (${insertRecords("$4", "where exists (select 1 from claimed)")}
               ) select count(*)::int as claimed from claimed`,
        params: [companyId, input.eventId, input.at, toJsonRows(input.records.map(toCaseRow))],
      },
    ]);
    return Number(rows[0].claimed) === 1;
  }
}
