-- Step 29: which workers are switched on, what each job used, and read-only keys for a shop's own software.
-- Functions stay on one line because scripts/apply-migration.mjs splits at semicolons.

-- A worker that is not here, or not active, gets no new work. Only the founder's command changes it.
CREATE TABLE IF NOT EXISTS worker_states (
  worker_id text PRIMARY KEY,
  status text NOT NULL CHECK (status IN ('active', 'suspended', 'retired')),
  reason text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO worker_states (worker_id, status, reason) VALUES ('chat-assistant', 'active', 'step 29'), ('expiry-run', 'active', 'step 29') ON CONFLICT DO NOTHING;
ALTER TABLE worker_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_states FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS everyone_reads ON worker_states;
CREATE POLICY everyone_reads ON worker_states FOR SELECT USING (true);
GRANT SELECT ON worker_states TO expiry_app;

-- Which worker, at which version, and what kind of data went to the model. Older rows have none.
ALTER TABLE usage ADD COLUMN IF NOT EXISTS worker text;
ALTER TABLE usage ADD COLUMN IF NOT EXISTS worker_version integer;
ALTER TABLE usage ADD COLUMN IF NOT EXISTS data_class text CHECK (data_class IN ('public', 'made_up', 'shop'));

-- A key lets a shop's own software read. Only its hash is kept. It works with the rights its owner has now.
CREATE TABLE IF NOT EXISTS api_keys (
  key_id text PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  key_hash text NOT NULL UNIQUE,
  name text NOT NULL,
  scopes text[] NOT NULL CHECK (scopes <@ ARRAY['stock.read']),
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz,
  revoked_at timestamptz,
  revoked_by text,
  -- The minute being counted, for the limit on each key.
  minute bigint NOT NULL DEFAULT 0,
  calls integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS api_keys_company_idx ON api_keys (company_id);
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON api_keys;
CREATE POLICY tenant_isolation ON api_keys
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
-- A key arrives before its shop is known, so the one row with exactly that hash can be read.
DROP POLICY IF EXISTS lookup_by_hash ON api_keys;
CREATE POLICY lookup_by_hash ON api_keys FOR SELECT USING (key_hash = current_setting('app.lookup_key_hash', true));
GRANT SELECT, INSERT ON api_keys TO expiry_app;
GRANT UPDATE (last_used_at, revoked_at, revoked_by, minute, calls) ON api_keys TO expiry_app;

-- Making and stopping a key goes in the owner's access log, written by the database.
ALTER TABLE access_log DROP CONSTRAINT IF EXISTS access_log_action_check;
ALTER TABLE access_log ADD CONSTRAINT access_log_action_check CHECK (action IN ('signed_in', 'shop_created', 'shop_renamed', 'person_invited', 'person_joined', 'role_changed', 'person_removed', 'phone_linked', 'phone_unlinked', 'ai_app_connected', 'changed_directly', 'software_key_made', 'software_key_stopped'));
CREATE OR REPLACE FUNCTION log_api_key() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN IF TG_OP = 'INSERT' THEN PERFORM note_access(NEW.company_id, NEW.created_by, 'software_key_made', NULL, NEW.name); ELSIF OLD.revoked_at IS NULL AND NEW.revoked_at IS NOT NULL THEN PERFORM note_access(NEW.company_id, NEW.revoked_by, 'software_key_stopped', NULL, NEW.name); END IF; RETURN NULL; END $$;
REVOKE ALL ON FUNCTION log_api_key() FROM PUBLIC;
DROP TRIGGER IF EXISTS zz_access_log ON api_keys;
CREATE TRIGGER zz_access_log AFTER INSERT OR UPDATE ON api_keys FOR EACH ROW EXECUTE FUNCTION log_api_key();
