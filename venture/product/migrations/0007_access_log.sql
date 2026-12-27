-- Step 33: who signed in and who changed access, the owner's monthly check of who has access, and a
-- daily clean-up of sign-in data that has run out. What people do with bills and stock is already in
-- the ledger's own decisions and evidence, so it is not copied here.
-- The database writes the log itself, in the same transaction as the change, so a change made outside the
-- app is written down too. Functions stay on one line because scripts/apply-migration.mjs splits at semicolons.

CREATE TABLE IF NOT EXISTS access_log (
  ord bigserial PRIMARY KEY,
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  at timestamptz NOT NULL DEFAULT now(),
  -- The person's ID, or null when it was not done by someone signed in to the app.
  actor text,
  action text NOT NULL CHECK (action IN ('signed_in', 'shop_created', 'shop_renamed', 'person_invited', 'person_joined', 'role_changed', 'person_removed', 'phone_linked', 'phone_unlinked', 'ai_app_connected', 'changed_directly')),
  subject text,
  detail text
);
CREATE INDEX IF NOT EXISTS access_log_company_idx ON access_log (company_id, ord DESC);

CREATE TABLE IF NOT EXISTS access_reviews (
  company_id text NOT NULL REFERENCES companies (company_id) ON DELETE CASCADE,
  period text NOT NULL CHECK (period ~ '^[0-9]{4}-[0-9]{2}$'),
  confirmed_by text NOT NULL,
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  people jsonb NOT NULL,
  PRIMARY KEY (company_id, period)
);

ALTER TABLE access_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_log FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON access_log;
CREATE POLICY tenant_isolation ON access_log
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));
ALTER TABLE access_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_reviews FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS tenant_isolation ON access_reviews;
CREATE POLICY tenant_isolation ON access_reviews
  USING (company_id = current_setting('app.company_id', true))
  WITH CHECK (company_id = current_setting('app.company_id', true));

-- The product can read the log but not write it, and can add a review but never change one.
GRANT SELECT ON access_log TO expiry_app;
GRANT SELECT, INSERT ON access_reviews TO expiry_app;

-- Only added to, whatever role connects. Rows go only when the whole company is deleted.
CREATE OR REPLACE FUNCTION access_log_append_only() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF TG_OP = 'DELETE' AND pg_trigger_depth() > 1 THEN RETURN OLD; END IF; RAISE EXCEPTION '% is append-only', TG_TABLE_NAME; END $$;
DROP TRIGGER IF EXISTS access_log_append_only ON access_log;
CREATE TRIGGER access_log_append_only BEFORE UPDATE OR DELETE ON access_log
  FOR EACH ROW EXECUTE FUNCTION access_log_append_only();
DROP TRIGGER IF EXISTS access_reviews_append_only ON access_reviews;
CREATE TRIGGER access_reviews_append_only BEFORE UPDATE OR DELETE ON access_reviews
  FOR EACH ROW EXECUTE FUNCTION access_log_append_only();

-- Nothing is written for a company that is being deleted.
CREATE OR REPLACE FUNCTION note_access(company text, who text, what text, whom text, more text) RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public, pg_temp AS $$ INSERT INTO access_log (company_id, actor, action, subject, detail) SELECT company, who, what, whom, left(more, 60) WHERE EXISTS (SELECT 1 FROM companies WHERE company_id = company) $$;
CREATE OR REPLACE FUNCTION log_sign_in() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN PERFORM note_access("organizationId", NEW."userId", 'signed_in', NULL, NULL) FROM auth_member WHERE "userId" = NEW."userId"; RETURN NULL; END $$;
CREATE OR REPLACE FUNCTION log_shop() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN IF TG_OP = 'INSERT' THEN PERFORM note_access(NEW.id, nullif(current_setting('app.actor', true), ''), 'shop_created', NULL, NULL); ELSIF NEW.name IS DISTINCT FROM OLD.name THEN PERFORM note_access(NEW.id, nullif(current_setting('app.actor', true), ''), 'shop_renamed', NULL, NULL); END IF; RETURN NULL; END $$;
CREATE OR REPLACE FUNCTION log_member() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ DECLARE who text := nullif(current_setting('app.actor', true), ''); BEGIN IF TG_OP = 'INSERT' THEN PERFORM note_access(NEW."organizationId", who, 'person_joined', NEW."userId", NEW.role); ELSIF TG_OP = 'DELETE' THEN PERFORM note_access(OLD."organizationId", who, 'person_removed', OLD."userId", OLD.role); ELSIF NEW.role IS DISTINCT FROM OLD.role THEN PERFORM note_access(NEW."organizationId", who, 'role_changed', NEW."userId", OLD.role || ' to ' || NEW.role); END IF; RETURN NULL; END $$;
CREATE OR REPLACE FUNCTION log_invitation() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN PERFORM note_access(NEW."organizationId", nullif(current_setting('app.actor', true), ''), 'person_invited', NULL, NEW.role); RETURN NULL; END $$;
CREATE OR REPLACE FUNCTION log_ai_app() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN PERFORM note_access(m."organizationId", NEW."userId", 'ai_app_connected', NULL, (SELECT name FROM auth_oauth_client WHERE "clientId" = NEW."clientId")) FROM auth_member m WHERE m."userId" = NEW."userId"; RETURN NULL; END $$;
-- A phone is linked or unlinked by its own person, unless the app says who else did it, or it was done outside the app.
CREATE OR REPLACE FUNCTION log_phone() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ DECLARE who text := nullif(current_setting('app.actor', true), ''); BEGIN IF current_setting('role') <> 'none' THEN who := coalesce(who, CASE WHEN TG_OP = 'INSERT' THEN NEW.subject ELSE OLD.subject END); END IF; IF TG_OP = 'INSERT' THEN PERFORM note_access(NEW.company_id, who, 'phone_linked', NEW.subject, NULL); ELSE PERFORM note_access(OLD.company_id, who, 'phone_unlinked', OLD.subject, NULL); END IF; RETURN NULL; END $$;
-- The ledger's own copy of who may do what changes only through the sign-in tables. Anything else is written down.
CREATE OR REPLACE FUNCTION log_direct_change() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ BEGIN PERFORM note_access(NEW.company_id, NULL, 'changed_directly', NEW.subject, NEW.role || ', ' || NEW.status); RETURN NULL; END $$;

-- Triggers run in name order, so these come after the ones that make the company.
DROP TRIGGER IF EXISTS zz_access_log ON auth_session;
CREATE TRIGGER zz_access_log AFTER INSERT ON auth_session FOR EACH ROW EXECUTE FUNCTION log_sign_in();
DROP TRIGGER IF EXISTS zz_access_log ON auth_organization;
CREATE TRIGGER zz_access_log AFTER INSERT OR UPDATE ON auth_organization FOR EACH ROW EXECUTE FUNCTION log_shop();
DROP TRIGGER IF EXISTS zz_access_log ON auth_member;
CREATE TRIGGER zz_access_log AFTER INSERT OR UPDATE OR DELETE ON auth_member FOR EACH ROW EXECUTE FUNCTION log_member();
DROP TRIGGER IF EXISTS zz_access_log ON auth_invitation;
CREATE TRIGGER zz_access_log AFTER INSERT ON auth_invitation FOR EACH ROW EXECUTE FUNCTION log_invitation();
DROP TRIGGER IF EXISTS zz_access_log ON auth_oauth_consent;
CREATE TRIGGER zz_access_log AFTER INSERT ON auth_oauth_consent FOR EACH ROW EXECUTE FUNCTION log_ai_app();
DROP TRIGGER IF EXISTS zz_access_log ON linked_numbers;
CREATE TRIGGER zz_access_log AFTER INSERT OR DELETE ON linked_numbers FOR EACH ROW EXECUTE FUNCTION log_phone();
DROP TRIGGER IF EXISTS zz_access_log ON memberships;
CREATE TRIGGER zz_access_log AFTER INSERT OR UPDATE ON memberships FOR EACH ROW WHEN (pg_trigger_depth() = 0) EXECUTE FUNCTION log_direct_change();

-- Deletes only what has already run out, and answers with how many of each. Rate-limit rows hold a network address.
CREATE OR REPLACE FUNCTION forget_expired() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$ DECLARE result jsonb := '{}'; n integer; BEGIN DELETE FROM auth_oauth_access_token WHERE "expiresAt" < now(); GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('accessTokens', n); DELETE FROM auth_oauth_refresh_token WHERE "expiresAt" < now(); GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('refreshTokens', n); DELETE FROM auth_oauth_client_assertion WHERE "expiresAt" < now(); DELETE FROM auth_session WHERE "expiresAt" < now(); GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('sessions', n); DELETE FROM auth_verification WHERE "expiresAt" < now(); GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('checks', n); DELETE FROM auth_invitation WHERE "expiresAt" < now(); GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('invitations', n); DELETE FROM auth_rate_limit WHERE "lastRequest" < (extract(epoch FROM now()) - 86400) * 1000; GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('rateLimits', n); DELETE FROM whatsapp_link_codes WHERE expires_at < extract(epoch FROM now()) * 1000; GET DIAGNOSTICS n = ROW_COUNT; result := result || jsonb_build_object('linkCodes', n); RETURN result; END $$;
REVOKE ALL ON FUNCTION note_access(text, text, text, text, text), log_sign_in(), log_shop(), log_member(), log_invitation(), log_ai_app(), log_phone(), log_direct_change(), forget_expired() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION forget_expired() TO expiry_app;
