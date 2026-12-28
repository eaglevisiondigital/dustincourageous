-- Isolated native recovery only. Run church-fixture.sql, church.sql, billing.sql,
-- billing-test.sql in one connection. Everything rolls back, including the DDL.
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated' then
    raise exception 'Isolated recovery only.';
  end if;
end $$;
create temporary table test_orders as
select sku,monthly,monthly+extra initial,gen_random_uuid() buyer,gen_random_uuid() home,
  gen_random_uuid() ord,gen_random_uuid() checkout,gen_random_uuid() product,gen_random_uuid() church
from (values ('CLUB-CHILD',995,0),('CLUB-FAMILY',1999,2498),('CLUB-FAMILY-7',2999,0),
             ('CLUB-MINISTRY',10997,0)) p(sku,monthly,extra);
create temporary table proof(label text);
grant select on test_orders to authenticated,service_role,anon;
grant select,insert on proof to authenticated,service_role,anon;
create function pg_temp.check_result(value boolean,label text) returns void language plpgsql as $$
begin
  if value is distinct from true then raise exception 'FAILED %',label; end if;
  insert into proof values(label);
end $$;
create function pg_temp.reject(command text,expected text,label text) returns void language plpgsql as $$
begin
  begin execute command;
  exception when others then
    if sqlerrm not like expected then raise; end if;
    insert into proof values(label); return;
  end;
  raise exception 'Unexpected success %',label;
end $$;
create function pg_temp.apply_receipt(
  sku_key text,kind text default 'initial',event_key text default null,transaction_key text default null,
  start_at timestamptz default now(),end_at timestamptz default now()+interval '30 days',
  amount integer default null,monthly_amount integer default null,provider text default 'nmi_test',
  currency text default 'USD',sub text default null,hosted text default null
) returns text language sql as $$
  select public.reconcile_club_test(provider,coalesce(event_key,kind||'-'||sku),kind,checkout,
    coalesce(hosted,'checkout-'||sku),coalesce(sub,'subscription-'||sku),
    case when kind in ('initial','renewal') then coalesce(transaction_key,'payment-'||kind||'-'||sku) end,
    currency,coalesce(amount,case when kind='initial' then initial when kind='renewal' then monthly else 0 end),
    coalesce(monthly_amount,monthly),start_at,end_at) from test_orders where sku=sku_key
$$;
grant execute on function pg_temp.check_result(boolean,text),pg_temp.reject(text,text,text),
  pg_temp.apply_receipt(text,text,text,text,timestamptz,timestamptz,integer,integer,text,text,text,text)
  to authenticated,service_role,anon;

insert into auth.users(id,raw_app_meta_data,raw_user_meta_data)
  select buyer,'{}','{}' from test_orders;
insert into public.households(id,name,created_by) select home,'Synthetic billing',buyer from test_orders;
insert into public.organizations(id,name,organization_key,organization_type,created_by)
  select church,'Synthetic church','test-church','church',buyer from test_orders where sku='CLUB-MINISTRY';
insert into public.products(id,product_key,sku,name,product_type,status,base_price_cents,track_inventory)
  select product,product::text,sku,'Synthetic subscription','digital','draft',monthly,false from test_orders;
insert into public.orders(id,household_id,purchaser_user_id,status,payment_provider,subtotal_cents,total_cents)
  select ord,home,buyer,'pending_payment','nmi_test',initial,initial from test_orders;
insert into public.order_items(order_id,product_id,quantity,unit_price_cents,line_total_cents,
                               product_name_snapshot,sku_snapshot,metadata)
  select ord,product,1,monthly,monthly,'Synthetic plan',sku,
    case when sku='CLUB-MINISTRY' then jsonb_build_object('church_id',church,'covered_kids',8) else '{}' end
  from test_orders;
insert into public.products(product_key,sku,name,product_type,status,base_price_cents,track_inventory)
  values('book_fixture','BOOK-FIXTURE','Synthetic book','digital','draft',2498,false);
insert into public.order_items(order_id,product_id,quantity,unit_price_cents,line_total_cents,product_name_snapshot,sku_snapshot)
  select t.ord,p.id,1,2498,2498,p.name,p.sku from test_orders t,public.products p
    where p.sku='BOOK-FIXTURE' and t.sku='CLUB-FAMILY';
insert into public.checkout_sessions(id,order_id,household_id,user_id,status,payment_provider,provider_checkout_id)
  select checkout,ord,home,buyer,'provider_pending','nmi_test','checkout-'||sku from test_orders;
insert into private.checkout_handoff_attempts(checkout_session_id,provider,state,provider_checkout_id,checkout_url)
  select checkout,'nmi_test','finalized','checkout-'||sku,'https://checkout.invalid' from test_orders;

set local role anon;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'permission denied%','anonymous denied');
reset role;
set local role authenticated;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'permission denied%','guardian denied');
select pg_temp.reject('select * from private.club_test_events','permission denied%','no receipt reads');
reset role;
set local role service_role;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'Service authorization%','missing service claim denied');
set local request.jwt.claims='{"role":"service_role"}';
set local dc.recovery_mode='off';
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'Isolated TEST%','closed outside test database');
set local dc.recovery_mode='isolated';
select pg_temp.reject('select private.record_church_test_receipt(null,null,null,null,null)','permission denied%','no direct church funding');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'Completed TEST%','unpaid return cannot grant');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',provider=>'live')$q$,'Check the TEST%','other providers denied');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',currency=>'CAD')$q$,'Check the TEST%','USD only');
-- Use the recovered service-only provider operation under real role checks.
select public.mark_order_paid_from_provider(ord,'nmi_test','payment-initial-'||sku,
  p_provider_event_id=>'initial-'||sku,p_payload=>jsonb_build_object(
    'provider','nmi_test','event_id','initial-'||sku,'order_id',ord,'payment_id','payment-initial-'||sku,
    'status','paid','provider_checkout_id','checkout-'||sku,'amount_cents',initial,
    'subscription_id','subscription-'||sku,'currency','USD'))
  from test_orders;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-FAMILY',amount=>1999)$q$,'TEST charge%','mixed first charge includes book');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-FAMILY',monthly_amount=>4497)$q$,'TEST charge%','book cannot recur');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',hosted=>'checkout-CLUB-FAMILY')$q$,'Completed TEST%','checkout mismatch');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',transaction_key=>'bad')$q$,'Initial TEST%','payment mismatch');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',sub=>'bad')$q$,'Initial TEST%','subscription mismatch');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',event_key=>'not-processed')$q$,'Initial TEST%','unverified event');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',kind=>'renewal')$q$,'Original subscription%','no orphan renewals');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',end_at=>now()+interval '90 days')$q$,'Verified monthly%','monthly period enforced');
reset role;
update private.checkout_handoff_attempts set state='result_ready' where provider_checkout_id='checkout-CLUB-CHILD';
set local role service_role;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD')$q$,'Provider handoff%','unfinished handoff');
reset role;
update private.checkout_handoff_attempts set state='finalized' where provider_checkout_id='checkout-CLUB-CHILD';
select pg_temp.check_result(not exists (select from private.club_test_events),'denied events leave no receipts');
set local role service_role;
select pg_temp.check_result(pg_temp.apply_receipt(sku)='initial',sku||' initial') from test_orders;
select pg_temp.check_result(pg_temp.apply_receipt(sku)='duplicate',sku||' replay') from test_orders;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',amount=>9)$q$,'Conflicting event%','changed replay rejected');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',kind=>'renewal')$q$,'Renewal does%','overlap denied');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',kind=>'expired')$q$,'Terminal event%','early expiry denied');
reset role;
set local request.jwt.claims='{}';
select pg_temp.check_result((select seats=8 from private.club_church_terms),'eight confirmed church seats');
select set_config('request.jwt.claim.sub',buyer::text,true) from test_orders where sku='CLUB-CHILD';
set local role authenticated;
select pg_temp.check_result(private.household_has_active_entitlement(home,'digital_books'),'active household receives plan benefits')
  from test_orders where sku='CLUB-CHILD';
select pg_temp.check_result(not private.household_has_active_entitlement(home,'digital_books'),'foreign family denied')
  from test_orders where sku='CLUB-FAMILY';
reset role;
-- Simulate the next billing boundary only on this synthetic fixture.
update private.club_church_receipts set paid_until=now();
update public.household_subscriptions set current_period_start=now()-interval '30 days',current_period_end=now()
  where provider='nmi_test' and provider_subscription_id in ('subscription-CLUB-FAMILY','subscription-CLUB-FAMILY-7','subscription-CLUB-MINISTRY');
update private.club_test_events set period_start=now()-interval '30 days',period_end=now()
  where provider_subscription in ('subscription-CLUB-FAMILY','subscription-CLUB-FAMILY-7','subscription-CLUB-MINISTRY');
set local request.jwt.claims='{"role":"service_role"}';
set local role service_role;
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-FAMILY',kind=>'renewal',amount=>4497)$q$,'TEST charge%','no repeat merchandise');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-FAMILY',kind=>'renewal',transaction_key=>'payment-initial-CLUB-FAMILY')$q$,
  'Renewal does%','initial receipt cannot renew');
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-FAMILY',kind=>'renewal')='renewal','same subscription renewal');
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-FAMILY',kind=>'renewal')='duplicate','duplicate renewal');
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-FAMILY-7',kind=>'expired',start_at=>now()-interval '30 days',end_at=>now())='expired','expiry');
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-MINISTRY',kind=>'renewal')='renewal','church verified renewal');
reset role;
select pg_temp.check_result((select count(*)=2 from private.club_church_receipts),'two church receipts');
select pg_temp.check_result((select seats=8 and paid_until=now()+interval '30 days' from private.club_church_terms),'church renewed capacity');
set local role service_role;
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-MINISTRY',kind=>'canceled')='canceled','church cancellation');
reset role;
select pg_temp.check_result(not exists (select from private.club_church_terms),'church coverage terminated');
set local role service_role;
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-CHILD',kind=>'canceled')='canceled','cancel');
select pg_temp.check_result(pg_temp.apply_receipt('CLUB-CHILD')='duplicate','replay after cancel never restores access');
select pg_temp.reject($q$select pg_temp.apply_receipt('CLUB-CHILD',kind=>'renewal')$q$,'Subscription is not active%','canceled renewal denied');
reset role;
set local request.jwt.claims='{}';
set local role authenticated;
select pg_temp.check_result(not private.household_has_active_entitlement(home,'digital_books'),'cancel revokes plan benefits')
  from test_orders where sku='CLUB-CHILD';
reset role;
select pg_temp.check_result((select count(*)=4 from public.household_subscriptions where provider='nmi_test'),'one row per subscription');
select count(*) as checks,array_agg(label) as passed from proof;
rollback;
