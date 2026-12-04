BEGIN;
ALTER TABLE nexus_connections ADD COLUMN IF NOT EXISTS disconnected_at timestamptz;
ALTER TABLE nexus_connections ADD COLUMN IF NOT EXISTS last_sync_at timestamptz;
ALTER TABLE nexus_tasks ADD COLUMN IF NOT EXISTS archived_at timestamptz;
-- Prevent a removed external task from being recreated silently on every synchronization.
CREATE TABLE IF NOT EXISTS nexus_task_exclusions(user_id uuid NOT NULL,connection_id uuid NOT NULL,external_ref text NOT NULL,PRIMARY KEY(user_id,connection_id,external_ref),FOREIGN KEY(user_id,connection_id) REFERENCES nexus_connections(user_id,id) ON DELETE CASCADE);
ALTER TABLE nexus_task_exclusions ENABLE ROW LEVEL SECURITY;
COMMIT;
