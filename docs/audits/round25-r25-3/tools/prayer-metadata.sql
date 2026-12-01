select n.nspname || '.' || p.proname as function, to_jsonb(p) - 'prosrc' as attributes
from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on p.pronamespace = n.oid
where (n.nspname, p.proname) in (
  ('private', 'enforce_dc_prayer_opening'),
  ('public', 'admin_add_devotional_day'),
  ('public', 'admin_create_family_faith_guide'),
  ('public', 'admin_create_prayer_prompt'),
  ('public', 'dc_preflight_scan'),
  ('private', 'admin_get_production_launch_gate_impl')
)
order by 1;
select tgname, pg_get_triggerdef(oid) from pg_catalog.pg_trigger
where tgname in ('enforce_prayer_prompt_opening', 'enforce_devotional_prayer_opening',
                 'enforce_family_faith_prayer_opening')
order by 1;
