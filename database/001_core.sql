BEGIN;
CREATE TABLE IF NOT EXISTS nexus_users(id uuid PRIMARY KEY, google_subject text UNIQUE NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS nexus_sessions(token_hash text PRIMARY KEY, user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS nexus_connections(id uuid PRIMARY KEY, user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE, provider text NOT NULL CHECK(provider IN ('google','microsoft')), subject text NOT NULL, email text NOT NULL, scopes text NOT NULL, encrypted_tokens text NOT NULL, enabled jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,provider,subject), UNIQUE(user_id,id));
CREATE TABLE IF NOT EXISTS nexus_tasks(id uuid PRIMARY KEY, user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE, connection_id uuid, title text NOT NULL CHECK(length(title) BETWEEN 1 AND 150), description text NOT NULL DEFAULT '', stage integer NOT NULL DEFAULT 0 CHECK(stage BETWEEN 0 AND 4), due date, priority text NOT NULL DEFAULT 'normal' CHECK(priority IN ('low','normal','high')), external_ref text, updated_at timestamptz NOT NULL DEFAULT now(), FOREIGN KEY(user_id,connection_id) REFERENCES nexus_connections(user_id,id), UNIQUE(user_id,connection_id,external_ref));
CREATE TABLE IF NOT EXISTS nexus_bills(id uuid PRIMARY KEY,user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE, description text NOT NULL, amount_cents bigint NOT NULL CHECK(amount_cents>=0), due date NOT NULL, paid_at timestamptz, source_key text NOT NULL, UNIQUE(user_id,source_key));
CREATE TABLE IF NOT EXISTS nexus_audit(id bigserial PRIMARY KEY,user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE, action text NOT NULL, object_id uuid, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS nexus_sessions_exp ON nexus_sessions(expires_at);
CREATE INDEX IF NOT EXISTS nexus_tasks_owner ON nexus_tasks(user_id,stage,due);
CREATE INDEX IF NOT EXISTS nexus_bills_owner ON nexus_bills(user_id,due);
-- Backend-only: never grant these tables to browser roles. Enable RLS as defense in depth; runtime role policies required before production.
ALTER TABLE nexus_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE nexus_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE nexus_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE nexus_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE nexus_bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE nexus_audit ENABLE ROW LEVEL SECURITY;
COMMIT;
