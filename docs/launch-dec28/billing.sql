-- REVIEW ONLY after church.sql in a disposable TEST deployment. No provider calls.
-- The trusted server must independently verify the designated NMI TEST merchant,
-- subscription, event and charge status, with USD amounts and UTC service periods.
-- Call only after server reconciliation. Never pass through a browser result.
-- Use the isolated recovery setting or a separate TEST database explicitly
-- configured with dc.club_test_mode=isolated. Do not enable either on production.
-- This proposal replaces service access to record_church_test_receipt with
-- public.reconcile_club_test. Call the latter as follows after verification.
--   initial: processed paid event (including subscription_id), full order total
--   renewal: new settled transaction, same subscription, monthly amount only
--   canceled/expired: no transaction, zero paid cents and the matching term
-- The initial settled charge may include merchandise and shipping. Only the
-- single approved monthly line renews. This routine never marks an order paid.

create table private.club_test_events (
  event_ref text primary key,
  kind text not null check (kind in ('initial','renewal','canceled','expired')),
  checkout_id uuid not null references public.checkout_sessions(id) on delete cascade,
  provider_checkout text not null,
  subscription_id uuid not null references public.household_subscriptions(id) on delete cascade,
  provider_subscription text not null,
  transaction_ref text unique,
  paid_cents bigint not null,
  monthly_cents bigint not null,
  period_start timestamptz not null,
  period_end timestamptz not null,
  received_at timestamptz not null default clock_timestamp()
);
create unique index club_one_initial_checkout on private.club_test_events(checkout_id) where kind='initial';
create unique index club_one_initial_subscription on private.club_test_events(provider_subscription) where kind='initial';
create unique index club_one_monthly_receipt on private.club_test_events(subscription_id,period_start)
  where kind in ('initial','renewal');
alter table private.club_test_events enable row level security;
revoke all on private.club_test_events from public,anon,authenticated,service_role;

-- All church receipts now have to pass the same checkout binding as family plans.
revoke execute on function private.record_church_test_receipt(uuid,uuid,text,integer,bigint) from service_role;

create function private.reconcile_club_test_impl(
  p_provider text,p_event text,p_kind text,p_checkout uuid,p_provider_checkout text,
  p_subscription text,p_transaction text,p_currency text,p_paid_cents bigint,p_monthly_cents bigint,
  p_start timestamptz,p_end timestamptz
) returns text language plpgsql security definer set search_path='' set timezone='UTC' as $$
declare
  c public.checkout_sessions%rowtype; o public.orders%rowtype; item public.order_items%rowtype;
  plan public.membership_plans%rowtype; s public.household_subscriptions%rowtype;
  prior private.club_test_events%rowtype; first_event private.club_test_events%rowtype;
  church uuid; kids integer; monthly bigint;
begin
  if (auth.jwt()->>'role') is distinct from 'service_role' then
    raise exception 'Service authorization required.' using errcode='42501';
  end if;
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated'
     and current_setting('dc.club_test_mode',true) is distinct from 'isolated' then
    raise exception 'Isolated TEST deployment required.' using errcode='42501';
  end if;
  if p_provider is distinct from 'nmi_test' or p_currency is distinct from 'USD'
     or p_kind is null or p_kind not in ('initial','renewal','canceled','expired')
     or nullif(btrim(p_event),'') is null or nullif(btrim(p_provider_checkout),'') is null
     or coalesce(p_subscription,'') !~ '^[A-Za-z0-9_-]{1,128}$' or p_subscription='0'
     or p_start is null or p_end is null or not isfinite(p_start) or not isfinite(p_end)
  then raise exception 'Check the TEST event.'; end if;

  -- Preserve the existing checkout -> order -> attempt lock order.
  select * into c from public.checkout_sessions where id=p_checkout for update;
  if not found or c.status<>'completed' or c.payment_provider is distinct from p_provider
     or c.provider_checkout_id is distinct from p_provider_checkout or c.completed_at is null
     or c.completed_at>c.expires_at then raise exception 'Completed TEST checkout required.'; end if;
  select * into strict o from public.orders where id=c.order_id for update;
  perform 1 from private.checkout_handoff_attempts where checkout_session_id=c.id
    and provider=p_provider and provider_checkout_id=p_provider_checkout and state='finalized' for share;
  if not found or o.household_id is distinct from c.household_id
    or o.purchaser_user_id is distinct from c.user_id or o.payment_provider is distinct from p_provider
    or o.currency<>p_currency then raise exception 'Provider handoff mismatch.'; end if;

  select * into prior from private.club_test_events where event_ref=p_event;
  if found then
    if (prior.kind,prior.checkout_id,prior.provider_checkout,prior.provider_subscription,prior.transaction_ref,
        prior.paid_cents,prior.monthly_cents,prior.period_start,prior.period_end)
       is distinct from (p_kind,p_checkout,p_provider_checkout,p_subscription,p_transaction,
                         p_paid_cents,p_monthly_cents,p_start,p_end)
    then raise exception 'Conflicting event replay.'; end if;
    return 'duplicate';
  end if;

  perform 1 from public.households where id=c.household_id for no key update;
  if p_kind<>'initial' then
    select * into first_event from private.club_test_events where checkout_id=c.id and kind='initial';
    if not found or first_event.provider_subscription<>p_subscription
      or first_event.monthly_cents is distinct from p_monthly_cents
    then raise exception 'Original subscription required.'; end if;
    select * into s from public.household_subscriptions where id=first_event.subscription_id
      and household_id=c.household_id and provider=p_provider and provider_subscription_id=p_subscription
      and status='active' for update;
    if not found then raise exception 'Subscription is not active.'; end if;
  end if;

  if p_kind in ('canceled','expired') then
    -- Canceled means effective immediately. A scheduled cancellation remains
    -- covered through its paid term. Expiry cannot be reported early.
    if p_paid_cents is distinct from 0 or p_transaction is not null
       or (p_start,p_end) is distinct from (s.current_period_start,s.current_period_end)
       or (p_kind='expired' and p_end>clock_timestamp())
    then raise exception 'Terminal event does not match the current term.'; end if;
    update public.household_subscriptions set status=p_kind where id=s.id;
  else
    if o.status not in ('paid','processing','partially_fulfilled','fulfilled') or o.paid_at is null
       or o.refunded_at is not null or o.canceled_at is not null
       or coalesce(p_transaction,'') !~ '^[A-Za-z0-9_-]{1,128}$' or p_transaction in ('0',p_subscription)
       or p_start>now() or p_end<=now() or p_end-p_start not between interval '28 days' and interval '31 days'
       or not exists (select from public.household_members hm join public.households h on h.id=hm.household_id
         where h.id=c.household_id and h.status='active' and hm.user_id=c.user_id and hm.status='active'
           and hm.role in ('owner','parent','guardian'))
    then raise exception 'Verified monthly TEST charge required.'; end if;

    -- STRICT rejects both a missing membership and a second monthly line.
    select * into strict item from public.order_items where order_id=o.id and sku_snapshot like 'CLUB-%' for share;
    select * into strict plan from public.membership_plans where is_active and plan_key=case item.sku_snapshot
      when 'CLUB-CHILD' then 'premium' when 'CLUB-FAMILY' then 'family_3'
      when 'CLUB-FAMILY-7' then 'family_7' when 'CLUB-MINISTRY' then 'church' end for share;
    monthly:=plan.monthly_price_cents;
    if plan.plan_key='church' then
      -- The server must capture these on the priced order line before handoff.
      church:=(item.metadata->>'church_id')::uuid;
      kids:=(item.metadata->>'covered_kids')::integer;
      if not exists (select from public.organization_members where organization_id=church
        and user_id=c.user_id and status='active' and role in ('owner','admin'))
      then raise exception 'Church manager required.'; end if;
      monthly:=public.club_church_quote(kids);
    end if;
    if monthly is null or monthly<=0 or p_monthly_cents is distinct from monthly or item.quantity<>1
      or item.unit_price_cents<>monthly or item.line_total_cents<>monthly or item.discount_cents<>0
      or o.total_cents<monthly or p_paid_cents is distinct from
        (case when p_kind='initial' then o.total_cents else monthly end)
    then raise exception 'TEST charge amount mismatch.'; end if;

    if p_kind='initial' then
      if o.provider_payment_id is distinct from p_transaction or o.paid_at<p_start or o.paid_at>=p_end
        or not exists (
          select from public.payment_webhook_events w where w.order_id=o.id and w.provider=p_provider
          and w.provider_event_id=p_event and w.status='processed'
          and w.payload @> jsonb_build_object('provider',p_provider,'event_id',p_event,'order_id',o.id,
            'payment_id',p_transaction,'provider_checkout_id',p_provider_checkout,'amount_cents',p_paid_cents,
            'currency',p_currency,'status','paid','subscription_id',p_subscription))
        or exists (select from private.club_test_events where checkout_id=c.id)
      then raise exception 'Initial TEST payment mismatch.'; end if;
      insert into public.household_subscriptions(household_id,plan_id,status,provider,
        provider_subscription_id,current_period_start,current_period_end)
      values(c.household_id,plan.id,'active',p_provider,p_subscription,p_start,p_end) returning * into s;
    else
      if s.plan_id<>plan.id or s.current_period_end is distinct from p_start or s.cancel_at_period_end
        or exists (select from public.orders where payment_provider=p_provider and provider_payment_id=p_transaction)
      then raise exception 'Renewal does not follow the paid term.'; end if;
      update public.household_subscriptions set current_period_start=p_start,current_period_end=p_end where id=s.id;
      if church is not null then
        -- Keep claimed seats across a contiguous renewal, never revive unused codes.
        perform 1 from public.organizations where id=church for update;
        update private.club_church_allocations set paid_until=p_end
          where church_id=church and household_id is not null and paid_until=p_start;
      end if;
    end if;
    if church is not null then
      perform private.record_church_test_receipt(church,s.id,p_transaction,kids,monthly);
    end if;
  end if;

  insert into private.club_test_events(event_ref,kind,checkout_id,provider_checkout,subscription_id,
    provider_subscription,transaction_ref,paid_cents,monthly_cents,period_start,period_end)
  values(p_event,p_kind,c.id,p_provider_checkout,s.id,p_subscription,p_transaction,
    p_paid_cents,p_monthly_cents,p_start,p_end);
  return p_kind;
end $$;

create function public.reconcile_club_test(
  p_provider text,p_event text,p_kind text,p_checkout uuid,p_provider_checkout text,
  p_subscription text,p_transaction text,p_currency text,p_paid_cents bigint,p_monthly_cents bigint,
  p_start timestamptz,p_end timestamptz
) returns text language sql security invoker set search_path='' as $$
  select private.reconcile_club_test_impl(p_provider,p_event,p_kind,p_checkout,p_provider_checkout,
    p_subscription,p_transaction,p_currency,p_paid_cents,p_monthly_cents,p_start,p_end)
$$;
revoke all on function private.reconcile_club_test_impl(text,text,text,uuid,text,text,text,text,bigint,bigint,timestamptz,timestamptz),
  public.reconcile_club_test(text,text,text,uuid,text,text,text,text,bigint,bigint,timestamptz,timestamptz)
  from public,anon,authenticated;
grant execute on function private.reconcile_club_test_impl(text,text,text,uuid,text,text,text,text,bigint,bigint,timestamptz,timestamptz),
  public.reconcile_club_test(text,text,text,uuid,text,text,text,text,bigint,bigint,timestamptz,timestamptz)
  to service_role;
