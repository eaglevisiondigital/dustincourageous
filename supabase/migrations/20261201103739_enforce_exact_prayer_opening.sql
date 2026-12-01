-- Enforce the literal opening on new writes, content preflight and the launch gate.
-- Keep leading whitespace visible to the write trigger while retaining optional blanks
-- and existing trailing-space normalization. Existing content is not rewritten.
-- These replacements preserve the existing owners, grants and security modes.

BEGIN;

CREATE OR REPLACE FUNCTION private.enforce_dc_prayer_opening()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  v_field text := tg_argv[0];
  v_prayer text;
begin
  v_prayer := to_jsonb(new) ->> v_field;

  if v_field = 'prompt_text' or (v_prayer is not null and btrim(v_prayer) <> '') then
    if btrim(v_prayer) ~* '^Dear[[:space:]]+Jesus([,[:space:]]|$)' then
      raise exception 'Dustin Courageous prayers must be addressed to God, not Jesus. Begin with "Dear God,".';
    end if;

    if v_prayer is null or not starts_with(v_prayer, 'Dear God,') then
      raise exception 'Dustin Courageous prayers must begin with "Dear God,".';
    end if;
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_add_devotional_day(p_series_id uuid, p_day_number integer, p_title text, p_body text, p_scripture_id uuid DEFAULT NULL::uuid, p_prayer_prompt text DEFAULT NULL::text, p_action_step text DEFAULT NULL::text, p_xp_reward integer DEFAULT 0)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare v_id uuid;
begin
  if not private.is_content_admin() then
    raise exception 'Content administrator access required';
  end if;

  insert into public.devotional_days(
    devotional_series_id,day_number,title,body,scripture_passage_id,
    prayer_prompt,action_step,xp_reward
  )
  values(
    p_series_id,p_day_number,trim(p_title),trim(p_body),p_scripture_id,
    nullif(rtrim(p_prayer_prompt),''),nullif(trim(p_action_step),''),greatest(p_xp_reward,0)
  )
  returning id into v_id;

  return v_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_create_family_faith_guide(p_guide_key text, p_title text, p_book_id uuid DEFAULT NULL::uuid, p_description text DEFAULT NULL::text, p_scripture_passage_id uuid DEFAULT NULL::uuid, p_discussion_prompt text DEFAULT NULL::text, p_prayer_prompt text DEFAULT NULL::text, p_family_action text DEFAULT NULL::text, p_access_level text DEFAULT 'free'::text, p_status text DEFAULT 'draft'::text, p_sort_order integer DEFAULT 0)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  v_id uuid;
begin
  if not private.is_content_admin() then
    raise exception 'Content administrator access required';
  end if;

  insert into public.family_faith_guides (
    guide_key,book_id,title,description,scripture_passage_id,
    discussion_prompt,prayer_prompt,family_action,
    access_level,status,sort_order
  )
  values (
    trim(p_guide_key),p_book_id,trim(p_title),nullif(trim(p_description),''),
    p_scripture_passage_id,nullif(trim(p_discussion_prompt),''),
    nullif(rtrim(p_prayer_prompt),''),nullif(trim(p_family_action),''),
    p_access_level,p_status,p_sort_order
  )
  returning id into v_id;

  return v_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_create_prayer_prompt(p_title text, p_slug text, p_prompt_text text, p_category text DEFAULT 'general'::text, p_scripture_id uuid DEFAULT NULL::uuid, p_xp_reward integer DEFAULT 0, p_access_level text DEFAULT 'free'::text, p_status text DEFAULT 'draft'::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare v_id uuid;
begin
  if not private.is_content_admin() then
    raise exception 'Content administrator access required';
  end if;

  insert into public.prayer_prompts(
    title,slug,prompt_text,category,scripture_passage_id,xp_reward,access_level,status
  )
  values(
    trim(p_title),trim(p_slug),rtrim(p_prompt_text),trim(p_category),
    p_scripture_id,greatest(p_xp_reward,0),p_access_level,p_status
  )
  returning id into v_id;

  return v_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.dc_preflight_scan(p_entity_type text, p_entity_id uuid)
 RETURNS TABLE(issue_code text, severity text, message text)
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare
  v_payload jsonb;
  v_text text;
  v_prayer text;
  v_missing integer;
begin
  if not private.is_content_admin() then
    raise exception 'Content administrator access required';
  end if;

  v_payload := private.dc_entity_payload(p_entity_type,p_entity_id);

  if v_payload is null then
    return query
      select 'entity_not_found','error','Content record was not found.';
    return;
  end if;

  v_text := v_payload::text;

  if position('—' in v_text) > 0 then
    return query
      select
        'em_dash','error',
        'DC published copy cannot contain an em dash. Replace it with normal punctuation or an en dash.';
  end if;

  if v_text ~* 'Dear[[:space:]]+Jesus([,[:space:]]|$)' then
    return query
      select
        'prayer_to_jesus','error',
        'Dustin Courageous prayers are addressed to God, not Jesus. Begin the prayer with "Dear God,".';
  end if;

  if p_entity_type='prayer_prompt' then
    select prompt_text into v_prayer
    from public.prayer_prompts
    where id=p_entity_id;

    if v_prayer is null
       or not starts_with(v_prayer, 'Dear God,') then
      return query
        select
          'prayer_opening','error',
          'Prayer prompts must begin with "Dear God,".';
    end if;

    if not exists (
      select 1
      from public.prayer_prompts
      where id=p_entity_id
        and scripture_passage_id is not null
    ) then
      return query
        select
          'prayer_scripture_link','warning',
          'Consider linking this guided prayer to a verified Scripture passage.';
    end if;
  end if;

  if p_entity_type='family_faith_guide' then
    if not exists (
      select 1
      from public.family_faith_guides
      where id=p_entity_id
        and scripture_passage_id is not null
    ) then
      return query
        select
          'family_scripture','error',
          'Family Faith guides must include a Scripture connection.';
    end if;

    if not exists (
      select 1
      from public.family_faith_guides
      where id=p_entity_id
        and nullif(btrim(discussion_prompt),'') is not null
    ) then
      return query
        select
          'family_discussion','error',
          'Family Faith guides must include a Talk About It discussion prompt.';
    end if;

    select prayer_prompt into v_prayer
    from public.family_faith_guides
    where id=p_entity_id;

    if v_prayer is null
       or not starts_with(v_prayer, 'Dear God,') then
      return query
        select
          'family_prayer_opening','error',
          'Family Faith guides must include a prayer that begins with "Dear God,".';
    end if;

    if not exists (
      select 1
      from public.family_faith_guides
      where id=p_entity_id
        and nullif(btrim(family_action),'') is not null
    ) then
      return query
        select
          'family_action','error',
          'Family Faith guides must include a Do It Together family action.';
    end if;
  end if;

  if p_entity_type='power_verse' then
    if not exists (
      select 1
      from public.power_verses
      where id=p_entity_id
        and scripture_passage_id is not null
    ) then
      return query
        select
          'power_verse_scripture','error',
          'A Power Verse must be linked to a verified Scripture passage.';
    end if;

    if exists (
      select 1
      from public.power_verses
      where id=p_entity_id
        and (
          nullif(btrim(say_it),'') is null
          or nullif(btrim(live_it),'') is null
          or nullif(btrim(give_it_away),'') is null
        )
    ) then
      return query
        select
          'power_verse_identity_actions','warning',
          'Power Verses should normally include Say It, Live It, and Give It Away.';
    end if;
  end if;

  if p_entity_type='identity_truth'
     and not exists (
       select 1
       from public.identity_truths
       where id=p_entity_id
         and scripture_passage_id is not null
     ) then
    return query
      select
        'identity_scripture','warning',
        'Identity truths should normally be anchored to a verified Scripture passage.';
  end if;

  if p_entity_type='devotional_series' then
    if not exists (
      select 1
      from public.devotional_days dd
      where dd.devotional_series_id=p_entity_id
    ) then
      return query
        select
          'devotional_days','error',
          'A devotional series must include at least one devotional day.';
    end if;

    select count(*) into v_missing
    from public.devotional_days dd
    where dd.devotional_series_id=p_entity_id
      and dd.prayer_prompt is not null
      and btrim(dd.prayer_prompt) <> ''
      and not starts_with(dd.prayer_prompt, 'Dear God,');

    if v_missing > 0 then
      return query
        select
          'devotional_prayer_opening','error',
          format(
            '%s devotional prayer(s) do not begin with "Dear God,".',
            v_missing
          );
    end if;

    if exists (
      select 1
      from public.devotional_days dd
      where dd.devotional_series_id=p_entity_id
        and (
          position('—' in coalesce(dd.title,''))>0
          or position('—' in coalesce(dd.body,''))>0
          or position('—' in coalesce(dd.prayer_prompt,''))>0
          or position('—' in coalesce(dd.action_step,''))>0
        )
    ) then
      return query
        select
          'devotional_em_dash','error',
          'One or more devotional days contain an em dash.';
    end if;

    if exists (
      select 1
      from public.devotional_days dd
      where dd.devotional_series_id=p_entity_id
        and dd.scripture_passage_id is null
    ) then
      return query
        select
          'devotional_scripture','warning',
          'One or more devotional days do not have a linked Scripture passage.';
    end if;

    if exists (
      select 1
      from public.devotional_days dd
      where dd.devotional_series_id=p_entity_id
        and nullif(btrim(dd.action_step),'') is null
    ) then
      return query
        select
          'devotional_action','warning',
          'One or more devotional days do not include a practical action step.';
    end if;
  end if;

  if p_entity_type='challenge'
     and not exists (
       select 1
       from public.challenge_steps cs
       where cs.challenge_id=p_entity_id
     ) then
    return query
      select
        'challenge_steps','warning',
        'Adventure Club challenges should normally include at least one concrete challenge step.';
  end if;

  if p_entity_type='book' then
    if not exists (
      select 1 from public.book_power_verses
      where book_id=p_entity_id
    ) then
      return query
        select
          'book_power_verse','warning',
          'The digital Book Adventure should include at least one linked Power Verse.';
    end if;

    if not exists (
      select 1 from public.book_prayer_prompts
      where book_id=p_entity_id
    ) then
      return query
        select
          'book_prayer','warning',
          'The digital Book Adventure should include a linked prayer.';
    end if;

    if not exists (
      select 1 from public.book_identity_truths
      where book_id=p_entity_id
    ) then
      return query
        select
          'book_identity','warning',
          'The digital Book Adventure should include an identity-in-Christ truth.';
    end if;

    if not exists (
      select 1 from public.book_challenges
      where book_id=p_entity_id
    ) then
      return query
        select
          'book_challenge','warning',
          'The digital Book Adventure should include a practical Courage Challenge.';
    end if;
  end if;

  if p_entity_type='notification_template' then
    if not exists (
      select 1
      from public.notification_templates nt
      where nt.id=p_entity_id
        and nullif(btrim(nt.title),'') is not null
        and nullif(btrim(nt.body),'') is not null
    ) then
      return query
        select
          'notification_copy','error',
          'Guardian notification templates require both a title and message body.';
    end if;

    if exists (
      select 1
      from public.notification_templates nt
      where nt.id=p_entity_id
        and nt.notification_type like 'marketing_%'
        and not (nt.default_channels @> array['email']::text[]
                 or nt.default_channels @> array['push']::text[])
    ) then
      return query
        select
          'marketing_delivery','warning',
          'Marketing templates currently have no external delivery channel selected.';
    end if;
  end if;

  if not exists (
    select 1
    from public.dc_governance_standards s
    where s.standard_key='dc-creative-bible'
      and s.version='2026.1'
      and s.is_active=true
      and s.is_locked=true
  ) then
    return query
      select
        'creative_bible_missing','error',
        'The locked Dustin Courageous Bible v2026.1 governance standard is not active.';
  end if;
end;
$function$;

CREATE OR REPLACE FUNCTION private.admin_get_production_launch_gate_impl()
 RETURNS TABLE(area text, check_key text, title text, severity text, passed boolean, detail text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_active_products bigint;
  v_queued_notifications bigint;
  v_active_households bigint;
begin
  if not private.is_app_admin() then
    raise exception 'Adventure Club administrator access required';
  end if;

  select count(*) into v_active_products from public.products where status='active';
  select count(*) into v_queued_notifications
    from public.notification_deliveries
    where status='queued' and next_attempt_at<=now();
  select count(*) into v_active_households
    from public.households where status='active';

  return query select 'DC Governance','locked_standards','Locked DC standards active','blocker',
    (select count(*)>=5 from public.dc_governance_standards s where s.is_active=true and s.is_locked=true),
    (select count(*)::text||' locked active standard(s)' from public.dc_governance_standards s where s.is_active=true and s.is_locked=true);

  return query select 'DC Governance','public_content_current_approval','Published creative content has current approval','blocker',
    not exists(
      select 1 from public.dc_governance_review_status s
      where (
        (s.entity_type='book' and s.entity_status in ('coming_soon','published'))
        or (s.entity_type in ('adventure','challenge','content_item','devotional_series','family_faith_guide') and s.entity_status in ('scheduled','published'))
        or (s.entity_type in ('scripture_passage','power_verse','prayer_prompt','identity_truth','event') and s.entity_status='published')
        or (s.entity_type='product' and s.entity_status='active')
      ) and coalesce(s.approval_current,false)=false
    ),
    (select count(*)::text||' public item(s) with stale or missing DC approval'
      from public.dc_governance_review_status s
      where (
        (s.entity_type='book' and s.entity_status in ('coming_soon','published'))
        or (s.entity_type in ('adventure','challenge','content_item','devotional_series','family_faith_guide') and s.entity_status in ('scheduled','published'))
        or (s.entity_type in ('scripture_passage','power_verse','prayer_prompt','identity_truth','event') and s.entity_status='published')
        or (s.entity_type='product' and s.entity_status='active')
      ) and coalesce(s.approval_current,false)=false);

  return query select 'Theology','dear_god_prayers','All structured prayers begin Dear God','blocker',
    not exists(
      select 1 from public.prayer_prompts where prompt_text is not null and not starts_with(prompt_text, 'Dear God,')
      union all
      select 1 from public.devotional_days where prayer_prompt is not null and btrim(prayer_prompt)<>'' and not starts_with(prayer_prompt, 'Dear God,')
      union all
      select 1 from public.family_faith_guides where prayer_prompt is not null and btrim(prayer_prompt)<>'' and not starts_with(prayer_prompt, 'Dear God,')
    ),
    'Prayer database enforcement active';

  return query select 'Privacy','required_consent_policies','Required guardian consent policies are active','blocker',
    exists(select 1 from public.consent_policies cp where cp.is_active=true and cp.required_for_core_service=true),
    (select count(*)::text||' required active consent policy/policies' from public.consent_policies cp where cp.is_active=true and cp.required_for_core_service=true);

  return query select 'Guardian Safety','guardian_pin_coverage','Active family hubs have guardian PIN protection','blocker',
    (v_active_households=0 or not exists(
      select 1 from public.households h where h.status='active'
        and not exists(select 1 from private.household_guardian_security hgs where hgs.household_id=h.id)
    )),
    (select count(*)::text||' active household(s) missing guardian PIN'
      from public.households h where h.status='active'
        and not exists(select 1 from private.household_guardian_security hgs where hgs.household_id=h.id));

  return query select 'Notifications','delivery_cron','Notification delivery worker cron is active','blocker',
    exists(select 1 from cron.job where jobname='dc-notification-delivery-worker' and active=true),
    coalesce((select 'Schedule: '||schedule from cron.job where jobname='dc-notification-delivery-worker' limit 1),'Cron job missing');

  return query select 'Notifications','delivery_worker_recent','Notification worker has a recent successful run','blocker',
    exists(select 1 from public.delivery_worker_runs dwr where dwr.worker_key='notification-delivery-worker' and dwr.status in ('succeeded','partial') and dwr.completed_at>=now()-interval '5 minutes'),
    coalesce((select 'Last run: '||completed_at::text||' · '||status from public.delivery_worker_runs dwr where dwr.worker_key='notification-delivery-worker' order by dwr.started_at desc limit 1),'Worker has never completed');

  return query select 'Notifications','email_provider','Guardian email delivery provider configured','blocker',
    exists(select 1 from public.integration_providers ip where ip.provider_key='email-primary' and ip.status='active' and ip.health_status in ('healthy','degraded')),
    coalesce((select ip.status||' / '||ip.health_status from public.integration_providers ip where ip.provider_key='email-primary' limit 1),'Email provider record missing');

  return query select 'Notifications','push_provider','Guardian push provider configured','warning',
    exists(select 1 from public.integration_providers ip where ip.provider_key='push-primary' and ip.status='active' and ip.health_status in ('healthy','degraded')),
    coalesce((select ip.status||' / '||ip.health_status from public.integration_providers ip where ip.provider_key='push-primary' limit 1),'Push provider record missing');

  return query select 'Notifications','queued_delivery_backlog','No overdue notification delivery backlog','blocker',
    v_queued_notifications=0,
    v_queued_notifications::text||' due queued delivery/deliveries';

  return query select 'Communications','reminder_rules','At least one automated reminder rule configured','warning',
    exists(select 1 from public.notification_reminder_rules nrr where nrr.status='active'),
    (select count(*)::text||' active reminder rule(s)' from public.notification_reminder_rules nrr where nrr.status='active');

  return query select 'Privacy','privacy_cleanup_cron','Privacy export cleanup cron is active','blocker',
    exists(select 1 from cron.job where jobname='dc-privacy-export-cleanup-daily' and active=true),
    coalesce((select 'Schedule: '||schedule from cron.job where jobname='dc-privacy-export-cleanup-daily' limit 1),'Privacy cleanup cron missing');

  return query select 'Commerce','checkout_cleanup_cron','Expired checkout cleanup cron is active','blocker',
    exists(select 1 from cron.job where jobname='dc-checkout-expiry-cleanup' and active=true),
    coalesce((select 'Schedule: '||schedule from cron.job where jobname='dc-checkout-expiry-cleanup' limit 1),'Checkout cleanup cron missing');

  return query select 'Commerce','active_products_governed','All active products have current DC approval','blocker',
    not exists(
      select 1 from public.products p
      left join public.dc_governance_review_status s on s.entity_type='product' and s.entity_id=p.id
      where p.status='active' and coalesce(s.approval_current,false)=false
    ),
    (select count(*)::text||' active product(s) without current approval'
      from public.products p
      left join public.dc_governance_review_status s on s.entity_type='product' and s.entity_id=p.id
      where p.status='active' and coalesce(s.approval_current,false)=false);

  return query select 'Commerce','payment_provider','Hosted payment provider ready when store is active','blocker',
    (v_active_products=0 or exists(
      select 1 from public.integration_providers ip
      where ip.provider_key='commerce-primary' and ip.status='active' and ip.health_status in ('healthy','degraded')
    )),
    case when v_active_products=0 then 'No active products, payment provider not required yet'
      else coalesce((select ip.status||' / '||ip.health_status from public.integration_providers ip where ip.provider_key='commerce-primary' limit 1),'Commerce provider record missing') end;

  return query select 'Commerce','webhook_health','No payment webhook failures in the last 24 hours','blocker',
    not exists(select 1 from public.payment_webhook_events pwe where pwe.status='failed' and pwe.received_at>=now()-interval '24 hours'),
    (select count(*)::text||' failed webhook event(s) in 24h' from public.payment_webhook_events pwe where pwe.status='failed' and pwe.received_at>=now()-interval '24 hours');

  return query select 'Commerce','stale_pending_orders','No stale pending-payment orders','blocker',
    not exists(select 1 from public.orders o where o.status='pending_payment' and o.created_at<now()-interval '1 hour'),
    (select count(*)::text||' stale pending order(s)' from public.orders o where o.status='pending_payment' and o.created_at<now()-interval '1 hour');

  return query select 'Operations','open_privacy_requests','No aging unresolved privacy requests','warning',
    not exists(select 1 from public.data_privacy_requests dpr where dpr.status not in ('completed','canceled','rejected') and dpr.created_at<now()-interval '7 days'),
    (select count(*)::text||' privacy request(s) open longer than 7 days' from public.data_privacy_requests dpr where dpr.status not in ('completed','canceled','rejected') and dpr.created_at<now()-interval '7 days');
end;
$function$;

COMMIT;
