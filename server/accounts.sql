-- A separate schema for app state. Do not give the public paper reader access.
CREATE SCHEMA IF NOT EXISTS prepatlas_accounts;
REVOKE ALL ON SCHEMA prepatlas_accounts FROM PUBLIC;
CREATE TABLE IF NOT EXISTS prepatlas_accounts.members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  google_sub text UNIQUE NOT NULL,
  email text NOT NULL,
  display_name text NOT NULL,
  picture text NOT NULL,
  last_login timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS prepatlas_accounts.sessions (
  digest text PRIMARY KEY,
  owner uuid NOT NULL REFERENCES prepatlas_accounts.members(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS prep_session_expiry ON prepatlas_accounts.sessions(expires_at);
CREATE TABLE IF NOT EXISTS prepatlas_accounts.progress (
  owner uuid NOT NULL REFERENCES prepatlas_accounts.members(id) ON DELETE CASCADE,
  slot text NOT NULL CHECK (octet_length(slot) BETWEEN 1 AND 800),
  revision uuid NOT NULL,
  payload text CHECK (octet_length(payload) <= 3800000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner, slot)
);
