-- Step 32: a shop's own documents and our approved rules, searched by meaning.

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  -- Made from the title and the text, so the same document twice is one row.
  document_id text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  -- Only a ready document is searched.
  status text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'ready', 'failed')),
  added_by text NOT NULL,
  added_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (company_id, document_id)
);
CREATE TABLE IF NOT EXISTS passages (
  company_id text NOT NULL,
  document_id text NOT NULL,
  line integer NOT NULL,
  heading text NOT NULL,
  text text NOT NULL,
  embedding vector(1024) NOT NULL,
  -- For batch numbers and other codes, which mean nothing to a search by meaning.
  words tsvector GENERATED ALWAYS AS (to_tsvector('simple', text)) STORED,
  PRIMARY KEY (company_id, document_id, line),
  FOREIGN KEY (company_id, document_id) REFERENCES documents (company_id, document_id) ON DELETE CASCADE
);
-- The same for every shop, and no part of the app can write it: scripts/publish-knowledge.mjs does.
CREATE TABLE IF NOT EXISTS knowledge_passages (
  document text NOT NULL,
  version text NOT NULL,
  line integer NOT NULL,
  heading text NOT NULL,
  text text NOT NULL,
  embedding vector(1024) NOT NULL,
  words tsvector GENERATED ALWAYS AS (to_tsvector('simple', text)) STORED,
  PRIMARY KEY (document, line)
);
-- The primary keys start with the shop, so its passages are found by index and then all compared. There is no
-- approximate vector index: with row-level security it can silently miss passages, and a shop has only hundreds.

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON documents;
CREATE POLICY tenant_isolation ON documents
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
ALTER TABLE passages ENABLE ROW LEVEL SECURITY;
ALTER TABLE passages FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON passages;
CREATE POLICY tenant_isolation ON passages
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
ALTER TABLE knowledge_passages ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_passages FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS everyone_reads ON knowledge_passages;
CREATE POLICY everyone_reads ON knowledge_passages FOR SELECT USING (true);
GRANT SELECT, INSERT, DELETE ON documents TO expiry_app;
GRANT UPDATE (status) ON documents TO expiry_app;
GRANT SELECT, INSERT ON passages TO expiry_app;
GRANT SELECT ON knowledge_passages TO expiry_app;

-- The worker that turns documents and questions into numbers.
INSERT INTO worker_states (worker_id, status, reason) VALUES ('document-index', 'active', 'step 32') ON CONFLICT DO NOTHING;
ALTER TABLE usage DROP CONSTRAINT IF EXISTS usage_job_check;
ALTER TABLE usage ADD CONSTRAINT usage_job_check CHECK (job IN ('bill', 'question', 'return', 'expiry_run', 'app_request', 'document'));
ALTER TABLE usage DROP CONSTRAINT IF EXISTS usage_work_check;
ALTER TABLE usage ADD CONSTRAINT usage_work_check CHECK (work IN ('read_photo', 'chat', 'embed', 'no_model', 'review'));
