-- Synthetic database-role checks only. No real auth, storage bytes or edition approval.
do $$ begin
  if current_setting('dc.recovery_mode', true) is distinct from 'isolated'
    or has_function_privilege('anon','public.reader_devices(uuid,uuid,text,text,uuid)','execute')
    or has_function_privilege('authenticated','private.reader_entitled_manifest(uuid,uuid)','execute')
    or has_function_privilege('authenticated','private.reader_save_position(uuid,uuid,text,integer)','execute')
    or has_table_privilege('authenticated','private.reader_devices','select,insert,update,delete')
  then raise exception 'Check isolation and device privileges'; end if;
end $$;
create temp table fixture as select
  gen_random_uuid() buyer,gen_random_uuid() other,gen_random_uuid() home,gen_random_uuid() child,
  gen_random_uuid() book_a,gen_random_uuid() book_b,
  array(select gen_random_uuid() from generate_series(1,5)) sessions,
  array(select gen_random_uuid() from generate_series(1,4)) browsers;
grant select on fixture to authenticated;
insert into auth.users(id,raw_app_meta_data,raw_user_meta_data)
  select buyer,'{}'::jsonb,'{}'::jsonb from fixture union all select other,'{}'::jsonb,'{}'::jsonb from fixture;
insert into auth.sessions(id,user_id) select unnest(sessions),buyer from fixture;
insert into public.households(id,name,created_by) select home,'Synthetic reader family',buyer from fixture;
insert into public.child_profiles(id,household_id,display_name,created_by)
  select child,home,'Fixture',buyer from fixture;
-- Fixture-only titles. Use the active review fingerprint and real reader predicates.
set local session_replication_role=replica;
insert into public.books(id,title,slug,status)
  select b,'Fixture title','fixture-'||b,'published' from fixture, unnest(array[book_a,book_b]) b;
insert into private.digital_book_manifests(book_id,manifest)
  select b,jsonb_build_object('revision','test','pages',jsonb_build_array(
    jsonb_build_object('path',b||'/test/1.png','alt','Fixture first'),
    jsonb_build_object('path',b||'/test/2.png','alt','Fixture last')))
  from fixture, unnest(array[book_a,book_b]) b;
update public.books b set metadata=jsonb_build_object('digital_reader',jsonb_build_object(
  'revision','test','sha256',encode(extensions.digest(m.manifest::text,'sha256'),'hex')))
  from private.digital_book_manifests m where m.book_id=b.id;
insert into public.dc_content_reviews(entity_type,entity_id,requested_by,status,content_fingerprint)
  select 'book',b,buyer,'approved',private.dc_entity_fingerprint('book',b)
  from fixture, unnest(array[book_a,book_b]) b;
insert into storage.objects(bucket_id,name) select 'dc-digital-books', book_a||'/test/1.png' from fixture;
set local session_replication_role=origin;
insert into public.household_book_access(household_id,book_id,source_type)
  select home,book_a,'purchase' from fixture;
create function pg_temp.sign_in(account uuid,sid uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',jsonb_build_object('sub',account,'session_id',sid,'role','authenticated')::text,true);
end $$;
grant execute on function pg_temp.sign_in(uuid,uuid) to authenticated;
set local role authenticated;
do $$
declare f record; token text; devices jsonb; third uuid; result jsonb;
begin
  select * into f from fixture;
  perform pg_temp.sign_in(f.buyer,f.sessions[1]);
  perform public.set_guardian_pin(f.home,'738614');
  token:=public.create_guardian_unlock_session(f.home,'738614');
  begin
    perform public.reader_devices(f.child,f.browsers[1],'register');
    raise exception 'PIN required';
  exception when insufficient_privilege then null; end;
  if public.get_digital_book(f.child,f.book_a) is distinct from '{"availability":"device_required"}'::jsonb
    then raise exception 'Unregistered browser received a book'; end if;
  for i in 1..4 loop
    perform pg_temp.sign_in(f.buyer,f.sessions[i]);
    devices:=public.reader_devices(f.child,f.browsers[i],'register',token)->'devices';
    if jsonb_array_length(devices) is distinct from least(i,3) then raise exception 'Unexpected device count'; end if;
    result:=public.get_digital_book(f.child,f.book_a,f.browsers[i]);
    if i<=3 and (result->>'reader_registered' is distinct from 'true' or result->>'availability' is distinct from 'ready')
      then raise exception 'Registered browser failed'; end if;
    if i=4 and result is distinct from '{"availability":"device_required"}'::jsonb
      then raise exception 'Fourth browser allowed'; end if;
  end loop;
  third:=(devices->2->>'id')::uuid;
  begin
    perform public.reader_devices(f.child,f.browsers[4],'remove',token,third);
    raise exception 'Unregistered removal allowed';
  exception when insufficient_privilege then null; end;
  perform pg_temp.sign_in(f.buyer,f.sessions[1]);
  if public.get_digital_book(f.child,f.book_b) is distinct from '{"availability":"locked"}'::jsonb
    then raise exception 'One purchase unlocked a different title'; end if;
  if exists(select 1 from storage.objects where bucket_id='dc-digital-books')
    then raise exception 'Direct family storage read allowed'; end if;
  if public.get_digital_book(f.child,f.book_a)->>'availability' is distinct from 'device_required'
    or public.get_digital_book(f.child,f.book_a,f.browsers[2])->>'availability' is distinct from 'device_required'
    then raise exception 'Registration must match both browser and login'; end if;
  begin
    perform public.save_digital_book_position(f.child,f.book_a,'test',1);
    raise exception 'Reading place changed without browser registration';
  exception when insufficient_privilege then null; end;
  perform public.save_digital_book_position(f.child,f.book_a,'test',2,f.browsers[1]);
  perform public.reader_devices(f.child,f.browsers[1],'remove',token,third);
  perform pg_temp.sign_in(f.buyer,f.sessions[3]);
  if public.get_digital_book(f.child,f.book_a,f.browsers[3])->>'availability' is distinct from 'device_required'
    then raise exception 'Removed device still has access'; end if;
  begin
    perform public.save_digital_book_position(f.child,f.book_a,'test',1,f.browsers[3]);
    raise exception 'Removed device saved a position';
  exception when insufficient_privilege then null; end;
  perform pg_temp.sign_in(f.buyer,f.sessions[4]);
  perform public.reader_devices(f.child,f.browsers[4],'register',token);
  if public.get_digital_book(f.child,f.book_a,f.browsers[4])->>'page_number' is distinct from '2'
    then raise exception 'Replacement did not resume the purchase'; end if;
  perform pg_temp.sign_in(f.buyer,f.sessions[5]);
  if public.reader_devices(f.child,f.browsers[1],'bind')->>'bound' is distinct from 'false'
    then raise exception 'Active login replaced silently'; end if;
  perform public.reader_devices(f.child,f.browsers[1],'list',token);
  perform pg_temp.sign_in(f.buyer,f.sessions[1]);
  if public.get_digital_book(f.child,f.book_a,f.browsers[1])->>'availability' is distinct from 'device_required'
    then raise exception 'Stale login retained access'; end if;
  perform pg_temp.sign_in(f.other,f.sessions[5]);
  begin
    perform public.get_digital_book(f.child,f.book_a);
    raise exception 'Other household allowed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
insert into public.household_book_access(household_id,book_id,source_type)
  select home,book_b,'purchase' from fixture;
delete from auth.sessions where id=(select sessions[4] from fixture);
set local role authenticated;
do $$
declare f record;
begin
  select * into f from fixture;
  perform pg_temp.sign_in(f.buyer,f.sessions[4]);
  if public.get_digital_book(f.child,f.book_a,f.browsers[4])->>'availability' is distinct from 'device_required'
    then raise exception 'Signed-out device retained access'; end if;
  perform pg_temp.sign_in(f.buyer,f.sessions[5]);
  if public.get_digital_book(f.child,f.book_b,f.browsers[1])->>'availability' is distinct from 'ready'
    then raise exception 'Second purchase unavailable'; end if;
end $$;
reset role;
delete from public.household_book_access where book_id=(select book_a from fixture);
set local role authenticated;
do $$
declare f record;
begin
  select * into f from fixture;
  if public.get_digital_book(f.child,f.book_a)->>'availability' is distinct from 'locked'
    then raise exception 'Revoked purchase still available'; end if;
end $$;
reset role;
update public.households set status='paused' where id=(select home from fixture);
set local role authenticated;
do $$
declare f record;
begin
  select * into f from fixture;
  begin
    perform public.get_digital_book(f.child,f.book_b);
    raise exception 'Paused household read allowed';
  exception when insufficient_privilege then null; end;
  begin
    perform public.save_digital_book_position(f.child,f.book_b,'test',2);
    raise exception 'Paused household write allowed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
rollback;
select 'PASS: registration, PIN, cap, removal, replacement, browser and login binding, signed-out, isolation, paused household, two purchases, revocation and direct storage denial' as result;
