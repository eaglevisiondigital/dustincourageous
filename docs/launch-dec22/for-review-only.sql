-- Proposed only. Requires explicit approval and isolated access and concurrency tests before use.
-- Preserve existing plan IDs and all current households. No payment or order writes.
alter table public.membership_plans
  add column child_limit integer check (child_limit >= 0),
  add column church_band text unique check (church_band in ('first','repeat') and child_limit > 0);
do $$
begin
  if exists (select from public.household_subscriptions s join public.membership_plans p on p.id=s.plan_id where p.plan_key='premium')
     or not exists (select from public.membership_plans where plan_key='premium' and monthly_price_cents is null)
  then raise exception 'Review current premium enrollment before changing terms'; end if;
end $$;
update public.membership_plans
  set name='Adventure Club for 1 kid',description='Open Family Hub to follow your child’s progress.',
      monthly_price_cents=995,child_limit=1
  where plan_key='premium';
insert into public.membership_plans(plan_key,name,description,monthly_price_cents,child_limit,church_band) values
  ('family_3','Adventure Club for up to 3 kids','Family Hub included.',1999,3,'first'),
  ('family_7','Adventure Club for up to 7 kids','Family Hub included.',2999,7,'repeat'),
  ('church','Adventure Club for churches','Families use Family Hub on their own accounts. Kids’ access costs extra.',4999,0,null);
insert into public.plan_entitlements(plan_id,entitlement_key)
select n.id,e.entitlement_key from public.membership_plans n cross join public.plan_entitlements e
join public.membership_plans old on old.id=e.plan_id
where old.plan_key='premium' and n.plan_key in ('family_3','family_7','church');

-- Prices and capacities come from plan data. A tag alone never grants access.
create function public.club_church_quote(p_kids integer) returns bigint
language plpgsql stable security invoker set search_path='' as $$
declare base bigint; first_band record; repeat_band record;
begin
  if p_kids is null or p_kids < 0 then raise exception 'Enter a whole number of kids.'; end if;
  select monthly_price_cents into strict base from public.membership_plans where plan_key='church' and is_active;
  select child_limit,monthly_price_cents into strict first_band from public.membership_plans where church_band='first' and is_active;
  select child_limit,monthly_price_cents into strict repeat_band from public.membership_plans where church_band='repeat' and is_active;
  if first_band.child_limit >= repeat_band.child_limit or first_band.child_limit is null or repeat_band.child_limit is null
     or base is null or first_band.monthly_price_cents is null or repeat_band.monthly_price_cents is null
  then raise exception 'Church prices are unavailable.'; end if;
  return base + case when p_kids=0 then 0 when p_kids<=first_band.child_limit then first_band.monthly_price_cents
    else ((p_kids::bigint-1)/repeat_band.child_limit+1)*repeat_band.monthly_price_cents end;
end $$;
revoke all on function public.club_church_quote(integer) from public,anon,authenticated;
grant execute on function public.club_church_quote(integer) to authenticated;

create table private.club_church_links(
  household_id uuid primary key references public.households(id) on delete cascade,
  church_id uuid not null references public.organizations(id) on delete cascade
);
create index club_church_idx on private.club_church_links(church_id);
alter table private.club_church_links enable row level security;
revoke all on private.club_church_links from public,anon,authenticated;

create function private.club_church_impl(p_household_id uuid,p_tag text) returns text
language plpgsql security definer set search_path='' as $$
declare c uuid; tag text;
begin
  if auth.uid() is null or private.can_manage_household(p_household_id) is not true or not exists(
    select 1 from public.households where id=p_household_id and status='active'
  ) then raise exception 'Parent or guardian access required' using errcode='42501'; end if;
  if p_tag is not null then
    if btrim(p_tag)='' then
      delete from private.club_church_links where household_id=p_household_id;
      return null;
    end if;
    select id into c from public.organizations
    where organization_key=btrim(p_tag) and organization_type='church' and status='active' for share;
    if c is null then raise exception 'Check the church tag and try again.'; end if;
    insert into private.club_church_links(household_id,church_id) values(p_household_id,c)
      on conflict(household_id) do update set church_id=excluded.church_id;
  end if;
  select o.organization_key into tag from private.club_church_links l join public.organizations o on l.church_id=o.id
    where l.household_id=p_household_id and o.status='active' and o.organization_type='church';
  return tag;
end $$;
create function public.club_church(p_household_id uuid,p_tag text default null) returns text
language sql security invoker set search_path='' as $$ select private.club_church_impl(p_household_id,p_tag) $$;
revoke all on function private.club_church_impl(uuid,text),public.club_church(uuid,text) from public,anon,authenticated;
grant execute on function private.club_church_impl(uuid,text),public.club_church(uuid,text) to authenticated;

-- Serialize enrollment changes and active child counts for a household.
create function private.guard_club_limit() returns trigger language plpgsql security definer set search_path='' as $$
declare cap int;
begin
  if tg_table_name='child_profiles' and new.status<>'active' then return null; end if;
  perform 1 from public.households where id=new.household_id for no key update;
  select min(p.child_limit) into cap from public.membership_plans p join public.household_subscriptions s on s.plan_id=p.id
    where s.household_id=new.household_id and s.status in ('active','comped','trialing')
      and (s.current_period_end is null or s.current_period_end>now());
  if cap is not null and (select count(*) from public.child_profiles where household_id=new.household_id and status='active')>cap
  then raise exception 'Choose a plan that covers all active kids.'; end if;
  return null;
end $$;
revoke all on function private.guard_club_limit() from public,anon,authenticated;
create trigger club_child_limit after insert or update of status,household_id on public.child_profiles
  for each row execute function private.guard_club_limit();
create trigger club_subscription_limit after insert or update of status,household_id,plan_id,current_period_end on public.household_subscriptions
  for each row execute function private.guard_club_limit();

do $$
begin
  if array(select public.club_church_quote(n) from unnest(array[0,1,3,4,7,8,14,15]) n)
     is distinct from array[4999,6998,6998,7998,7998,10997,10997,13996]::bigint[]
  then raise exception 'Unexpected church fee'; end if;
  if has_function_privilege('anon','public.club_church(uuid,text)','execute') or
     has_table_privilege('authenticated','private.club_church_links','select')
  then raise exception 'Check tag privileges'; end if;
end $$;
