-- Run only with the disposable native recovery adapter, as a single transaction.
-- Concatenate reader-test-setup.sql, reader.sql and reader-test.sql in that order.
begin;
do $$ begin
  if current_setting('dc.recovery_mode', true) is distinct from 'isolated'
    or to_regclass('auth.sessions') is not null or exists(select from auth.users)
  then raise exception 'An empty native recovery database is required'; end if;
end $$;
-- Native recovery omits Auth sessions. Only these three fields are read.
create table auth.sessions(id uuid primary key, user_id uuid not null, not_after timestamptz);
