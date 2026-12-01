-- Real Club SQL and roles in a disposable recovery database. Synthetic data rolls back.
\if :{?prayer_baseline}
\else
\set prayer_baseline false
\endif
begin;
set local statement_timeout = '30s';
select set_config('dc.test_prayer_baseline', :'prayer_baseline', true);
create temp table prayer_fixture as
  select gen_random_uuid() as admin, gen_random_uuid() as series;
insert into auth.users(id, raw_app_meta_data, raw_user_meta_data)
  select admin, '{}'::jsonb, '{}'::jsonb from prayer_fixture;
insert into public.app_admins(user_id, role, status)
  select admin, 'super_admin', 'active' from prayer_fixture;
insert into public.devotional_series(id, title, slug)
  select series, 'R25 synthetic devotional', 'r25-synthetic-devotional' from prayer_fixture;
do $test$ begin
  perform set_config('request.jwt.claim.sub', (select admin::text from prayer_fixture), true);
end $test$;
grant select on prayer_fixture to authenticated;

create function pg_temp.assert_prayer_result(command text, expected text, label text)
returns void language plpgsql as $test$
declare actual text := 'accepted';
begin
  begin
    execute command;
  exception when raise_exception then
    if sqlerrm = 'Dustin Courageous prayers must begin with "Dear God,".' then
      actual := 'rejected exact opening';
    elsif sqlerrm = 'Dustin Courageous prayers must be addressed to God, not Jesus. Begin with "Dear God,".' then
      actual := 'rejected Jesus address';
    else
      raise;
    end if;
  end;
  if actual is distinct from expected then
    raise exception 'FAIL %: expected % but got %', label, expected, actual;
  end if;
  raise notice 'PASS %: %', label, actual;
end;
$test$;
grant execute on function pg_temp.assert_prayer_result(text, text, text) to authenticated;

set local role authenticated;
do $test$
declare
  test record;
  series_id uuid := (select series from prayer_fixture);
  baseline boolean := current_setting('dc.test_prayer_baseline')::boolean;
  expected text;
begin
  for test in
    select * from (values
      (1, 'literal "Dear God,"', 'Dear God,'),
      (2, 'literal plus prayer body', 'Dear God, help us follow You.'),
      (3, 'lowercase "dear God,"', 'dear God,'),
      (4, 'upper-case "DEAR GOD,"', 'DEAR GOD,'),
      (5, 'double space "Dear  God,"', 'Dear  God,'),
      (6, 'space before comma "Dear God ,"', 'Dear God ,'),
      (7, 'leading space " Dear God,"', ' Dear God,'),
      (8, 'embedded tab', E'Dear\tGod,'),
      (9, 'leading tab', E'\tDear God,'),
      (10, 'leading newline', E'\nDear God,'),
      (11, 'nonbreaking space between words', U&'Dear\00a0God,'),
      (12, 'missing comma "Dear God"', 'Dear God'),
      (13, 'different address "Dear Jesus,"', 'Dear Jesus,')
    ) as examples(number, label, opening)
  loop
    expected := case
      when test.number <= 2 then 'accepted'
      when test.number = 13 then 'rejected Jesus address'
      when baseline and test.number between 3 and 8 then 'accepted'
      else 'rejected exact opening'
    end;
    -- NBSP classification depends on the baseline database locale. Enforce the
    -- literal rejection in the fixed suite independently of the original locale.
    if baseline and test.number = 11 then
      continue;
    end if;
    perform pg_temp.assert_prayer_result(
      format('select public.admin_create_prayer_prompt(%L, %L, %L)',
             'R25 synthetic prayer', 'r25-prayer-' || test.number, test.opening),
      expected, 'prayer prompt save / ' || test.label
    );
    perform pg_temp.assert_prayer_result(
      format('select public.admin_add_devotional_day(%L, %L, %L, %L, p_prayer_prompt => %L)',
             series_id, test.number, 'R25 synthetic day', 'Synthetic test body', test.opening),
      expected, 'devotional day save / ' || test.label
    );
    perform pg_temp.assert_prayer_result(
      format('select public.admin_create_family_faith_guide(%L, %L, p_prayer_prompt => %L)',
             'r25-family-' || test.number, 'R25 synthetic guide', test.opening),
      expected, 'Family Faith save / ' || test.label
    );
  end loop;

  if not baseline then
    perform pg_temp.assert_prayer_result(
      $$select public.admin_create_prayer_prompt('Required', 'r25-required', ' ')$$,
      'rejected exact opening', 'required prayer save / blank rejected'
    );
    perform pg_temp.assert_prayer_result(
      format($$select public.admin_add_devotional_day(%L, 14, 'Optional', 'Body', p_prayer_prompt => ' ')$$, series_id),
      'accepted', 'optional devotional prayer remains omittable'
    );
    perform pg_temp.assert_prayer_result(
      $$select public.admin_create_family_faith_guide('r25-family-optional', 'Optional', p_prayer_prompt => ' ')$$,
      'accepted', 'optional Family Faith draft prayer remains omittable'
    );
  end if;
end;
$test$;
reset role;

-- For preflight and launch checks, model a pre-existing stored variant in the
-- old schema. Disable only the three opening triggers temporarily for fixture setup.
\if :prayer_baseline
\else
do $test$
declare prayer_passed boolean;
begin
  select passed into strict prayer_passed from public.admin_get_production_launch_gate()
    where check_key = 'dear_god_prayers';
  if prayer_passed is distinct from true then
    raise exception 'FAIL exact prayer text did not pass the launch check';
  end if;
  raise notice 'PASS launch theology check / literal prayers accepted';
end;
$test$;

alter table public.prayer_prompts disable trigger enforce_prayer_prompt_opening;
alter table public.devotional_days disable trigger enforce_devotional_prayer_opening;
alter table public.family_faith_guides disable trigger enforce_family_faith_prayer_opening;
update public.prayer_prompts set prompt_text = 'dear God,' where slug = 'r25-prayer-1';
update public.devotional_days set prayer_prompt = 'Dear  God,'
  where devotional_series_id = (select series from prayer_fixture) and day_number = 1;
update public.family_faith_guides set prayer_prompt = ' Dear God,' where guide_key = 'r25-family-1';
alter table public.prayer_prompts enable trigger enforce_prayer_prompt_opening;
alter table public.devotional_days enable trigger enforce_devotional_prayer_opening;
alter table public.family_faith_guides enable trigger enforce_family_faith_prayer_opening;

set local role authenticated;
do $test$
declare
  test record;
  prayer_passed boolean;
  verified integer := 0;
begin
  for test in
    select 'prayer_prompt' as entity, id, 'prayer_opening' as issue
    from public.prayer_prompts where slug = 'r25-prayer-1'
    union all
    select 'devotional_series', series, 'devotional_prayer_opening' from prayer_fixture
    union all
    select 'family_faith_guide', id, 'family_prayer_opening'
    from public.family_faith_guides where guide_key = 'r25-family-1'
  loop
    if not exists (
      select from public.dc_preflight_scan(test.entity, test.id)
      where issue_code = test.issue and severity = 'error'
    ) then
      raise exception 'FAIL preflight % did not report %', test.entity, test.issue;
    end if;
    raise notice 'PASS preflight % / stored variant: % (error)', test.entity, test.issue;
    verified := verified + 1;
  end loop;
  if verified <> 3 then
    raise exception 'FAIL preflight expected three visible stored fixture variants, found %', verified;
  end if;
  select passed into strict prayer_passed from public.admin_get_production_launch_gate()
    where check_key = 'dear_god_prayers';
  if prayer_passed is distinct from false then
    raise exception 'FAIL launch theology check accepted stored variants';
  end if;
  raise notice 'PASS launch theology check / stored variants rejected';
end;
$test$;
reset role;
\endif
rollback;
