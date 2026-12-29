-- REVIEW ONLY. Replaces (does not follow) the Dec 22 proposal.
-- Run as postgres in an isolated test transaction. No provider calls or live grants.
-- Church capacity belongs to an organization. Never copy premium rights to its billing household.
-- Preserve existing plan IDs and all current households. No payment or order writes.
alter table public.membership_plans
  add column child_limit integer check (child_limit >= 0),
  add column church_band text unique check (church_band is null or (church_band in ('first','repeat') and child_limit is not null and child_limit > 0));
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
where old.plan_key='premium' and n.plan_key in ('family_3','family_7');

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
     or coalesce(base,0)<=0 or coalesce(first_band.monthly_price_cents,0)<=0 or coalesce(repeat_band.monthly_price_cents,0)<=0
  then raise exception 'Church prices are unavailable.'; end if;
  return base + case when p_kids=0 then 0 when p_kids<=first_band.child_limit then first_band.monthly_price_cents
    else ((p_kids::bigint-1)/repeat_band.child_limit+1)*repeat_band.monthly_price_cents end;
end $$;
revoke all on function public.club_church_quote(integer) from public,anon,authenticated;
grant execute on function public.club_church_quote(integer) to authenticated;

-- Only a trusted reconciler may attest a settled NMI TEST membership charge.
-- The requested number of kids is the funded quantity. Catalog bands price it.
-- This proposal creates no billing API. A service-side caller must first verify
-- the merchant receipt and subscription, currency, church and covered quantity,
-- then record the tested term below in the same transaction as the period update.
-- The grant ends at paid_until or earlier on cancellation, release or unlink.
-- The SQL test uses only temporary synthetic records, never real billing.
-- Each receipt is immutable. Stop the subscription to terminate its sponsorships.
create table private.club_church_receipts (
  transaction_ref text primary key check (btrim(transaction_ref) <> ''),
  subscription_id uuid not null references public.household_subscriptions(id) on delete cascade,
  church_id uuid not null references public.organizations(id) on delete cascade,
  seats integer not null check (seats >= 0),
  cents bigint not null check (cents > 0),
  paid_until timestamptz not null check (isfinite(paid_until)),
  unique (subscription_id, paid_until)
);

create table private.club_church_links (
  household_id uuid primary key references public.households(id) on delete cascade,
  church_id uuid not null references public.organizations(id) on delete cascade,
  unique (household_id, church_id)
);
create index club_church_links_idx on private.club_church_links(church_id);

-- Reserved and redeemed allocations both consume capacity. A tag alone never does.
create table private.club_church_allocations (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references public.organizations(id) on delete cascade,
  household_id uuid unique,
  seats integer not null check (seats > 0),
  code_hash bytea unique,
  paid_until timestamptz not null,
  foreign key (household_id, church_id) references private.club_church_links(household_id, church_id) on delete cascade,
  check ((household_id is null) = (code_hash is not null))
);
create index club_church_alloc_idx on private.club_church_allocations(church_id);
alter table private.club_church_receipts enable row level security;
alter table private.club_church_links enable row level security;
alter table private.club_church_allocations enable row level security;
revoke all on private.club_church_receipts, private.club_church_links, private.club_church_allocations
  from public, anon, authenticated, service_role;

-- A canceled allocation removes only the corresponding sponsored rights.
-- Subscription, gift, book and unrelated manual grants remain untouched.
create function private.sync_club_sponsorship() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if old.household_id is not null then
    delete from public.household_entitlement_grants
      where household_id=old.household_id and source_type='subscription' and source_id='church:'||old.id;
  end if;
  if tg_op='UPDATE' and new.household_id is not null then
    insert into public.household_entitlement_grants(household_id,entitlement_key,source_type,source_id,ends_at)
      select new.household_id,e.entitlement_key,'subscription','church:'||new.id,new.paid_until
      from public.plan_entitlements e join public.membership_plans p on p.id=e.plan_id
      where p.plan_key='premium' and p.is_active;
    if not found then raise exception 'Club benefits are unavailable.'; end if;
  end if;
  return null;
end $$;
revoke all on function private.sync_club_sponsorship() from public,anon,authenticated,service_role;
create trigger club_sponsorship_grants after update or delete on private.club_church_allocations
  for each row execute function private.sync_club_sponsorship();

-- The current paid term must match a receipt and an active subscription.
create view private.club_church_terms with (security_invoker=true) as
  select r.* from private.club_church_receipts r
  join public.household_subscriptions s on s.id=r.subscription_id and s.current_period_end=r.paid_until
  join public.membership_plans p on p.id=s.plan_id
  where p.plan_key='church' and p.is_active and s.provider='nmi_test' and s.status='active'
    and s.current_period_start<=now() and r.paid_until>now();
revoke all on private.club_church_terms from public,anon,authenticated,service_role;

-- The service must bind the organization to the checkout before calling this.
-- No subscription, amount, household or access may come from an untrusted redirect.
create function private.record_church_test_receipt(
  p_church_id uuid, p_subscription_id uuid, p_transaction_ref text, p_kids integer, p_cents bigint
) returns void language plpgsql security definer set search_path='' as $$
declare s public.household_subscriptions%rowtype; prior private.club_church_receipts%rowtype;
begin
  if (auth.jwt()->>'role') is distinct from 'service_role' then
    raise exception 'Service authorization required' using errcode='42501';
  end if;
  select hs.* into strict s from public.household_subscriptions hs
    join public.membership_plans mp on mp.id=hs.plan_id and mp.plan_key='church' and mp.is_active
    where hs.id=p_subscription_id and hs.status='active' and hs.provider='nmi_test'
      and nullif(btrim(hs.provider_subscription_id),'') is not null
      and hs.current_period_start<=now() and hs.current_period_end>now() for share of hs;
  perform 1 from public.organizations where id=p_church_id and organization_type='church' and status='active' for update;
  if not found or p_cents is distinct from public.club_church_quote(p_kids) then
    raise exception 'Review the church and monthly charge.';
  end if;
  select * into prior from private.club_church_receipts where transaction_ref=p_transaction_ref;
  if found then
    if (prior.church_id,prior.subscription_id,prior.seats,prior.cents,prior.paid_until)
      is distinct from (p_church_id,s.id,p_kids,p_cents,s.current_period_end)
      then raise exception 'Receipt already recorded.'; end if;
    return;
  end if;
  if exists (select from private.club_church_receipts where subscription_id=s.id and church_id<>p_church_id)
    or exists (select from private.club_church_terms where church_id=p_church_id)
    then raise exception 'Review the existing church subscription.'; end if;
  delete from private.club_church_allocations where church_id=p_church_id and paid_until<=now();
  if (select sum(seats) from private.club_church_allocations where church_id=p_church_id)>p_kids then
    raise exception 'Release unused seats before reducing coverage.';
  end if;
  insert into private.club_church_receipts values(p_transaction_ref,s.id,p_church_id,p_kids,p_cents,s.current_period_end);
  -- A renewal continues existing families. A still-unused code expires by its original deadline.
  update private.club_church_allocations set paid_until=s.current_period_end
    where church_id=p_church_id and household_id is not null;
end $$;
revoke all on function private.record_church_test_receipt(uuid,uuid,text,integer,bigint) from public,anon,authenticated;
grant execute on function private.record_church_test_receipt(uuid,uuid,text,integer,bigint) to service_role;

-- Do not extend access on period change alone. Only a subsequent receipt can renew it.
create function private.end_club_sponsorships() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if tg_table_name='organizations' then
    delete from private.club_church_links where church_id=old.id;
    delete from private.club_church_allocations where church_id=old.id;
  else
    delete from private.club_church_allocations a using private.club_church_receipts r
      where r.subscription_id=old.id and a.church_id=r.church_id and a.paid_until=r.paid_until;
  end if;
  if tg_op='DELETE' then return old; end if;
  return new;
end $$;
revoke all on function private.end_club_sponsorships() from public,anon,authenticated,service_role;
create trigger stop_church_access after update of status,organization_type on public.organizations
  for each row when (new.status<>'active' or new.organization_type<>'church')
  execute function private.end_club_sponsorships();
create trigger stop_church_payment before update on public.household_subscriptions
  for each row when (old.provider='nmi_test' and (
    new.status<>'active' or new.provider is distinct from old.provider or new.plan_id<>old.plan_id
    or new.provider_subscription_id is distinct from old.provider_subscription_id
    or new.current_period_end is null or new.current_period_end<old.current_period_end))
  execute function private.end_club_sponsorships();
create trigger remove_church_payment before delete on public.household_subscriptions
  for each row when (old.provider='nmi_test') execute function private.end_club_sponsorships();

-- A manager sees reservation IDs, counts and redemption states only.
-- Lock the church before counting so simultaneous allocations cannot overspend.
create function private.club_church_seats_impl(p_church_id uuid,p_kids integer,p_release uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  tag text; term private.club_church_receipts%rowtype; code text; ref uuid;
begin
  select o.organization_key into tag from public.organizations o
    join public.organization_members m on m.organization_id=o.id
    where o.id=p_church_id and o.organization_type='church' and o.status='active'
    and m.user_id=auth.uid() and m.status='active' and m.role in ('owner','admin')
    for update of o;
  if not found then raise exception 'Church manager access required.' using errcode='42501'; end if;
  select * into term from private.club_church_terms where church_id=p_church_id;
  if p_release is not null then
    delete from private.club_church_allocations where church_id=p_church_id and id=p_release;
    if not found or p_kids is not null then raise exception 'Check the reservation.'; end if;
  elsif p_kids is not null then
    if term.paid_until is null or term.paid_until<=clock_timestamp() or p_kids<1 or
      p_kids>term.seats-(select coalesce(sum(seats),0) from private.club_church_allocations
                         where church_id=p_church_id and paid_until>now()) then
      raise exception 'Check the number of available seats.';
    end if;
    code:=upper(encode(extensions.gen_random_bytes(16),'hex'));
    insert into private.club_church_allocations(church_id,seats,code_hash,paid_until)
      values(p_church_id,p_kids,extensions.digest(code,'sha256'),term.paid_until) returning id into ref;
  end if;
  return jsonb_build_object('tag',tag,'capacity',coalesce(term.seats,0),'paidUntil',term.paid_until,
    'code',code,'reference',ref,'reservations',coalesce((
      select jsonb_agg(jsonb_build_object('id',id,'seats',seats,'claimed',household_id is not null) order by id)
      from private.club_church_allocations where church_id=p_church_id and paid_until>now()
    ),'[]'::jsonb));
end $$;
create function public.club_church_seats(p_church_id uuid,p_kids integer default null,p_release uuid default null) returns jsonb
language sql security invoker set search_path='' as $$ select private.club_church_seats_impl(p_church_id,p_kids,p_release) $$;
revoke all on function private.club_church_seats_impl(uuid,integer,uuid),public.club_church_seats(uuid,integer,uuid)
  from public,anon,authenticated,service_role;
grant execute on function private.club_church_seats_impl(uuid,integer,uuid),public.club_church_seats(uuid,integer,uuid) to authenticated;

-- NULL reads current state. A blank tag explicitly unlinks and releases coverage.
-- A guardian can link without a code, or redeem a single-use code from that church.
create function private.club_church_impl(p_household_id uuid,p_tag text,p_code text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare c uuid; tag text; a private.club_church_allocations%rowtype;
begin
  perform 1 from public.households where id=p_household_id and status='active'
    and private.can_manage_household(p_household_id) for no key update;
  if not found then raise exception 'Parent or guardian access required.' using errcode='42501'; end if;
  if p_code is not null and nullif(btrim(p_tag),'') is null then raise exception 'Enter a church tag.'; end if;
  if p_tag is not null then
    if btrim(p_tag)='' then
      delete from private.club_church_links where household_id=p_household_id;
    else
      select id into c from public.organizations where organization_key=btrim(p_tag)
        and organization_type='church' and status='active' for share;
      if not found then raise exception 'Check the church tag.'; end if;
      insert into private.club_church_links(household_id,church_id) values(p_household_id,c)
        on conflict (household_id) do nothing;
      if not exists (select from private.club_church_links where household_id=p_household_id and church_id=c)
        then raise exception 'Disconnect the previous church first.'; end if;
      if p_code is not null then
        delete from private.club_church_allocations where household_id=p_household_id and paid_until<=now();
        update private.club_church_allocations x set household_id=p_household_id,code_hash=null,paid_until=t.paid_until
          from private.club_church_terms t
          where x.church_id=c and t.church_id=c and t.paid_until>=x.paid_until
            and x.code_hash=extensions.digest(upper(btrim(p_code)),'sha256') and x.paid_until>clock_timestamp();
        if not found then raise exception 'Check the coverage code.'; end if;
      end if;
    end if;
  end if;
  select o.organization_key into tag from private.club_church_links l join public.organizations o on o.id=l.church_id
    where l.household_id=p_household_id and o.status='active' and o.organization_type='church';
  select * into a from private.club_church_allocations where household_id=p_household_id and paid_until>now();
  return jsonb_build_object('tag',tag,'seats',coalesce(a.seats,0),'paidUntil',a.paid_until);
end $$;
create function public.club_church(p_household_id uuid,p_tag text default null,p_code text default null) returns jsonb
language sql security invoker set search_path='' as $$ select private.club_church_impl(p_household_id,p_tag,p_code) $$;
revoke all on function private.club_church_impl(uuid,text,text),public.club_church(uuid,text,text)
  from public,anon,authenticated,service_role;
grant execute on function private.club_church_impl(uuid,text,text),public.club_church(uuid,text,text) to authenticated;

-- Enforce direct family plans and church allocations against active kids.
-- A church billing household acquires neither extra rights nor a zero-child cap.
create function private.guard_club_limit() returns trigger language plpgsql security definer set search_path='' as $$
declare cap int;
begin
  if new.household_id is null then return null; end if;
  perform 1 from public.households where id=new.household_id for no key update;
  select min(x.seats) into cap from (
    select p.child_limit as seats from public.membership_plans p join public.household_subscriptions s on s.plan_id=p.id
      where s.household_id=new.household_id and s.status in ('active','comped','trialing')
        and p.plan_key<>'church' and (s.current_period_end is null or s.current_period_end>now())
    union all
    select seats from private.club_church_allocations where household_id=new.household_id and paid_until>now()
  ) x;
  if cap is not null and (select count(*) from public.child_profiles where household_id=new.household_id and status='active')>cap
    then raise exception 'Choose a plan that covers all active kids.'; end if;
  return null;
end $$;
revoke all on function private.guard_club_limit() from public,anon,authenticated,service_role;
create trigger club_child_limit after insert or update of status,household_id on public.child_profiles
  for each row when (new.status='active') execute function private.guard_club_limit();
create trigger club_subscription_limit after insert or update of status,household_id,plan_id,current_period_end on public.household_subscriptions
  for each row execute function private.guard_club_limit();
create trigger club_sponsored_limit after update of household_id,seats on private.club_church_allocations
  for each row execute function private.guard_club_limit();
