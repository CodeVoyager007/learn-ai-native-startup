-- Step 32: from what date a shop's document applies, and which older one it replaces. A replaced document leaves the
-- search and stays here for the shop's records (src/search/in-force.ts decides, each time someone asks).
ALTER TABLE documents ADD COLUMN IF NOT EXISTS applies_from date;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS replaces text;
ALTER TABLE documents DROP CONSTRAINT IF EXISTS documents_replaces_fkey;
-- The shop is part of the key, so a document can never replace one of another shop.
ALTER TABLE documents ADD CONSTRAINT documents_replaces_fkey FOREIGN KEY (company_id, replaces) REFERENCES documents (company_id, document_id);
ALTER TABLE documents DROP CONSTRAINT IF EXISTS documents_replaces_other;
ALTER TABLE documents ADD CONSTRAINT documents_replaces_other CHECK (replaces <> document_id);
GRANT UPDATE (applies_from, replaces) ON documents TO expiry_app;
