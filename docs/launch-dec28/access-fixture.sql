-- Native adapter only. In order, access-fixture.sql, access.sql, access-test.sql.
begin;
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated' or exists(select 1 from auth.users)
  then raise exception 'Use an empty isolated recovery database'; end if;
end $$;
insert into public.membership_plans(plan_key,name) values('free','Synthetic free'),('premium','Synthetic premium');
insert into public.entitlement_definitions(entitlement_key,name) values('full_challenge_library','Synthetic challenges'),('club_access','Synthetic core');
insert into public.plan_entitlements(plan_id,entitlement_key)
  select id,'club_access' from public.membership_plans;
insert into public.plan_entitlements(plan_id,entitlement_key)
  select id,k from public.membership_plans, unnest(array['digital_books','full_challenge_library']) k where plan_key='premium';
