"""Disposable content for the loopback Auth/PostgREST and parent browser walks."""
from uuid import UUID, uuid4


def seed(sql, good, check, a, b, admin):
    # Only the fixed local HTTP harness supplies this SQL connection. Keep the
    # real publish triggers enabled. No existing content is reviewed or changed.
    challenge, verse, prayer = ([str(uuid4()) for _ in range(3)] for _ in range(3))
    passage = uuid4()
    owner, reviewer = UUID(a["home"]), UUID(admin["id"])
    sql(f"""BEGIN;
    DO $$ BEGIN
      IF current_setting('dc.recovery_mode', true) IS DISTINCT FROM 'isolated' THEN
        RAISE EXCEPTION 'Parent fixtures require isolated recovery';
      END IF;
    END $$;
    INSERT INTO public.challenges(id,slug,title,challenge_type,access_level) VALUES
      ('{challenge[0]}','test-{challenge[0]}','TEST Echo Game','scripture','free'),
      ('{challenge[1]}','test-{challenge[1]}','TEST Premium challenge','scripture','premium'),
      ('{challenge[2]}','test-{challenge[2]}','TEST Draft challenge','scripture','free');
    INSERT INTO public.challenge_steps(challenge_id,sort_order,title,instructions) VALUES
      ('{challenge[0]}',1,'Listen and repeat','Echo each part of the verse.'),
      ('{challenge[0]}',2,'Switch places','Let your grown-up echo you.'),
      ('{challenge[1]}',1,'TEST Premium step','Premium fixture only.'),
      ('{challenge[2]}',1,'TEST Draft step','Draft fixture only.');
    INSERT INTO public.scripture_passages(id,reference,translation,verse_text)
      VALUES ('{passage}','Psalm 56:3','KJV','What time I am afraid, I will trust in thee.');
    INSERT INTO public.power_verses(id,slug,title,scripture_passage_id,access_level) VALUES
      ('{verse[0]}','test-{verse[0]}','TEST Trust God','{passage}','free'),
      ('{verse[1]}','test-{verse[1]}','TEST Premium verse','{passage}','premium'),
      ('{verse[2]}','test-{verse[2]}','TEST Draft verse','{passage}','free');
    INSERT INTO public.prayer_prompts(id,slug,title,prompt_text,access_level) VALUES
      ('{prayer[0]}','test-{prayer[0]}','TEST A Prayer of Trust',
       'Dear God, thank You for being with me. I trust You when I feel afraid. In Jesus'' name, amen.','free'),
      ('{prayer[1]}','test-{prayer[1]}','TEST Premium prayer','Dear God, thank You for today. Amen.','premium'),
      ('{prayer[2]}','test-{prayer[2]}','TEST Draft prayer','Dear God, thank You for my family. Amen.','free');
    INSERT INTO public.dc_content_reviews(entity_type,entity_id,requested_by,status,content_fingerprint,notes)
      SELECT kind,id,'{reviewer}','approved',private.dc_entity_fingerprint(kind,id),'Synthetic isolation test only'
      FROM (VALUES ('challenge','{challenge[0]}'::uuid),('challenge','{challenge[1]}'),
                   ('scripture_passage','{passage}'),('power_verse','{verse[0]}'),('power_verse','{verse[1]}'),
                   ('prayer_prompt','{prayer[0]}'),('prayer_prompt','{prayer[1]}')) AS fixtures(kind,id);
    UPDATE public.challenges SET status='published' WHERE id IN ('{challenge[0]}','{challenge[1]}');
    UPDATE public.scripture_passages SET status='published' WHERE id='{passage}';
    UPDATE public.power_verses SET status='published' WHERE id IN ('{verse[0]}','{verse[1]}');
    UPDATE public.prayer_prompts SET status='published' WHERE id IN ('{prayer[0]}','{prayer[1]}');
    INSERT INTO public.entitlement_definitions(entitlement_key,name)
      VALUES ('full_challenge_library','TEST challenge access'),('premium_content','TEST premium access')
      ON CONFLICT DO NOTHING;
    INSERT INTO public.household_entitlement_grants(household_id,entitlement_key,source_type)
      VALUES ('{owner}','full_challenge_library','manual'),('{owner}','premium_content','manual');
    COMMIT;""")

    # Query by ID without status or access filters so only RLS hides the rows.
    for user, label, visible in [(a, "entitled", 2), (b, "free", 1)]:
        for table, ids in [("challenges", challenge), ("power_verses", verse), ("prayer_prompts", prayer)]:
            rows = good(f"/rest/v1/{table}?select=id&id=in.({','.join(ids)})", token=user["token"])
            check({row["id"] for row in rows} == set(ids[:visible]), f"HTTP {label} {table} visibility excludes drafts")
        steps = good(f"/rest/v1/challenge_steps?select=challenge_id,sort_order&challenge_id=in.({','.join(challenge)})",
                     token=user["token"])
        expected = [(challenge[0], 1), (challenge[0], 2)]
        if visible == 2:
            expected.append((challenge[1], 1))
        check(sorted((row["challenge_id"], row["sort_order"]) for row in steps) == sorted(expected),
              f"HTTP {label} steps respect challenge access")
