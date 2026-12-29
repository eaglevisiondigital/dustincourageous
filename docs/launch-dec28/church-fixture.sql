-- Isolated recovery only. Run church-fixture.sql, church.sql, church-test.sql
-- in a single session, in that order. The last file rolls everything back.
begin;
do $$ begin
  if current_setting('dc.recovery_mode',true) is distinct from 'isolated' or
    exists (select from public.membership_plans) then
    raise exception 'A fresh isolated recovery is required.';
  end if;
end $$;
set local statement_timeout='30s';
insert into public.membership_plans(plan_key,name,monthly_price_cents) values
 ('free','Synthetic free',0),('premium','Synthetic premium',null);
insert into public.plan_entitlements(plan_id,entitlement_key)
  select id,'digital_books' from public.membership_plans where plan_key='premium';
