-- Run only in the transaction opened by church-fixture.sql on native recovery.
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated' then
    raise exception 'Isolated recovery only.';
  end if;
end $$;
create temporary table cf as select gen_random_uuid() manager, gen_random_uuid() guardian, gen_random_uuid() other,
 gen_random_uuid() church, gen_random_uuid() billing, gen_random_uuid() home, gen_random_uuid() other_home,
 gen_random_uuid() subscription;
create temporary table proof(label text);
create temporary table issued(payload jsonb);
grant select on cf to authenticated,anon,service_role;
grant select,insert on proof to authenticated,anon,service_role;
grant select,insert on issued to authenticated;
create function pg_temp.expect(value boolean,label text) returns void language plpgsql as $$
begin
  if value is distinct from true then raise exception 'Failed %',label; end if;
  insert into proof values(label);
end $$;
create function pg_temp.denied(command text,expected text,label text) returns void language plpgsql as $$
begin
  begin
    execute command;
  exception when others then
    if sqlerrm not like expected then raise; end if;
    insert into proof values(label);
    return;
  end;
  raise exception 'Unexpected success %',label;
end $$;
grant execute on function pg_temp.expect(boolean,text),pg_temp.denied(text,text,text) to authenticated,anon,service_role;

insert into auth.users(id,raw_app_meta_data,raw_user_meta_data)
  select unnest(array[manager,guardian,other]),'{}','{}' from cf;
insert into public.households(id,name,created_by)
  select billing,'Synthetic billing',manager from cf union all
  select home,'Synthetic family',guardian from cf union all
  select other_home,'Synthetic other',other from cf;
insert into public.organizations(id,name,organization_key,organization_type,created_by)
  select church,'Synthetic church','church-test','church',manager from cf;
insert into public.child_profiles(household_id,display_name,created_by)
  select home,'Synthetic child',guardian from cf;
insert into public.household_subscriptions(id,household_id,plan_id,status,provider,provider_subscription_id,current_period_start,current_period_end)
  select subscription,billing,id,'active','nmi_test','fixture-sub',now()-interval '1 day',now()+interval '1 day'
  from cf,public.membership_plans where plan_key='church';

set local role anon;
select pg_temp.denied('select public.club_church(null)','permission denied%','anonymous tag denied');
select pg_temp.denied('select public.club_church_seats(null)','permission denied%','anonymous manager denied');
reset role;
select set_config('request.jwt.claim.sub',guardian::text,true) from cf;
set local role authenticated;
select pg_temp.expect(
  array(select public.club_church_quote(n) from unnest(array[0,1,3,4,7,8,14,15]) n)
    = array[4999,6998,6998,7998,7998,10997,10997,13996]::bigint[], 'base, both bands, repeats');
select pg_temp.denied('select public.club_church_quote(-1)','Enter a whole%','invalid count denied');
select pg_temp.denied('select * from private.club_church_links','permission denied%','links private');
select pg_temp.denied('select * from private.club_church_allocations','permission denied%','allocations private');
select pg_temp.denied('select * from private.club_church_receipts','permission denied%','receipts private');
select pg_temp.denied('select private.record_church_test_receipt(null,null,null,null,null)','permission denied%','guardian cannot fund');
select pg_temp.denied('select public.club_church(other_home) from cf','Parent or guardian%','households isolated');
select pg_temp.denied('select public.club_church_seats(church) from cf','Church manager%','non-manager denied');
select pg_temp.denied('select public.club_church(home,''missing'') from cf','Check the church%','bad tag denied');
select pg_temp.expect(public.club_church(home,' church-test ')->>'tag'='church-test','self-pay link') from cf;
select pg_temp.expect(not private.household_has_active_entitlement(home,'digital_books'),'tag conveys no entitlement') from cf;
select pg_temp.expect(not exists (select from public.organization_members),'tag conveys no membership') from cf;
reset role;
select set_config('request.jwt.claim.sub',manager::text,true) from cf;
set local role authenticated;
select pg_temp.denied('select public.club_church_seats(church,1) from cf','Check the number%','no receipt no allocation');
select pg_temp.expect(not private.household_has_active_entitlement(billing,'digital_books'),'base plan has no seats') from cf;
reset role;
set local request.jwt.claims='{"role":"service_role"}';
set local role service_role;
select pg_temp.denied('select private.record_church_test_receipt(church,subscription,''fixture-charge'',3,4999) from cf',
  'Review the church%','incorrect charge denied');
select private.record_church_test_receipt(church,subscription,'fixture-charge',3,6998) from cf;
select private.record_church_test_receipt(church,subscription,'fixture-charge',3,6998) from cf;
select pg_temp.denied('select private.record_church_test_receipt(church,subscription,''fixture-charge'',1,6998) from cf',
  'Receipt already%','conflicting replay denied');
reset role;
set local request.jwt.claims='{}';
select pg_temp.expect((select count(*)=1 from private.club_church_receipts),'receipt idempotency');
set local role authenticated;
insert into issued select public.club_church_seats(church,1) from cf;
select pg_temp.expect(payload->>'capacity'='3' and length(payload->>'code')=32,'issue one private code') from issued;
select pg_temp.denied('select public.club_church_seats(church,3) from cf','Check the number%','overbooking denied');
reset role;
select set_config('request.jwt.claim.sub',guardian::text,true) from cf;
set local role authenticated;
select pg_temp.denied('select public.club_church(home,''church-test'',''wrong'') from cf','Check the coverage%','bad code denied');
select pg_temp.expect(public.club_church(home,'church-test',payload->>'code')->>'seats'='1','one-time code redeemed') from cf,issued;
select pg_temp.expect(private.household_has_active_entitlement(home,'digital_books'),'sponsored access active') from cf;
reset role;
select pg_temp.denied('insert into public.child_profiles(household_id,display_name,created_by) select home,''Synthetic extra'',guardian from cf',
 'Choose a plan%','sponsorship child cap');
select set_config('request.jwt.claim.sub',other::text,true) from cf;
set local role authenticated;
select pg_temp.denied('select public.club_church(other_home,''church-test'',payload->>''code'') from cf,issued',
 'Check the coverage%','second redemption denied');
select pg_temp.expect(public.club_church(other_home)->>'tag' is null,'failed claim rolls back link') from cf;
reset role;
select set_config('request.jwt.claim.sub',manager::text,true) from cf;
set local role authenticated;
select pg_temp.expect(public.club_church_seats(church)::text not like '%'||home||'%' and
 public.club_church_seats(church)->>'code' is null,'manager receives no household or plaintext code') from cf;
select pg_temp.expect(public.club_church_seats(church,null,(payload->>'reference')::uuid)->'reservations'='[]'::jsonb,'release seats') from cf,issued;
reset role;
select pg_temp.expect(not exists(select from public.household_entitlement_grants),'released grant revoked');
truncate issued;
set local role authenticated;
insert into issued select public.club_church_seats(church,3) from cf;
reset role;
select set_config('request.jwt.claim.sub',guardian::text,true) from cf;
set local role authenticated;
select pg_temp.expect(public.club_church(home,'church-test',payload->>'code')->>'seats'='3','reallocate released seats') from cf,issued;
reset role;
update public.household_subscriptions set current_period_end=now()+interval '31 days' where provider='nmi_test';
select pg_temp.expect((select ends_at=now()+interval '1 day' from public.household_entitlement_grants),'period change alone cannot renew');
set local request.jwt.claims='{"role":"service_role"}';
set local role service_role;
select private.record_church_test_receipt(church,subscription,'fixture-renewal',3,6998) from cf;
reset role;
set local request.jwt.claims='{}';
select pg_temp.expect((select ends_at=now()+interval '31 days' from public.household_entitlement_grants),'verified renewal');
update public.household_subscriptions set status='canceled' where provider='nmi_test';
select pg_temp.expect(not exists(select from public.household_entitlement_grants),'cancellation revokes coverage');
set local role authenticated;
select pg_temp.expect(public.club_church(home,'')->>'tag' is null,'guardian disconnect') from cf;
reset role;
insert into public.household_subscriptions(household_id,plan_id,status)
  select home,id,'active' from cf,public.membership_plans where plan_key='premium';
select pg_temp.denied('insert into public.child_profiles(household_id,display_name,created_by) select home,''Synthetic extra'',guardian from cf',
 'Choose a plan%','one child cap');
update public.household_subscriptions set plan_id=(select id from public.membership_plans where plan_key='family_3')
 where plan_id=(select id from public.membership_plans where plan_key='premium');
insert into public.child_profiles(household_id,display_name,created_by)
  select home,'Synthetic extra',guardian from cf,generate_series(1,2);
select pg_temp.denied('insert into public.child_profiles(household_id,display_name,created_by) select home,''Synthetic extra'',guardian from cf',
 'Choose a plan%','three child cap');
update public.household_subscriptions set plan_id=(select id from public.membership_plans where plan_key='family_7')
 where plan_id=(select id from public.membership_plans where plan_key='family_3');
insert into public.child_profiles(household_id,display_name,created_by)
  select home,'Synthetic extra',guardian from cf,generate_series(1,4);
select pg_temp.denied('insert into public.child_profiles(household_id,display_name,created_by) select home,''Synthetic extra'',guardian from cf',
 'Choose a plan%','seven child cap');
select pg_temp.denied('update public.household_subscriptions set plan_id=(select id from public.membership_plans where plan_key=''family_3'')
  where plan_id=(select id from public.membership_plans where plan_key=''family_7'')','Choose a plan%','downgrade denied');
update public.membership_plans set child_limit=8 where church_band='repeat';
select pg_temp.expect(public.club_church_quote(8)=7998 and public.club_church_quote(9)=10997,'configurable band size');
select count(*) as checks,array_agg(label) as passed from proof;
rollback;
