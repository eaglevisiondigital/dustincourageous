-- REVIEW ONLY. TEST database only. No provider, codes or paid orders are created.
-- Refuse to replace existing purchase permissions without reviewed reconciliation.
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated'
    or exists(select 1 from public.household_book_access where source_type='purchase')
  then raise exception 'Use a clean isolated TEST database'; end if;
end $$;

-- A processed receipt freezes the qualifying title even if the listing is retired.
-- A product must explicitly map one digital edition, never a physical SKU or plan.
create table private.reader_purchases (
  grant_id uuid primary key references public.household_book_access(id) on delete cascade,
  event_id uuid not null references public.payment_webhook_events(id) on delete restrict,
  order_id uuid not null references public.orders(id) on delete restrict,
  buyer uuid not null references auth.users(id) on delete cascade,
  household_id uuid not null references public.households(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  unique(order_id,book_id)
);
create index reader_buyer_idx on private.reader_purchases(household_id,buyer);
create table private.kings_kids_codes (
  code_hash bytea primary key check(octet_length(code_hash)=32),
  id uuid unique not null default gen_random_uuid(),
  household_id uuid unique references public.households(id) on delete set null,
  redeemed_by uuid unique references auth.users(id) on delete set null,
  redeemed_at timestamptz,
  check(household_id is null or redeemed_at is not null)
);
create table private.kings_kids_limits (
  account uuid primary key references auth.users(id) on delete cascade,
  window_start timestamptz not null,
  attempts integer not null
);
alter table private.reader_purchases enable row level security;
alter table private.kings_kids_codes enable row level security;
alter table private.kings_kids_limits enable row level security;
revoke all on private.reader_purchases,private.kings_kids_codes,private.kings_kids_limits
  from public,anon,authenticated,service_role;

create function private.verify_reader_purchase() returns trigger language plpgsql
security definer set search_path='' as $$
declare home uuid;
begin
  if new.status<>'processed' or new.provider<>'nmi_test' or new.processed_at is null then return new; end if;
  insert into private.reader_purchases(grant_id,event_id,order_id,buyer,household_id,book_id)
    select distinct a.id,new.id,o.id,o.purchaser_user_id,o.household_id,a.book_id
    from public.orders o
    join public.checkout_sessions c on c.order_id=o.id and c.household_id=o.household_id
      and c.user_id=o.purchaser_user_id and c.status='completed' and c.completed_at is not null
      and c.payment_provider=new.provider and nullif(trim(c.provider_checkout_id),'') is not null
    join public.order_items i on i.order_id=o.id and i.line_total_cents>0 and i.quantity>0
    join public.products p on p.id=i.product_id and p.product_type='digital'
      and p.metadata->>'interval' is null
    join public.product_book_access_rules r on r.product_id=p.id and r.is_active and r.duration_days is null
    join public.household_book_access a on a.household_id=o.household_id and a.book_id=r.book_id
      and a.source_type='purchase' and a.source_id=o.id::text and a.ends_at is null
    where o.id=new.order_id and o.status='paid' and o.paid_at is not null and o.total_cents>0
      and o.payment_provider=new.provider and nullif(trim(o.provider_payment_id),'') is not null
      and o.currency='USD' and o.canceled_at is null and o.refunded_at is null
      and new.payload @> jsonb_build_object('order_id',o.id,'provider',new.provider,
        'payment_id',o.provider_payment_id,'event_id',new.provider_event_id,'status','paid',
        'provider_checkout_id',c.provider_checkout_id,'currency',o.currency,'amount_cents',o.total_cents)
      and not exists(select 1 from public.product_book_access_rules extra
        where extra.product_id=p.id and extra.is_active and extra.book_id<>a.book_id)
      and not exists(select 1 from public.product_entitlement_rules extra
        where extra.product_id=p.id and extra.is_active)
    on conflict do nothing;
  if not found then return new; end if;

  -- Onboarding normally assigns Free. Repair only a missing base tier.
  select household_id into home from private.reader_purchases where event_id=new.id limit 1;
  perform 1 from public.households where id=home and status='active' for no key update;
  if found then
    insert into public.household_subscriptions(household_id,plan_id,status,metadata)
      select home,p.id,'active','{"system_assigned":true}'::jsonb
      from public.membership_plans p where p.plan_key='free' and p.is_active
        and coalesce(p.monthly_price_cents,0)=0 and coalesce(p.annual_price_cents,0)=0
        and not exists(select 1 from public.plan_entitlements e where e.plan_id=p.id
          and e.entitlement_key in ('digital_books','full_challenge_library','premium_content'))
        and not exists(select 1 from public.household_subscriptions s
          where s.household_id=home and s.status in ('active','comped','trialing','past_due','paused')
            and (s.current_period_end is null or s.current_period_end>now()));
  end if;
  return new;
end $$;
revoke all on function private.verify_reader_purchase() from public,anon,authenticated,service_role;
create trigger reader_paid_receipt after insert or update of status on public.payment_webhook_events
  for each row execute function private.verify_reader_purchase();

create view private.active_reader_purchases with (security_invoker=true) as
  select r.* from private.reader_purchases r
  join public.orders o on o.id=r.order_id and o.household_id=r.household_id and o.purchaser_user_id=r.buyer
  join public.payment_webhook_events e on e.id=r.event_id and e.status='processed' and e.order_id=o.id
  join public.household_book_access a on a.id=r.grant_id and a.source_type='purchase'
    and a.source_id=o.id::text and a.household_id=r.household_id and a.book_id=r.book_id
  where o.status in ('paid','processing','partially_fulfilled','fulfilled')
    and o.canceled_at is null and o.refunded_at is null and a.starts_at<=now() and (a.ends_at is null or a.ends_at>now());
revoke all on private.active_reader_purchases from public,anon,authenticated,service_role;

-- Preserve the existing tier, manual and gift logic. A purchase needs its own receipt.
create or replace function private.child_has_digital_book_access(p_child_profile_id uuid,p_book_id uuid)
returns boolean language sql stable security definer set search_path='' as $$
  select auth.uid() is not null and private.can_manage_child(p_child_profile_id)
    and exists(select 1 from public.child_profiles cp where cp.id=p_child_profile_id and cp.status='active' and (
      private.household_has_active_entitlement(cp.household_id,'digital_books') or
      exists(select 1 from public.household_book_access a where a.household_id=cp.household_id
        and a.book_id=p_book_id and a.source_type<>'purchase' and a.starts_at<=now() and (a.ends_at is null or a.ends_at>now())) or
      exists(select 1 from private.active_reader_purchases r where r.household_id=cp.household_id and r.book_id=p_book_id)
    ))
$$;

create function private.kings_kids_impl(p_household_id uuid,p_guardian_session_token text,p_code text)
returns text language plpgsql security definer set search_path='' as $$
declare
  buyer_id uuid:=auth.uid();
  grant_ref uuid;
  tries integer;
  paid_order uuid;
  features text[];
begin
  if buyer_id is null or private.can_manage_household(p_household_id) is not true
  then raise exception 'Unlock Family Hub' using errcode='42501'; end if;
  perform 1 from public.households where id=p_household_id and status='active' for no key update;
  if not found or private.guardian_unlock_session_valid(p_household_id,p_guardian_session_token) is not true
  then raise exception 'Unlock Family Hub' using errcode='42501'; end if;
  -- One lifetime redemption per buyer and household, including simultaneous attempts.
  perform pg_advisory_xact_lock(hashtextextended('dc-kings-kids:'||buyer_id::text,0));
  select id into grant_ref from private.kings_kids_codes where household_id=p_household_id;
  if found then
    if (select count(distinct entitlement_key) from public.household_entitlement_grants
      where household_id=p_household_id and source_type='promotion' and source_id='kings-kids:'||grant_ref
        and starts_at<=now() and ends_at is null and entitlement_key in ('digital_books','full_challenge_library'))=2
    then return 'lifetime'; end if;
    return 'unavailable';
  end if;
  if exists(select 1 from private.kings_kids_codes where redeemed_by=buyer_id)
  then return 'unavailable'; end if;
  select o.id into paid_order from private.active_reader_purchases r
    join public.orders o on o.id=r.order_id
    where r.buyer=buyer_id and r.household_id=p_household_id order by o.id limit 1 for share of o;
  if paid_order is null then return 'purchase_required'; end if;
  if p_code is null then return 'eligible'; end if;
  -- Match preview's fixed one-minute, twelve-attempt limit. Return denials so counts commit.
  insert into private.kings_kids_limits as l values(buyer_id,date_trunc('minute',clock_timestamp()),1)
    on conflict(account) do update set window_start=excluded.window_start,
      attempts=case when l.window_start=excluded.window_start then least(13,l.attempts+1) else 1 end
    returning attempts into tries;
  if tries>12 then return 'limited'; end if;
  if length(p_code)>256 or btrim(p_code)='' then return 'invalid'; end if;
  select array_agg(e.entitlement_key) into features from public.membership_plans p
    join public.plan_entitlements e on e.plan_id=p.id
    where p.plan_key='premium' and p.is_active;
  if coalesce(features @> array['digital_books','full_challenge_library'],false) is not true
  then return 'unavailable'; end if;
  update private.kings_kids_codes set household_id=p_household_id,redeemed_by=buyer_id,redeemed_at=clock_timestamp()
    where code_hash=extensions.digest(upper(btrim(p_code)),'sha256') and redeemed_at is null
    returning id into grant_ref;
  if grant_ref is null then return 'invalid'; end if;
  insert into public.household_entitlement_grants(household_id,entitlement_key,source_type,source_id)
    select p_household_id,key,'promotion','kings-kids:'||grant_ref from unnest(features) key;
  return 'lifetime';
end $$;
create function public.kings_kids(p_household_id uuid,p_guardian_session_token text,p_code text default null)
returns text language sql security invoker set search_path='' as $$
  select private.kings_kids_impl(p_household_id,p_guardian_session_token,p_code)
$$;
revoke all on function private.kings_kids_impl(uuid,text,text),public.kings_kids(uuid,text,text)
  from public,anon,authenticated,service_role;
grant execute on function private.kings_kids_impl(uuid,text,text),public.kings_kids(uuid,text,text) to authenticated;
