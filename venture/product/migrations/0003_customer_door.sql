-- Step 20: the customer door. Sign-in tables (Better Auth 1.7.32), the founder's three
-- roles, WhatsApp number linking, and two database roles that obey row-level security.
-- Functions stay on one line because scripts/apply-migration.mjs splits at line-ending semicolons.

-- The connecting account owns the tables and can skip row-level security, so the
-- product switches to one of these roles for every query (src/neon-roles.ts).
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'expiry_app') THEN CREATE ROLE expiry_app NOLOGIN NOBYPASSRLS; END IF; IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'expiry_auth') THEN CREATE ROLE expiry_auth NOLOGIN NOBYPASSRLS; END IF; END $$;
GRANT expiry_app TO CURRENT_USER WITH INHERIT FALSE, SET TRUE;
GRANT expiry_auth TO CURRENT_USER WITH INHERIT FALSE, SET TRUE;
GRANT USAGE ON SCHEMA public TO expiry_app, expiry_auth;

-- Owner, reviewer and viewer replace owner, manager and staff.
ALTER TABLE memberships DROP CONSTRAINT IF EXISTS memberships_role_check;
UPDATE memberships SET role = CASE role WHEN 'manager' THEN 'reviewer' WHEN 'staff' THEN 'viewer' ELSE role END;
ALTER TABLE memberships ADD CONSTRAINT memberships_role_check CHECK (role IN ('owner', 'reviewer', 'viewer'));
ALTER TABLE decisions DROP CONSTRAINT IF EXISTS decisions_role_check;
UPDATE decisions SET role = CASE role WHEN 'manager' THEN 'reviewer' WHEN 'staff' THEN 'viewer' ELSE role END WHERE role IN ('manager', 'staff');
ALTER TABLE decisions ADD CONSTRAINT decisions_role_check CHECK (role IN ('owner', 'reviewer', 'viewer'));

-- A number only says who is calling. Their role comes from their membership.
ALTER TABLE linked_numbers DROP CONSTRAINT IF EXISTS linked_numbers_role_check;
ALTER TABLE linked_numbers ALTER COLUMN role DROP NOT NULL;
ALTER TABLE linked_numbers ADD COLUMN IF NOT EXISTS opted_in_at double precision;
ALTER TABLE linked_numbers ADD COLUMN IF NOT EXISTS last_inbound_at double precision;
CREATE UNIQUE INDEX IF NOT EXISTS linked_numbers_member_idx ON linked_numbers (company_id, subject);

-- Only a hash of each one-time code is kept. A member has at most one.
CREATE TABLE IF NOT EXISTS whatsapp_link_codes (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  subject text NOT NULL,
  shop_id text NOT NULL,
  code_hash text NOT NULL UNIQUE,
  expires_at double precision NOT NULL,
  PRIMARY KEY (company_id, subject)
);
ALTER TABLE whatsapp_link_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_link_codes FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON whatsapp_link_codes;
CREATE POLICY tenant_isolation ON whatsapp_link_codes
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
-- A phone sends its code before we know the company, so this one row can be looked up by its hash.
DROP POLICY IF EXISTS code_lookup ON whatsapp_link_codes;
CREATE POLICY code_lookup ON whatsapp_link_codes FOR SELECT
  USING (code_hash = current_setting('app.lookup_code_hash', true));

CREATE TABLE IF NOT EXISTS auth_user (
  id text PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  "emailVerified" boolean NOT NULL,
  image text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS auth_session (
  id text PRIMARY KEY,
  "expiresAt" timestamptz NOT NULL,
  token text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL,
  "ipAddress" text,
  "userAgent" text,
  "userId" text NOT NULL REFERENCES auth_user (id) ON DELETE CASCADE,
  "activeOrganizationId" text
);
CREATE INDEX IF NOT EXISTS auth_session_user_idx ON auth_session ("userId");

CREATE TABLE IF NOT EXISTS auth_account (
  id text PRIMARY KEY,
  "accountId" text NOT NULL,
  "providerId" text NOT NULL,
  "userId" text NOT NULL REFERENCES auth_user (id) ON DELETE CASCADE,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  scope text,
  password text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_account_user_idx ON auth_account ("userId");

CREATE TABLE IF NOT EXISTS auth_verification (
  id text PRIMARY KEY,
  identifier text NOT NULL,
  value text NOT NULL,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS auth_verification_identifier_idx ON auth_verification (identifier);

CREATE TABLE IF NOT EXISTS auth_organization (
  id text PRIMARY KEY CHECK (id ~ '^[A-Za-z0-9_-]+$'),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  logo text,
  "createdAt" timestamptz NOT NULL,
  metadata text
);

-- One company per person for now, so no request ever has to say which company it means.
CREATE TABLE IF NOT EXISTS auth_member (
  id text PRIMARY KEY,
  "organizationId" text NOT NULL REFERENCES auth_organization (id) ON DELETE CASCADE,
  "userId" text NOT NULL UNIQUE REFERENCES auth_user (id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('owner', 'reviewer', 'viewer')),
  "createdAt" timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_member_organization_idx ON auth_member ("organizationId");

CREATE TABLE IF NOT EXISTS auth_invitation (
  id text PRIMARY KEY,
  "organizationId" text NOT NULL REFERENCES auth_organization (id) ON DELETE CASCADE,
  email text NOT NULL,
  role text CHECK (role IN ('owner', 'reviewer', 'viewer')),
  status text NOT NULL,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "inviterId" text NOT NULL REFERENCES auth_user (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS auth_invitation_organization_idx ON auth_invitation ("organizationId");
CREATE INDEX IF NOT EXISTS auth_invitation_email_idx ON auth_invitation (email);

CREATE TABLE IF NOT EXISTS auth_rate_limit (
  id text PRIMARY KEY,
  key text NOT NULL UNIQUE,
  count integer NOT NULL,
  "lastRequest" bigint NOT NULL
);

-- Better Auth owns membership. These triggers copy each change to the ledger's own tables in
-- the same transaction, so a removed person loses their access and their number at once.
CREATE OR REPLACE FUNCTION auth_organization_to_company() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN INSERT INTO companies (company_id, name) VALUES (NEW.id, NEW.name) ON CONFLICT (company_id) DO UPDATE SET name = excluded.name; IF NOT EXISTS (SELECT 1 FROM company_shops WHERE company_id = NEW.id) THEN INSERT INTO company_shops (company_id, shop_id, name) VALUES (NEW.id, 'main', NEW.name); ELSE UPDATE company_shops SET name = NEW.name WHERE company_id = NEW.id AND shop_id = 'main'; END IF; RETURN NEW; END $$;
CREATE OR REPLACE FUNCTION auth_member_to_membership() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN IF TG_OP IN ('UPDATE', 'DELETE') THEN UPDATE memberships SET status = 'revoked' WHERE company_id = OLD."organizationId" AND subject = OLD."userId"; END IF; IF TG_OP = 'DELETE' THEN DELETE FROM linked_numbers WHERE company_id = OLD."organizationId" AND subject = OLD."userId"; DELETE FROM whatsapp_link_codes WHERE company_id = OLD."organizationId" AND subject = OLD."userId"; RETURN OLD; END IF; INSERT INTO memberships (company_id, subject, role, status, shop_ids) SELECT NEW."organizationId", NEW."userId", NEW.role, 'active', coalesce(jsonb_agg(shop_id ORDER BY ord), '[]'::jsonb) FROM company_shops WHERE company_id = NEW."organizationId" ON CONFLICT (company_id, subject) DO UPDATE SET role = excluded.role, status = 'active', shop_ids = excluded.shop_ids; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION auth_organization_to_company() FROM PUBLIC;
REVOKE ALL ON FUNCTION auth_member_to_membership() FROM PUBLIC;
DROP TRIGGER IF EXISTS auth_organization_to_company ON auth_organization;
CREATE TRIGGER auth_organization_to_company AFTER INSERT OR UPDATE OF name ON auth_organization
  FOR EACH ROW EXECUTE FUNCTION auth_organization_to_company();
DROP TRIGGER IF EXISTS auth_member_to_membership ON auth_member;
CREATE TRIGGER auth_member_to_membership AFTER INSERT OR UPDATE OR DELETE ON auth_member
  FOR EACH ROW EXECUTE FUNCTION auth_member_to_membership();

-- Sign-in tables: only Better Auth's role may use them.
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['auth_user','auth_session','auth_account','auth_verification','auth_organization','auth_member','auth_invitation','auth_rate_limit'] LOOP EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t); EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t); EXECUTE format('DROP POLICY IF EXISTS sign_in_only ON %I', t); EXECUTE format('CREATE POLICY sign_in_only ON %I TO expiry_auth USING (true) WITH CHECK (true)', t); EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO expiry_auth', t); END LOOP; END $$;

-- Company tables: only the ledger's role, and row-level security decides which rows.
GRANT SELECT, INSERT, UPDATE, DELETE ON companies, company_shops, memberships, linked_numbers, whatsapp_link_codes, stock, bills, postings, idempotency, decisions, intents, audit_log, evidence, case_records, proposals, approval_links, refusals, events, expiry_runs, matters, return_drafts, outbox, handled_events TO expiry_app;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO expiry_app;
