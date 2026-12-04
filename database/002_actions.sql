BEGIN;
CREATE TABLE IF NOT EXISTS nexus_external_actions(id uuid PRIMARY KEY,user_id uuid NOT NULL REFERENCES nexus_users ON DELETE CASCADE,connection_id uuid NOT NULL,kind text NOT NULL CHECK(kind IN ('reply','event')),state text NOT NULL CHECK(state IN ('pending','succeeded','unknown')),created_at timestamptz NOT NULL DEFAULT now(), FOREIGN KEY(user_id,connection_id) REFERENCES nexus_connections(user_id,id));
ALTER TABLE nexus_external_actions ENABLE ROW LEVEL SECURITY;
CREATE INDEX IF NOT EXISTS nexus_external_actions_owner ON nexus_external_actions(user_id,created_at);
COMMIT;
