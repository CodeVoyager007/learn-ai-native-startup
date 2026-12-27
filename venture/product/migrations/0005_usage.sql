-- Step 25: what each job used, and whether a person had to correct it.
-- Rows are only added: the product's role may read and insert, never change or delete.
-- Deleting a company deletes its rows.

CREATE TABLE IF NOT EXISTS usage (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  usage_id text NOT NULL,
  correlation_id text NOT NULL,
  job text NOT NULL CHECK (job IN ('bill', 'question', 'return', 'expiry_run', 'app_request')),
  item_id text,
  work text NOT NULL CHECK (work IN ('read_photo', 'chat', 'no_model', 'review')),
  model text,
  tokens_in integer NOT NULL CHECK (tokens_in >= 0),
  tokens_out integer NOT NULL CHECK (tokens_out >= 0),
  list_usd double precision CHECK (list_usd >= 0),
  paid_usd double precision NOT NULL CHECK (paid_usd >= 0),
  failed boolean NOT NULL,
  outcome text CHECK (outcome IN ('accepted', 'corrected', 'rejected')),
  review_minutes double precision CHECK (review_minutes >= 0),
  at double precision NOT NULL,
  PRIMARY KEY (company_id, usage_id),
  CHECK ((work = 'review') = (outcome IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS usage_job_idx ON usage (company_id, correlation_id);

ALTER TABLE usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON usage;
CREATE POLICY tenant_isolation ON usage
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

GRANT SELECT, INSERT ON usage TO expiry_app;
