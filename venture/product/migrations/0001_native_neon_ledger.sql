-- Native Neon ledger, governed-door records and audit tables, per company.
-- Every tenant table carries company_id and forced row-level security keyed on
-- the transaction-local setting app.company_id.
-- Two lookups that happen before a tenant is chosen use narrow extra policies:
-- linked_numbers by app.lookup_phone and approval_links by app.lookup_token_hash.
-- The refusal log is pre-tenant and stored under company_id = 'system'.

CREATE TABLE IF NOT EXISTS companies (
  company_id text PRIMARY KEY,
  name text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'closed')),
  stock_version integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS company_shops (
  ord bigserial,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  name text NOT NULL,
  PRIMARY KEY (company_id, shop_id)
);

CREATE TABLE IF NOT EXISTS memberships (
  ord bigserial,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  subject text NOT NULL,
  role text NOT NULL CHECK (role IN ('owner', 'manager', 'staff')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  shop_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
  PRIMARY KEY (company_id, subject)
);

CREATE TABLE IF NOT EXISTS linked_numbers (
  phone text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  subject text NOT NULL,
  role text NOT NULL CHECK (role IN ('owner', 'manager', 'staff'))
);

CREATE TABLE IF NOT EXISTS stock (
  ord bigserial,
  stock_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  medicine text NOT NULL,
  batch text NOT NULL,
  expiry text NOT NULL CHECK (expiry ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  quantity integer NOT NULL CHECK (quantity >= 0),
  unit_price_pkr text NOT NULL CHECK (unit_price_pkr ~ '^[0-9]+(\.[0-9]{1,2})?$'),
  classification text NOT NULL CHECK (classification IN ('saleable', 'expired_not_for_sale')),
  source_bill_key text,
  source_line_no integer,
  updated_at double precision NOT NULL
);

CREATE INDEX IF NOT EXISTS stock_tenant_shop_idx ON stock (company_id, shop_id);
CREATE INDEX IF NOT EXISTS stock_source_bill_idx ON stock (company_id, shop_id, source_bill_key);

CREATE TABLE IF NOT EXISTS bills (
  ord bigserial,
  bill_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  bill_key text NOT NULL,
  distributor text NOT NULL,
  invoice_number text NOT NULL,
  bill_date text NOT NULL CHECK (bill_date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  lines jsonb NOT NULL,
  revision integer NOT NULL DEFAULT 1,
  recorded_on text NOT NULL CHECK (recorded_on ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  recorded_at double precision NOT NULL,
  last_corrected_on text,
  last_corrected_at double precision,
  last_intent_id text NOT NULL,
  last_decision_id text NOT NULL,
  evidence_id text,
  UNIQUE (company_id, shop_id, bill_key)
);

CREATE TABLE IF NOT EXISTS postings (
  ord bigserial,
  posting_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  intent_id text NOT NULL,
  decision_id text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('confirmed_bill', 'bill_correction', 'return')),
  bill_key text,
  return_id text,
  at double precision NOT NULL,
  payload_hash text NOT NULL,
  result jsonb NOT NULL,
  UNIQUE (company_id, intent_id)
);

CREATE TABLE IF NOT EXISTS idempotency (
  ord bigserial,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  key text NOT NULL,
  op text NOT NULL,
  payload_hash text NOT NULL,
  status text NOT NULL DEFAULT 'in_flight' CHECK (status IN ('in_flight', 'completed')),
  intent_id text,
  created_at double precision NOT NULL,
  completed_at double precision,
  result jsonb,
  PRIMARY KEY (company_id, key)
);

CREATE TABLE IF NOT EXISTS decisions (
  ord bigserial,
  decision_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  subject text NOT NULL,
  role text NOT NULL CHECK (role IN ('owner', 'manager', 'staff')),
  op text NOT NULL,
  outcome text NOT NULL CHECK (outcome IN ('ALLOW', 'DENY', 'REQUIRE_APPROVAL')),
  reason_code text,
  reason text,
  rule_citations jsonb NOT NULL DEFAULT '[]'::jsonb,
  proposal_id text,
  idempotency_key text,
  input_hash text,
  at double precision NOT NULL,
  audit_seq integer NOT NULL,
  hash text NOT NULL
);

CREATE TABLE IF NOT EXISTS intents (
  ord bigserial,
  intent_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  subject text NOT NULL,
  op text NOT NULL,
  proposal_id text,
  decision_id text NOT NULL,
  idempotency_key text NOT NULL,
  payload_hash text NOT NULL,
  status text NOT NULL CHECK (status IN ('pending', 'committed', 'failed', 'outcome_unknown')),
  created_at double precision NOT NULL,
  updated_at double precision NOT NULL,
  result jsonb,
  error_code text
);

CREATE TABLE IF NOT EXISTS audit_log (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  seq integer NOT NULL,
  kind text NOT NULL,
  at double precision NOT NULL,
  prev_hash text NOT NULL,
  hash text NOT NULL,
  data jsonb NOT NULL,
  PRIMARY KEY (company_id, seq)
);

CREATE TABLE IF NOT EXISTS evidence (
  ord bigserial,
  evidence_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  proposal_id text,
  kind text NOT NULL,
  ref text NOT NULL,
  content_hash text NOT NULL,
  summary jsonb,
  created_at double precision NOT NULL
);

CREATE TABLE IF NOT EXISTS case_records (
  ord bigserial,
  record_id text PRIMARY KEY,
  case_id text NOT NULL,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  type text NOT NULL,
  origin text NOT NULL CHECK (origin IN ('observed', 'confirmed', 'reported', 'inferred')),
  data jsonb,
  status text NOT NULL CHECK (status IN ('active', 'superseded')),
  supersedes_id text,
  occurred_at text NOT NULL,
  recorded_at double precision NOT NULL,
  ksor_versions jsonb NOT NULL DEFAULT '[]'::jsonb,
  dsor_intent_id text,
  dsor_decision_id text,
  evidence_id text
);

CREATE INDEX IF NOT EXISTS case_records_case_idx ON case_records (company_id, case_id);

CREATE TABLE IF NOT EXISTS proposals (
  ord bigserial,
  proposal_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  record jsonb NOT NULL
);

CREATE TABLE IF NOT EXISTS approval_links (
  ord bigserial,
  link_id text PRIMARY KEY,
  proposal_id text NOT NULL,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  shop_id text NOT NULL,
  token_hash text NOT NULL UNIQUE,
  record jsonb NOT NULL
);

CREATE INDEX IF NOT EXISTS approval_links_proposal_idx ON approval_links (company_id, proposal_id);

CREATE TABLE IF NOT EXISTS refusals (
  ord bigserial,
  company_id text NOT NULL DEFAULT 'system',
  at double precision NOT NULL,
  reason text NOT NULL,
  subject_ref text NOT NULL,
  detail text
);

CREATE TABLE IF NOT EXISTS events (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  seq integer NOT NULL,
  type text NOT NULL,
  detail jsonb,
  at double precision NOT NULL,
  PRIMARY KEY (company_id, seq)
);

-- Forced row-level security: the app role is the table owner, so FORCE is what
-- makes the policies apply to it.
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON companies;
CREATE POLICY tenant_isolation ON companies
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE company_shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_shops FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON company_shops;
CREATE POLICY tenant_isolation ON company_shops
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON memberships;
CREATE POLICY tenant_isolation ON memberships
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE linked_numbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE linked_numbers FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON linked_numbers;
CREATE POLICY tenant_isolation ON linked_numbers
  USING (
    company_id = current_setting('app.company_id', true)
    OR phone = current_setting('app.lookup_phone', true)
  )
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE stock ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON stock;
CREATE POLICY tenant_isolation ON stock
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON bills;
CREATE POLICY tenant_isolation ON bills
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE postings FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON postings;
CREATE POLICY tenant_isolation ON postings
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE idempotency ENABLE ROW LEVEL SECURITY;
ALTER TABLE idempotency FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON idempotency;
CREATE POLICY tenant_isolation ON idempotency
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE decisions FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON decisions;
CREATE POLICY tenant_isolation ON decisions
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE intents ENABLE ROW LEVEL SECURITY;
ALTER TABLE intents FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON intents;
CREATE POLICY tenant_isolation ON intents
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON audit_log;
CREATE POLICY tenant_isolation ON audit_log
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON evidence;
CREATE POLICY tenant_isolation ON evidence
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE case_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_records FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON case_records;
CREATE POLICY tenant_isolation ON case_records
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON proposals;
CREATE POLICY tenant_isolation ON proposals
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE approval_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE approval_links FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON approval_links;
CREATE POLICY tenant_isolation ON approval_links
  USING (
    company_id = current_setting('app.company_id', true)
    OR token_hash = current_setting('app.lookup_token_hash', true)
  )
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE refusals ENABLE ROW LEVEL SECURITY;
ALTER TABLE refusals FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON refusals;
CREATE POLICY tenant_isolation ON refusals
  USING (company_id = current_setting('app.company_id', true) OR company_id = 'system')
  WITH CHECK (company_id = current_setting('app.company_id', true));

ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE events FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON events;
CREATE POLICY tenant_isolation ON events
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
