-- Synthetic role and payment event tests. Never contact a merchant.
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated'
    or has_function_privilege('anon','public.kings_kids(uuid,text,text)','execute')
    or has_table_privilege('authenticated','private.kings_kids_codes','select,insert,update,delete')
  then raise exception 'Isolation and private ACLs required'; end if;
end $$;
create temp table buyers as select n,gen_random_uuid() actor,gen_random_uuid() home,gen_random_uuid() child,
  gen_random_uuid() product,gen_random_uuid() ord from generate_series(1,4) n;
create temp table titles as select gen_random_uuid() first_id, gen_random_uuid() second_id;
grant select on buyers,titles to authenticated,service_role;
insert into auth.users(id,raw_app_meta_data,raw_user_meta_data) select actor,'{}','{}' from buyers;
insert into public.households(id,name,created_by) select home,'Synthetic household',actor from buyers;
insert into public.child_profiles(id,household_id,display_name,created_by) select child,home,'Synthetic child',actor from buyers;
insert into public.books(id,title,slug) select b,'Synthetic title','test-'||b from titles, unnest(array[first_id,second_id]) b;
insert into public.products(id,product_key,product_type,name,base_price_cents)
  select product,'fixture-'||n,case when n=3 then 'book' else 'digital' end,'Synthetic product',100 from buyers;
insert into public.product_book_access_rules(product_id,book_id) select product,first_id from buyers,titles;
insert into public.orders(id,household_id,purchaser_user_id,order_number,status,total_cents) overriding system value
  select ord,home,actor,-n,'pending_payment',100 from buyers;
insert into public.order_items(order_id,product_id,quantity,unit_price_cents,line_total_cents,product_name_snapshot)
  select ord,product,1,100,100,'Synthetic product' from buyers;
insert into public.checkout_sessions(order_id,household_id,user_id,status,payment_provider,provider_checkout_id,expires_at)
  select ord,home,actor,'provider_pending','nmi_test','session-'||n,now()+interval '1 hour' from buyers;
delete from public.household_subscriptions where household_id=(select home from buyers where n=1);
insert into private.kings_kids_codes(code_hash) values (extensions.digest('SYNTHETIC-READER','sha256'));
set local role service_role;
do $$ declare b record;
begin
  for b in select * from buyers loop
    perform public.mark_order_paid_from_provider(p_order_id:=b.ord,p_provider:='nmi_test',
      p_provider_payment_id:='pay-'||b.n,p_provider_event_id:='event-'||b.n,
      p_payload:=jsonb_build_object('provider_checkout_id','session-'||b.n,'amount_cents',100,'currency','USD',
        'payment_id',case when b.n=4 then 'unmatched' else 'pay-'||b.n end,
        'event_id','event-'||b.n,'provider','nmi_test','order_id',b.ord,'status','paid'));
  end loop;
end $$;
reset role;
do $$ begin
  if (select count(*) from private.reader_purchases)<>2 then raise exception 'Check digital purchase receipts'; end if;
  if (select count(*) from public.household_subscriptions)<>4 then raise exception 'Free subscription not assigned exactly once'; end if;
end $$;
create function pg_temp.has_title(child uuid,title uuid) returns boolean language sql security definer set search_path=''
  as $$ select private.child_has_digital_book_access(child,title) $$;
grant execute on function pg_temp.has_title(uuid,uuid) to authenticated;
set local role authenticated;
do $$
declare b record; t record; token text; result text;
begin
  select * into t from titles;
  for b in select * from buyers order by case n when 3 then 0 when 4 then 1 when 1 then 2 else 3 end loop
    perform set_config('request.jwt.claim.sub',b.actor::text,true);
    perform public.set_guardian_pin(b.home,'745198');
    token := public.create_guardian_unlock_session(b.home,'745198');
    begin
      perform public.kings_kids(b.home,null,'synthetic-reader');
      raise exception 'Missing PIN allowed';
    exception when insufficient_privilege then null; end;
    begin
      perform public.kings_kids((select home from buyers where n<>b.n limit 1),token,'synthetic-reader');
      raise exception 'Foreign buyer allowed';
    exception when insufficient_privilege then null; end;
    if b.n in (3,4) then
      if public.kings_kids(b.home,token,'synthetic-reader') is distinct from 'purchase_required'
        or pg_temp.has_title(b.child,t.first_id) then raise exception 'Physical or unmatched payment admitted'; end if;
      continue;
    end if;
    if public.kings_kids(b.home,token) is distinct from 'eligible'
      or pg_temp.has_title(b.child,t.first_id) is not true or pg_temp.has_title(b.child,t.second_id)
      or not exists(select 1 from public.household_membership_summary where household_id=b.home and plan_key='free'
        and 'club_access'=any(plan_entitlements) and not ('digital_books'=any(granted_entitlements)))
    then raise exception 'Free tier + owned title only failed'; end if;
    result:=public.kings_kids(b.home,token,'  synthetic-reader  ');
    if b.n=1 then
      if result is distinct from 'lifetime' or public.kings_kids(b.home,token,'synthetic-reader') is distinct from 'lifetime'
        or public.kings_kids(b.home,token) is distinct from 'lifetime'
        or pg_temp.has_title(b.child,t.second_id) is not true then raise exception 'Lifetime did not persist'; end if;
    else
      if result is distinct from 'invalid' or pg_temp.has_title(b.child,t.second_id)
      then raise exception 'Code reused by a second buyer'; end if;
    end if;
  end loop;
end $$;
reset role;
do $$ begin
  if (select count(*) from public.household_entitlement_grants where source_id like 'kings-kids:%' and ends_at is null)<>3
    or (select count(*) from private.kings_kids_codes where redeemed_at is not null)<>1
  then raise exception 'Lifetime grant count'; end if;
end $$;
update public.orders set status='refunded',refunded_at=now() where id=(select ord from buyers where n=2);
set local role authenticated;
do $$ declare b record; begin
  select * into b from buyers where n=2;
  perform set_config('request.jwt.claim.sub',b.actor::text,true);
  if pg_temp.has_title(b.child,(select first_id from titles)) then raise exception 'Refunded title retained'; end if;
end $$;
reset role;
rollback;
select 'PASS: verified digital grant, free tier, one title only, physical and payment mismatch denied, PIN and household checks, normalized lifetime, idempotent retry, second buyer denied, refund denied' as result;
