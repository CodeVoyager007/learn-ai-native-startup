-- Step 21: sign-in for AI apps (Better Auth 1.7.32 with @better-auth/mcp 1.7.32). It adds eight
-- sign-in tables and changes no existing table. They hold registered AI apps, what each person
-- agreed to, and hashed refresh tokens. No shop data is kept here, and no company ID: the company
-- is looked up from the person's membership on every call.
-- The DO block stays on one line because scripts/apply-migration.mjs splits at line-ending semicolons.

CREATE TABLE IF NOT EXISTS auth_jwks (
  id text PRIMARY KEY,
  "publicKey" text NOT NULL,
  "privateKey" text NOT NULL,
  "createdAt" timestamptz NOT NULL,
  "expiresAt" timestamptz,
  alg text,
  crv text
);

CREATE TABLE IF NOT EXISTS auth_oauth_client (
  id text PRIMARY KEY,
  "clientId" text NOT NULL UNIQUE,
  "clientSecret" text,
  "clientDiscoveryId" text,
  disabled boolean,
  "skipConsent" boolean,
  "enableEndSession" boolean,
  "subjectType" text,
  scopes jsonb,
  "clientCredentialsScopes" jsonb,
  "userId" text REFERENCES auth_user (id) ON DELETE CASCADE,
  "createdAt" timestamptz,
  "updatedAt" timestamptz,
  name text,
  uri text,
  icon text,
  contacts jsonb,
  tos text,
  policy text,
  "softwareId" text,
  "softwareVersion" text,
  "softwareStatement" text,
  "redirectUris" jsonb NOT NULL,
  "postLogoutRedirectUris" jsonb,
  "backchannelLogoutUri" text,
  "backchannelLogoutSessionRequired" boolean,
  "tokenEndpointAuthMethod" text,
  "applicationType" text,
  jwks text,
  "jwksUri" text,
  "grantTypes" jsonb,
  "responseTypes" jsonb,
  "requirePKCE" boolean,
  "dpopBoundAccessTokens" boolean,
  "referenceId" text,
  metadata jsonb
);
CREATE INDEX IF NOT EXISTS auth_oauth_client_user_id_idx ON auth_oauth_client ("userId");

CREATE TABLE IF NOT EXISTS auth_oauth_resource (
  id text PRIMARY KEY,
  identifier text NOT NULL UNIQUE,
  name text NOT NULL,
  "accessTokenTtl" integer,
  "refreshTokenTtl" integer,
  "signingAlgorithm" text,
  "signingKeyId" text,
  "allowedScopes" jsonb,
  "customClaims" jsonb,
  "dpopBoundAccessTokensRequired" boolean,
  disabled boolean,
  "createdAt" timestamptz,
  "updatedAt" timestamptz,
  "policyVersion" integer,
  metadata jsonb
);

CREATE TABLE IF NOT EXISTS auth_oauth_client_resource (
  id text PRIMARY KEY,
  "clientId" text NOT NULL REFERENCES auth_oauth_client ("clientId") ON DELETE CASCADE,
  "resourceId" text NOT NULL REFERENCES auth_oauth_resource (identifier) ON DELETE CASCADE,
  metadata jsonb,
  "createdAt" timestamptz,
  UNIQUE ("clientId", "resourceId")
);
CREATE INDEX IF NOT EXISTS auth_oauth_client_resource_resource_id_idx ON auth_oauth_client_resource ("resourceId");

CREATE TABLE IF NOT EXISTS auth_oauth_refresh_token (
  id text PRIMARY KEY,
  token text NOT NULL UNIQUE,
  "clientId" text NOT NULL REFERENCES auth_oauth_client ("clientId") ON DELETE CASCADE,
  "sessionId" text REFERENCES auth_session (id) ON DELETE SET NULL,
  "userId" text NOT NULL REFERENCES auth_user (id) ON DELETE CASCADE,
  "referenceId" text,
  "authorizationCodeId" text,
  resources jsonb,
  "requestedUserInfoClaims" jsonb,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL,
  revoked timestamptz,
  "rotatedAt" timestamptz,
  "rotationReplayResponse" text,
  "rotationReplayExpiresAt" timestamptz,
  "authTime" timestamptz,
  confirmation jsonb,
  scopes jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_oauth_refresh_token_client_id_idx ON auth_oauth_refresh_token ("clientId");
CREATE INDEX IF NOT EXISTS auth_oauth_refresh_token_session_id_idx ON auth_oauth_refresh_token ("sessionId");
CREATE INDEX IF NOT EXISTS auth_oauth_refresh_token_user_id_idx ON auth_oauth_refresh_token ("userId");
CREATE INDEX IF NOT EXISTS auth_oauth_refresh_token_authorization_code_id_idx ON auth_oauth_refresh_token ("authorizationCodeId");

CREATE TABLE IF NOT EXISTS auth_oauth_access_token (
  id text PRIMARY KEY,
  token text NOT NULL UNIQUE,
  "clientId" text NOT NULL REFERENCES auth_oauth_client ("clientId") ON DELETE CASCADE,
  "sessionId" text REFERENCES auth_session (id) ON DELETE SET NULL,
  "userId" text REFERENCES auth_user (id) ON DELETE CASCADE,
  "referenceId" text,
  "authorizationCodeId" text,
  resources jsonb,
  "requestedUserInfoClaims" jsonb,
  "refreshId" text REFERENCES auth_oauth_refresh_token (id) ON DELETE CASCADE,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL,
  revoked timestamptz,
  confirmation jsonb,
  scopes jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_oauth_access_token_client_id_idx ON auth_oauth_access_token ("clientId");
CREATE INDEX IF NOT EXISTS auth_oauth_access_token_session_id_idx ON auth_oauth_access_token ("sessionId");
CREATE INDEX IF NOT EXISTS auth_oauth_access_token_user_id_idx ON auth_oauth_access_token ("userId");
CREATE INDEX IF NOT EXISTS auth_oauth_access_token_authorization_code_id_idx ON auth_oauth_access_token ("authorizationCodeId");
CREATE INDEX IF NOT EXISTS auth_oauth_access_token_refresh_id_idx ON auth_oauth_access_token ("refreshId");

CREATE TABLE IF NOT EXISTS auth_oauth_consent (
  id text PRIMARY KEY,
  "clientId" text NOT NULL REFERENCES auth_oauth_client ("clientId") ON DELETE CASCADE,
  "userId" text REFERENCES auth_user (id) ON DELETE CASCADE,
  "referenceId" text,
  resources jsonb,
  "requestedUserInfoClaims" jsonb,
  scopes jsonb NOT NULL,
  "createdAt" timestamptz NOT NULL,
  "updatedAt" timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_oauth_consent_client_id_idx ON auth_oauth_consent ("clientId");
CREATE INDEX IF NOT EXISTS auth_oauth_consent_user_id_idx ON auth_oauth_consent ("userId");

CREATE TABLE IF NOT EXISTS auth_oauth_client_assertion (
  id text PRIMARY KEY,
  "expiresAt" timestamptz NOT NULL
);

-- Only Better Auth's role may use them, as with the other sign-in tables.
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['auth_jwks','auth_oauth_client','auth_oauth_resource','auth_oauth_client_resource','auth_oauth_refresh_token','auth_oauth_access_token','auth_oauth_consent','auth_oauth_client_assertion'] LOOP EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t); EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t); EXECUTE format('DROP POLICY IF EXISTS sign_in_only ON %I', t); EXECUTE format('CREATE POLICY sign_in_only ON %I TO expiry_auth USING (true) WITH CHECK (true)', t); EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON %I TO expiry_auth', t); END LOOP; END $$;
