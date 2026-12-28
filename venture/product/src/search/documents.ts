/** A shop's documents and our approved rules, in Postgres with pgvector, under the same walls as every other row. */
import { neon } from "@neondatabase/serverless";
import { AS_LEDGER } from "../neon-roles.ts";
import { inSearch } from "./in-force.ts";
import type { Passage } from "./passages.ts";

export const MAX_DOCUMENTS = 50;

export type DocumentStatus = "waiting" | "ready" | "failed";
export type DocumentInfo = { documentId: string; title: string; status: DocumentStatus; addedAt: number; /** The day it starts to apply, or null when the owner did not know. */ appliesFrom: string | null; replaces: string | null };
export type NewPassage = Passage & { vector: number[] };
export type Hit = {
  /** Whose words these are: the shop's own document, or a rule our expert approved. */
  source: "shop" | "rule";
  document: string;
  version: string | null;
  line: number;
  heading: string;
  text: string;
  /** Only for the shop's own documents: when it starts to apply, and when it was added. */
  appliesFrom?: string | null;
  addedAt?: number;
  score: number;
  /** It holds a code that the question names, such as a batch number. */
  named: boolean;
};

export type Line = Omit<Hit, "score" | "named">;

export interface DocumentStore {
  /** "same" when this exact document is already searchable. One that failed or got stuck is read again. */
  add(companyId: string, document: { documentId: string; title: string; content: string; addedBy: string; appliesFrom?: string | null; replaces?: string | null }): Promise<"new" | "same" | "full">;
  load(companyId: string, documentId: string): Promise<{ title: string; content: string } | null>;
  /** Safe to repeat: a line is written once. */
  savePassages(companyId: string, documentId: string, passages: readonly NewPassage[]): Promise<void>;
  finish(companyId: string, documentId: string, status: "ready" | "failed"): Promise<void>;
  list(companyId: string): Promise<DocumentInfo[]>;
  /** Deletes it for good. What it replaced comes back into the search, unless a newer one replaces that too. */
  remove(companyId: string, documentId: string): Promise<boolean>;
  /** The closest passages of the documents that apply today, and the closest approved rules. */
  nearest(companyId: string, vector: readonly number[], codes: readonly string[], limit: number): Promise<Hit[]>;
  /** Every line under the same heading as one of these, themselves included. */
  sections(companyId: string, places: ReadonlyArray<Pick<Hit, "source" | "document" | "heading">>): Promise<Line[]>;
}

type Row = Record<string, unknown>;
type Query = [text: string, params: unknown[]];
export const asVector = (vector: readonly number[]) => `[${vector.join(",")}]`;

const DATES = "to_char(d.applies_from, 'YYYY-MM-DD') as applies_from, extract(epoch from d.added_at) * 1000 as added";
const datesOf = (source: Hit["source"], r: Row) => (source === "rule" ? {} : { appliesFrom: r.applies_from === null ? null : String(r.applies_from), addedAt: Number(r.added) });

export class NeonDocumentStore implements DocumentStore {
  readonly #sql: ReturnType<typeof neon>;
  constructor(connectionString: string) {
    this.#sql = neon(connectionString);
  }

  async #run(companyId: string, ...queries: Query[]): Promise<Row[][]> {
    const results = await this.#sql.transaction((txn) => [
      txn.query(AS_LEDGER),
      txn.query("select set_config('app.company_id', $1::text, true)", [companyId]),
      ...queries.map(([text, params]) => txn.query(text, params)),
    ]);
    return results.slice(2) as Row[][];
  }

  async add(companyId: string, { documentId, title, content, addedBy, appliesFrom = null, replaces = null }: Parameters<DocumentStore["add"]>[1]): Promise<"new" | "same" | "full"> {
    const [there, made] = await this.#run(companyId,
      ["select 1 from documents where company_id = $1 and document_id = $2 and status = 'ready'", [companyId, documentId]],
      [`insert into documents (company_id, document_id, title, content, added_by, applies_from, replaces)
        select $1, $2, $3, $4, $5, $7::date, $8 where (select count(*) from documents where company_id = $1 and document_id <> $2) < $6
        on conflict (company_id, document_id) do update set status = 'waiting', applies_from = excluded.applies_from, replaces = excluded.replaces where documents.status <> 'ready' returning 1`, [companyId, documentId, title, content, addedBy, MAX_DOCUMENTS, appliesFrom, replaces]]);
    return there.length > 0 ? "same" : made.length > 0 ? "new" : "full";
  }

  async load(companyId: string, documentId: string) {
    const [[row]] = await this.#run(companyId, ["select title, content from documents where company_id = $1 and document_id = $2", [companyId, documentId]]);
    return row === undefined ? null : { title: String(row.title), content: String(row.content) };
  }

  async savePassages(companyId: string, documentId: string, passages: readonly NewPassage[]): Promise<void> {
    if (passages.length === 0) return;
    const rows = JSON.stringify(passages.map(({ line, heading, text, vector }) => ({ line, heading, text, vector: asVector(vector) })));
    await this.#run(companyId, [
      `insert into passages (company_id, document_id, line, heading, text, embedding)
       select $1, $2, r.line, r.heading, r.text, r.vector::vector from jsonb_to_recordset($3::jsonb) as r(line integer, heading text, text text, vector text)
       on conflict (company_id, document_id, line) do nothing`, [companyId, documentId, rows]]);
  }

  async finish(companyId: string, documentId: string, status: "ready" | "failed"): Promise<void> {
    await this.#run(companyId, ["update documents set status = $3 where company_id = $1 and document_id = $2", [companyId, documentId, status]]);
  }

  async list(companyId: string): Promise<DocumentInfo[]> {
    const [rows] = await this.#run(companyId,
      ["select document_id, title, status, extract(epoch from added_at) * 1000 as added, to_char(applies_from, 'YYYY-MM-DD') as applies_from, replaces from documents where company_id = $1 order by title, added_at", [companyId]]);
    return rows.map((r) => ({ documentId: String(r.document_id), title: String(r.title), status: r.status as DocumentStatus, addedAt: Number(r.added),
      appliesFrom: r.applies_from === null ? null : String(r.applies_from), replaces: r.replaces === null ? null : String(r.replaces) }));
  }

  async remove(companyId: string, documentId: string): Promise<boolean> {
    // A newer one that replaced this now replaces what this one had replaced, so an old version never slips back.
    const [, gone] = await this.#run(companyId,
      ["update documents set replaces = nullif((select replaces from documents where company_id = $1 and document_id = $2), document_id) where company_id = $1 and replaces = $2", [companyId, documentId]],
      ["delete from documents where company_id = $1 and document_id = $2 returning 1", [companyId, documentId]]);
    return gone.length === 1;
  }

  async sections(companyId: string, places: Parameters<DocumentStore["sections"]>[1]): Promise<Line[]> {
    const asked = (source: Hit["source"]) => JSON.stringify(places.filter((p) => p.source === source).map(({ document, heading }) => ({ document, heading })));
    const documents = inSearch(await this.list(companyId), Date.now());
    const wanted = "(select distinct * from jsonb_to_recordset($1::jsonb) as w(document text, heading text)) w";
    const [mine, ours] = await this.#run(companyId,
      [`select d.title as document, null as version, p.line, p.heading, p.text, ${DATES} from passages p join documents d using (company_id, document_id)
          join ${wanted} on w.document = d.title and w.heading = p.heading where p.company_id = $2 and d.document_id = any($3::text[]) order by 1, p.line`, [asked("shop"), companyId, documents]],
      [`select p.document, p.version, p.line, p.heading, p.text from knowledge_passages p join ${wanted} on w.document = p.document and w.heading = p.heading order by 1, p.line`, [asked("rule")]]);
    const line = (source: Hit["source"]) => (r: Row): Line => (
      { source, document: String(r.document), version: r.version === null ? null : String(r.version), line: Number(r.line), heading: String(r.heading), text: String(r.text), ...datesOf(source, r) });
    return [...mine.map(line("shop")), ...ours.map(line("rule"))];
  }

  async nearest(companyId: string, vector: readonly number[], codes: readonly string[], limit: number): Promise<Hit[]> {
    const documents = inSearch(await this.list(companyId), Date.now());
    // Every passage of the shop is compared, not an approximate few: a shop has hundreds, and none may be missed.
    const named = "exists (select 1 from unnest($2::text[]) as code where p.words @@ phraseto_tsquery('simple', code))";
    const order = "order by named desc, p.embedding <=> $1::vector";
    const [mine, ours] = await this.#run(companyId,
      [`select d.title as document, null as version, p.line, p.heading, p.text, 1 - (p.embedding <=> $1::vector) as score, ${named} as named, ${DATES}
          from passages p join documents d using (company_id, document_id) where p.company_id = $4 and d.document_id = any($5::text[]) ${order} limit $3`,
        [asVector(vector), codes, limit, companyId, documents]],
      [`select p.document, p.version, p.line, p.heading, p.text, 1 - (p.embedding <=> $1::vector) as score, ${named} as named
          from knowledge_passages p ${order} limit $3`, [asVector(vector), codes, limit]]);
    const hit = (source: Hit["source"]) => (r: Row): Hit => ({
      source, document: String(r.document), version: r.version === null ? null : String(r.version), line: Number(r.line),
      heading: String(r.heading), text: String(r.text), score: Number(r.score), named: r.named === true, ...datesOf(source, r),
    });
    return [...mine.map(hit("shop")), ...ours.map(hit("rule"))];
  }
}
