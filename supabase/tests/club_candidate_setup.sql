-- CI only. Run inside the disposable recovery container AFTER all baseline checks.
-- No customer records, provider traffic, code batch or publication.
begin;
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated'
    or inet_server_addr() is not null
    or current_database()<>'postgres'
    or not exists(select from public.books where slug='dc-recovery-synthetic-book')
    or not exists(select from public.books where title='Synthetic HTTP book')
    or exists(select from public.membership_plans) or exists(select from cron.job where active)
    then raise exception 'Expected the local Club HTTP test container'; end if;
end $$;
insert into public.membership_plans(plan_key,name,monthly_price_cents)
  values ('free','Free membership',0),('premium','Synthetic premium',null);
insert into public.entitlement_definitions(entitlement_key,name)
  values ('club_access','Synthetic Club access') on conflict do nothing;
insert into public.plan_entitlements(plan_id,entitlement_key)
  select id,'club_access' from public.membership_plans;
insert into public.plan_entitlements(plan_id,entitlement_key)
  select id,k from public.membership_plans, unnest(array['digital_books','full_challenge_library','premium_content']) k
  where plan_key='premium';
insert into public.organizations(name,organization_key,organization_type,created_by)
  select 'CI test church','ci-church','church',user_id from public.app_admins where role='super_admin' limit 1;
-- The workflow appends all four proposals, reloads the local schema and commits
-- within the same psql session. supabase stop --no-backup discards the container.
