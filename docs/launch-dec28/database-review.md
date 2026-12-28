# Combined database review

Run from the repository root on the **empty disposable native recovery database** named `owner` on the local PostgreSQL 17 socket below. It must have only the repository recovery bootstrap, inactive jobs and synthetic seed. Never use a hosted database. No gateway or live credentials are needed.

The proposals install together in one transaction. `church.sql` adds plan metadata used by `billing.sql`. Billing withdraws direct service access to the earlier church receipt helper. `access.sql` requires a processed payment receipt for purchased books. `reader.sql` supplies the device gate. A native test session table stands in for hosted Auth sessions.

The command preserves each suite's checks and uses savepoints so fixtures do not overlap. It runs the original church unit fixture before billing takes over the receipt path. With all four proposals present, the billing fixture also issues and redeems a church seat after renewal. The reader fixture uses two matching digital checkout receipts in place of its standalone unverified purchase rows. The order fixtures use negative order numbers to avoid consuming the order sequence. The final rollback removes test DDL and rows.

```bash
set -eo pipefail
python3 - <<'PY' | PGOPTIONS='-c dc.recovery_mode=isolated' psql -XqAt -v ON_ERROR_STOP=1 -h /tmp/dc-recovery-reader -p 55439 -U postgres -d owner
from pathlib import Path
folder = Path('docs/launch-dec28')
def read(name):
    return (folder / (name + '.sql')).read_text()
def replace(source, fragment, replacement):
    if source.count(fragment) != 1:
        raise ValueError('Review changed fixture before proceeding: ' + fragment)
    return source.replace(fragment, replacement)
def suite(name, script):
    print('savepoint ' + name + ';')
    print(replace(script, '\nrollback;', '\nrollback to ' + name + ';'))

print("""begin;
do $$ begin
  if current_database()<>'owner' or current_user<>'postgres' or inet_server_addr() is not null
    or current_setting('dc.recovery_mode',true) is distinct from 'isolated'
    or exists(select from auth.users) or to_regclass('auth.sessions') is not null
    or exists(select from public.membership_plans) or exists(select from public.orders)
    or exists(select from public.households) or exists(select from cron.job where active)
    or not exists(select from public.books where slug='dc-recovery-synthetic-book')
  then raise exception 'Empty native recovery required'; end if;
end $$;
savepoint standalone;""")
print(replace(read('church-fixture'), '\nbegin;', ''), read('church'))
print(replace(read('church-test'), '\nrollback;', '\nrollback to standalone;'))
print(replace(read('access-fixture'), '\nbegin;', ''))
print(replace(read('reader-test-setup'), '\nbegin;', ''))
for name in ('church', 'billing', 'access', 'reader'):
    print(read(name))
suite('access_checks', read('access-test'))

billing = replace(read('billing-test'),
    'public.orders(id,household_id,purchaser_user_id,status,payment_provider,subtotal_cents,total_cents)',
    'public.orders(order_number,id,household_id,purchaser_user_id,status,payment_provider,subtotal_cents,total_cents) overriding system value')
billing = replace(billing, 'select ord,home,buyer,', 'select -row_number() over(),ord,home,buyer,')
anchor = "select pg_temp.check_result(pg_temp.apply_receipt('CLUB-MINISTRY',kind=>'canceled')='canceled','church cancellation');"
billing = replace(billing, anchor, """
reset role;
set local request.jwt.claims='{}';
create temp table recipient as select gen_random_uuid() adult,gen_random_uuid() home;
create temp table reservation(code text);
grant select on recipient to authenticated;
grant select,insert on reservation to authenticated;
insert into auth.users(id,raw_app_meta_data,raw_user_meta_data) select adult,'{}','{}' from recipient;
insert into public.households(id,name,created_by) select home,'Fixture',adult from recipient;
select set_config('request.jwt.claim.sub',buyer::text,true) from test_orders where sku='CLUB-MINISTRY';
set local role authenticated;
insert into reservation select public.club_church_seats(church,1)->>'code'
  from test_orders where sku='CLUB-MINISTRY';
select set_config('request.jwt.claim.sub',adult::text,true) from recipient;
select pg_temp.check_result(public.club_church(home,'test-church',code)->>'seats'='1','renewed church seat redeemed')
  from recipient,reservation;
select pg_temp.check_result(private.household_has_active_entitlement(home,'digital_books'),'funded coverage') from recipient;
reset role;
set local request.jwt.claims='{"role":"service_role"}';
set local role service_role;
""" + anchor + """
reset role;
set local request.jwt.claims='{}';
set local role authenticated;
select pg_temp.check_result(not private.household_has_active_entitlement(home,'digital_books'),'sponsorship ended') from recipient;
reset role;
set local request.jwt.claims='{"role":"service_role"}';
set local role service_role;
""")
suite('billing_checks', billing)

reader = read('reader-test')
for number, title in enumerate(('book_a', 'book_b'), 1):
    standalone = ("insert into public.household_book_access(household_id,book_id,source_type)\n"
                  f"  select home,{title},'purchase' from fixture;")
    reader = replace(reader, standalone, f"""
create temp table purchase_{number} as
  select home,buyer,{title} title,gen_random_uuid() product,gen_random_uuid() ord from fixture;
grant select on purchase_{number} to service_role;
insert into public.products(id,product_key,product_type,name,base_price_cents)
  select product,product::text,'digital','Fixture title',100 from purchase_{number};
insert into public.product_book_access_rules(product_id,book_id) select product,title from purchase_{number};
insert into public.orders(id,household_id,purchaser_user_id,order_number,status,total_cents) overriding system value
  select ord,home,buyer,-{number},'pending_payment',100 from purchase_{number};
insert into public.order_items(order_id,product_id,quantity,unit_price_cents,line_total_cents,product_name_snapshot)
  select ord,product,1,100,100,'Fixture title' from purchase_{number};
insert into public.checkout_sessions(order_id,household_id,user_id,status,payment_provider,provider_checkout_id)
  select ord,home,buyer,'provider_pending','nmi_test','checkout-{number}' from purchase_{number};
set local role service_role;
select public.mark_order_paid_from_provider(ord,'nmi_test','payment-{number}',p_provider_event_id=>'event-{number}',
  p_payload=>jsonb_build_object('provider_checkout_id','checkout-{number}','amount_cents',100,'currency','USD',
    'payment_id','payment-{number}','event_id','event-{number}','provider','nmi_test','order_id',ord,'status','paid'))
  from purchase_{number};
reset role;
""")
suite('reader_checks', reader)
print("""rollback;
select current_database(), (select count(*) from auth.users) as users,
  (select count(*) from public.orders) as orders, (select count(*) from public.membership_plans) as plans,
  to_regclass('auth.sessions') is null as sessions_removed,
  to_regclass('private.reader_devices') is null as devices_removed,
  to_regclass('private.club_test_events') is null as billing_removed,
  to_regclass('private.club_church_receipts') is null as church_removed,
  to_regclass('private.kings_kids_codes') is null as codes_removed;""")
PY
```

## Observed results

The generated SQL ran in one connection through the local Node PostgreSQL driver on PostgreSQL 17.12. The command above uses the standard `psql` client for the same input. The 40 standalone church checks passed. With all proposals installed, the access and reader assertions passed, as did 48 billing assertions and three additional assertions for renewed church seats, sponsored access and revocation. After rollback, `owner` had zero users, orders and plans. The temporary Auth session table and private tables checked at the end were absent.

These tests exercise the database roles and functions on synthetic data. The payment records represent service-side fixtures. Hosted sign-in, merchant settlement, renewal, approved private editions and deployed client behavior each require separate evidence.
