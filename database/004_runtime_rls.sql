BEGIN;
-- Dedicated database only. The application authenticates sessions through its trusted
-- server connection, then runs business queries under the restricted runtime role.
DO $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='nexus_runtime') THEN
  CREATE ROLE nexus_runtime NOLOGIN NOINHERIT NOBYPASSRLS;
 END IF;
 IF EXISTS(SELECT 1 FROM pg_roles WHERE rolname='nexus_runtime' AND (rolsuper OR rolbypassrls OR rolcanlogin OR rolinherit)) THEN RAISE EXCEPTION 'Unsafe nexus_runtime role'; END IF;
END $$;
GRANT nexus_runtime TO CURRENT_USER;
GRANT USAGE ON SCHEMA public TO nexus_runtime;
GRANT SELECT,INSERT,UPDATE,DELETE ON nexus_connections,nexus_tasks,nexus_bills,nexus_audit,nexus_external_actions,nexus_task_exclusions TO nexus_runtime;
GRANT USAGE ON SEQUENCE nexus_audit_id_seq TO nexus_runtime;
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['nexus_connections','nexus_tasks','nexus_bills','nexus_audit','nexus_external_actions','nexus_task_exclusions'] LOOP
  EXECUTE format('REVOKE ALL ON TABLE %I FROM PUBLIC',t);
  EXECUTE format('DROP POLICY IF EXISTS nexus_owner ON %I',t);
  EXECUTE format('CREATE POLICY nexus_owner ON %I TO nexus_runtime USING (user_id = nullif(current_setting(''nexus.user_id'',true),'''')::uuid) WITH CHECK (user_id = nullif(current_setting(''nexus.user_id'',true),'''')::uuid)',t);
 END LOOP;
END $$;
REVOKE ALL ON nexus_users,nexus_sessions,nexus_migrations FROM PUBLIC,nexus_runtime;
COMMIT;
