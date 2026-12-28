-- REVIEW ONLY. For isolated recovery testing and approval, outside migration history.
-- Requires the matching reader-page function and Club client. Wrap in a transaction.
-- No edition, approval, purchase, grant or membership is created here.
-- A device is one browser profile per adult login. Sign-out keeps its slot.
create table private.reader_devices (
  user_id uuid not null references auth.users(id) on delete cascade,
  slot smallint not null check (slot between 1 and 3),
  id uuid not null unique default gen_random_uuid(),
  key_hash bytea not null,
  session_id uuid not null,
  registered_at timestamptz not null default now(),
  primary key (user_id, slot),
  unique (user_id, key_hash),
  unique (user_id, session_id)
);
alter table private.reader_devices enable row level security;
revoke all on private.reader_devices from public, anon, authenticated, service_role;

-- The client cannot supply the session binding. Reject a signed-out session
-- even if its short-lived JWT has not expired yet.
create function private.reader_session() returns uuid
language sql stable security definer set search_path='' as $$
  select s.id from auth.sessions s where s.user_id=auth.uid()
    and s.id=(auth.jwt()->>'session_id')::uuid
    and (s.not_after is null or s.not_after > now())
$$;
create function private.reader_registered(p_device_key uuid) returns boolean
language sql stable security definer set search_path='' as $$
  select exists (select 1 from private.reader_devices
    where user_id=auth.uid() and session_id=private.reader_session()
      and key_hash=extensions.digest(auth.uid()::text||':'||p_device_key::text,'sha256'))
$$;
create function private.reader_child_home(p_child_profile_id uuid) returns uuid
language sql stable security invoker set search_path='' as $$
  select cp.household_id from public.child_profiles cp
    join public.households h on h.id=cp.household_id and h.status='active'
    where cp.id=p_child_profile_id and cp.status='active' and private.can_manage_child(cp.id)
$$;
revoke all on function private.reader_session(), private.reader_registered(uuid), private.reader_child_home(uuid)
  from public, anon, authenticated, service_role;

-- Only an unlocked guardian may add or remove a registration. Binding the
-- same browser after reauthentication never creates a slot or returns a list.
create function private.reader_devices_impl(
  p_child_profile_id uuid, p_device_key uuid, p_action text,
  p_guardian_session_token text, p_remove_id uuid
) returns jsonb language plpgsql security definer set search_path='' as $$
declare
  account uuid:=auth.uid();
  sid uuid:=private.reader_session();
  home uuid:=private.reader_child_home(p_child_profile_id);
  browser_hash bytea:=extensions.digest(account::text||':'||p_device_key::text,'sha256');
  current_device uuid;
  previous_session uuid;
  free_slot smallint;
begin
  if account is null or sid is null or home is null or p_device_key is null
     or p_action is null or p_action not in ('bind','list','register','remove')
  then raise exception 'Reader access denied' using errcode='42501'; end if;

  -- Serialize slot allocation and removal across tabs and distinct sign-ins.
  -- The primary key and CHECK independently enforce the three-slot maximum.
  perform pg_advisory_xact_lock(hashtextextended('dc-reader:'||account::text,0));
  select id,session_id into current_device,previous_session from private.reader_devices
    where user_id=account and key_hash=browser_hash;
  if p_action='bind' then
    -- A fresh login may resume after sign-out. An active login can only
    -- be replaced by unlocking Family Hub and opening Reader devices.
    if previous_session<>sid and exists(select from auth.sessions s where s.id=previous_session
      and s.user_id=account and (s.not_after is null or s.not_after>now()))
    then return jsonb_build_object('bound',false); end if;
    if current_device is not null then
      update private.reader_devices set session_id=sid where id=current_device and session_id<>sid;
    end if;
    return jsonb_build_object('bound',current_device is not null);
  end if;
  if private.guardian_unlock_session_valid(home,p_guardian_session_token) is not true
  then raise exception 'Unlock Family Hub again' using errcode='42501'; end if;
  if p_action='register' and current_device is null then
    select n into free_slot from generate_series(1,3) n
      where not exists (select 1 from private.reader_devices where user_id=account and slot=n)
      order by n limit 1;
    if free_slot is not null then
      insert into private.reader_devices(user_id,slot,key_hash,session_id)
        values(account,free_slot,browser_hash,sid) returning id into current_device;
    end if;
  elsif p_action='remove' then
    if current_device is null or previous_session is distinct from sid or p_remove_id is null
    then raise exception 'Use a registered browser to remove a device' using errcode='42501'; end if;
    delete from private.reader_devices where user_id=account and id=p_remove_id;
    if not found then raise exception 'Refresh the device list' using errcode='22023'; end if;
  end if;
  update private.reader_devices set session_id=sid where id=current_device and session_id<>sid;
  return jsonb_build_object('devices',coalesce((
    select jsonb_agg(jsonb_build_object('id',id,'slot',slot,'registeredAt',registered_at,
      'current',id is not distinct from current_device) order by slot)
    from private.reader_devices where user_id=account
  ),'[]'::jsonb));
end;
$$;
create function public.reader_devices(
  p_child_profile_id uuid, p_device_key uuid, p_action text,
  p_guardian_session_token text default null, p_remove_id uuid default null
) returns jsonb language sql security invoker set search_path='' as $$
  select private.reader_devices_impl(p_child_profile_id,p_device_key,p_action,p_guardian_session_token,p_remove_id)
$$;

-- Retain the current, independently reviewed release, ownership, expiry,
-- governance, child isolation and position checks. Remove client execution of
-- the old implementations. Legacy calls omit the browser key, so they can
-- check availability but cannot receive page data or change a reading place.
alter function private.get_digital_book_impl(uuid,uuid) rename to reader_entitled_manifest;
alter function private.save_digital_book_position_impl(uuid,uuid,text,integer) rename to reader_save_position;
revoke all on function private.reader_entitled_manifest(uuid,uuid),
  private.reader_save_position(uuid,uuid,text,integer) from public, anon, authenticated, service_role;

create function private.get_digital_book_impl(p_child_profile_id uuid, p_book_id uuid, p_device_key uuid default null) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare result jsonb;
begin
  if private.reader_child_home(p_child_profile_id) is null then
    raise exception 'Child access denied' using errcode='42501';
  end if;
  result:=private.reader_entitled_manifest(p_child_profile_id,p_book_id);
  if result->>'availability' <> 'ready' then return result; end if;
  if not private.reader_registered(p_device_key) then return jsonb_build_object('availability','device_required'); end if;
  return result || jsonb_build_object('reader_registered',true);
end;
$$;
create function private.save_digital_book_position_impl(
  p_child_profile_id uuid, p_book_id uuid, p_revision text, p_page_number integer, p_device_key uuid default null
) returns integer language plpgsql security definer set search_path='' as $$
begin
  if private.reader_child_home(p_child_profile_id) is null or not private.reader_registered(p_device_key) then
    raise exception 'Registered device required' using errcode='42501';
  end if;
  return private.reader_save_position(p_child_profile_id,p_book_id,p_revision,p_page_number);
end;
$$;
create function public.get_digital_book(p_child_profile_id uuid,p_book_id uuid,p_device_key uuid)
returns jsonb language sql stable security invoker set search_path='' as $$
  select private.get_digital_book_impl(p_child_profile_id,p_book_id,p_device_key)
$$;
create function public.save_digital_book_position(
  p_child_profile_id uuid,p_book_id uuid,p_revision text,p_page_number integer,p_device_key uuid
) returns integer language sql security invoker set search_path='' as $$
  select private.save_digital_book_position_impl(p_child_profile_id,p_book_id,p_revision,p_page_number,p_device_key)
$$;
revoke all on function private.reader_devices_impl(uuid,uuid,text,text,uuid),
  public.reader_devices(uuid,uuid,text,text,uuid), private.get_digital_book_impl(uuid,uuid,uuid),
  public.get_digital_book(uuid,uuid,uuid), public.save_digital_book_position(uuid,uuid,text,integer,uuid),
  private.save_digital_book_position_impl(uuid,uuid,text,integer,uuid)
  from public, anon, authenticated, service_role;
grant execute on function private.reader_devices_impl(uuid,uuid,text,text,uuid),
  public.reader_devices(uuid,uuid,text,text,uuid), private.get_digital_book_impl(uuid,uuid,uuid),
  public.get_digital_book(uuid,uuid,uuid), public.save_digital_book_position(uuid,uuid,text,integer,uuid),
  private.save_digital_book_position_impl(uuid,uuid,text,integer,uuid) to authenticated;

-- No direct family Storage SELECT or signed links. Leave editorial preparation
-- and human review unchanged. The Edge function resolves one reviewed path under
-- the caller's JWT before downloading it with its server-only client.
alter policy dc_digital_book_read on storage.objects
  using (bucket_id='dc-digital-books' and private.is_content_admin());
revoke execute on function private.digital_book_object_readable(text) from public, anon, authenticated;
