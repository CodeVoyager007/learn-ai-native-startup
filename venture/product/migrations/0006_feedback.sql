-- Step 26: what a pilot shop told us, in our words, without names or contact details.
-- Rows are only added: the product's role may read and insert, never change or delete.
-- Deleting a company deletes its rows.

CREATE TABLE IF NOT EXISTS feedback (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  feedback_id text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('bug', 'request', 'praise', 'confusion')),
  prompted boolean NOT NULL,
  correlation_id text,
  note text NOT NULL CHECK (length(note) BETWEEN 5 AND 300),
  at double precision NOT NULL,
  PRIMARY KEY (company_id, feedback_id)
);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON feedback;
CREATE POLICY tenant_isolation ON feedback
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

GRANT SELECT, INSERT ON feedback TO expiry_app;
