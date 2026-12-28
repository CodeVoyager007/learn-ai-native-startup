-- Step 32: who can approve in this shop, by name, for a question such as "can his brother approve?".
-- The app's role can't read the sign-in tables. This answers only for the shop set in this transaction, and only with
-- the names and roles of its approvers: no email, no ID, and nobody who can't approve.
-- Functions stay on one line because scripts/apply-migration.mjs splits at semicolons.
CREATE OR REPLACE FUNCTION shop_approvers() RETURNS TABLE (name text, role text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$ SELECT u.name, m.role FROM memberships m JOIN companies c ON c.company_id = m.company_id JOIN auth_user u ON u.id = m.subject WHERE m.company_id = current_setting('app.company_id', true) AND c.status = 'active' AND m.status = 'active' AND m.role IN ('owner', 'reviewer') ORDER BY m.role, u.name $$;
REVOKE ALL ON FUNCTION shop_approvers() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION shop_approvers() TO expiry_app;
