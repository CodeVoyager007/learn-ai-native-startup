-- Step 19: the monthly expiry return run.
-- Adds matters, return drafts, run starts, the outbox and the handled-event list,
-- and makes case_records append-only. Every table has forced row-level security.
-- The schedule lists active companies before a tenant is chosen, through one
-- narrow read-only policy on app.scheduler.

CREATE TABLE IF NOT EXISTS expiry_runs (
  run_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  instance_id text NOT NULL,
  started_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS matters (
  matter_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  run_id text NOT NULL,
  period text NOT NULL CHECK (period ~ '^[0-9]{4}-[0-9]{2}$'),
  opened_at double precision NOT NULL,
  UNIQUE (company_id, shop_id, period),
  UNIQUE (company_id, matter_id)
);

CREATE TABLE IF NOT EXISTS return_drafts (
  ord bigserial,
  draft_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  run_id text NOT NULL,
  matter_id text NOT NULL,
  distributor text,
  lines jsonb NOT NULL,
  fingerprint text NOT NULL,
  as_of text NOT NULL CHECK (as_of ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  through_date text NOT NULL CHECK (through_date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  version integer NOT NULL,
  status text NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'nothing_left', 'expired_unreviewed')),
  token_hash text,
  link_expires_at double precision,
  prepared_record_id text NOT NULL,
  created_at double precision NOT NULL,
  updated_at double precision NOT NULL,
  FOREIGN KEY (company_id, matter_id) REFERENCES matters (company_id, matter_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS return_drafts_run_idx ON return_drafts (company_id, run_id);

CREATE TABLE IF NOT EXISTS outbox (
  ord bigserial,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  event_id text NOT NULL,
  type text NOT NULL,
  payload jsonb NOT NULL,
  created_at double precision NOT NULL,
  published_at double precision,
  PRIMARY KEY (company_id, event_id)
);

CREATE INDEX IF NOT EXISTS outbox_unpublished_idx ON outbox (company_id, ord) WHERE published_at IS NULL;

CREATE TABLE IF NOT EXISTS handled_events (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  event_id text NOT NULL,
  handled_at double precision NOT NULL,
  PRIMARY KEY (company_id, event_id)
);

-- Step 18's bill records keep case_id only, so both new columns may be null.
ALTER TABLE case_records ADD COLUMN IF NOT EXISTS matter_id text;
ALTER TABLE case_records ADD COLUMN IF NOT EXISTS kind text CHECK (kind IN ('episode', 'claim', 'decision'));
ALTER TABLE case_records DROP CONSTRAINT IF EXISTS case_records_matter_fk;
ALTER TABLE case_records ADD CONSTRAINT case_records_matter_fk
  FOREIGN KEY (company_id, matter_id) REFERENCES matters (company_id, matter_id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS case_records_supersedes_idx ON case_records (company_id, supersedes_id);

-- Append-only, whatever role connects. A delete is allowed only as part of deleting
-- the whole company (a cascade runs inside another trigger). The function stays on
-- one line because scripts/apply-migration.mjs splits at line-ending semicolons.
CREATE OR REPLACE FUNCTION case_records_append_only() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF TG_OP = 'DELETE' AND pg_trigger_depth() > 1 THEN RETURN OLD; END IF; RAISE EXCEPTION 'case_records is append-only'; END $$;
DROP TRIGGER IF EXISTS case_records_append_only ON case_records;
CREATE TRIGGER case_records_append_only BEFORE UPDATE OR DELETE ON case_records
  FOR EACH ROW EXECUTE FUNCTION case_records_append_only();

DROP POLICY IF EXISTS schedule_lists_active ON companies;
CREATE POLICY schedule_lists_active ON companies FOR SELECT
  USING (status = 'active' AND current_setting('app.scheduler', true) = 'expiry-return');

ALTER TABLE expiry_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE expiry_runs FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON expiry_runs;
CREATE POLICY tenant_isolation ON expiry_runs
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE matters ENABLE ROW LEVEL SECURITY;
ALTER TABLE matters FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON matters;
CREATE POLICY tenant_isolation ON matters
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE return_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE return_drafts FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON return_drafts;
CREATE POLICY tenant_isolation ON return_drafts
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE outbox ENABLE ROW LEVEL SECURITY;
ALTER TABLE outbox FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON outbox;
CREATE POLICY tenant_isolation ON outbox
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE handled_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE handled_events FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON handled_events;
CREATE POLICY tenant_isolation ON handled_events
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
