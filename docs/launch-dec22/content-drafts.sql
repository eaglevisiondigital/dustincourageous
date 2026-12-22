WITH verses AS (
  INSERT INTO public.power_verses(scripture_passage_id,slug,title,kid_explanation,say_it,live_it,give_it_away,status)
  SELECT p.id,x.slug,x.title,x.explain,x.say,x.live,x.give,'draft'
  FROM (VALUES
    ('Psalm 56:3','trust-on-the-first-try','My First Try','David told God when he felt afraid. You can tell God how you feel, too.','God, I trust You when I feel afraid.','Ask a grown-up to practice something new with you. Try the first step together.','Tell someone in your family about a time you trusted God.'),
    ('1 John 4:4','i-belong-to-god','I Belong to God','John reminded the children that they belonged to God. His Spirit lives in us.','I belong to God. He is greater than anything I face.','When someone wants you to leave a friend out, make room for that friend.','Invite someone in your family to play a game. Let them pick the game.')
  ) AS x(ref,slug,title,explain,say,live,give)
  JOIN public.scripture_passages p ON p.reference=x.ref AND p.translation='KJV' AND p.status='published'
  ON CONFLICT (slug) DO NOTHING RETURNING slug
), prayers AS (
  INSERT INTO public.prayer_prompts(scripture_passage_id,slug,title,category,prompt_text,status)
  SELECT p.id,x.slug,x.title,x.category,x.body,'draft'
  FROM (VALUES
    ('2 Timothy 1:7','a-turn-to-speak','My Turn to Speak','courage','Dear God, thank You for giving me a sound mind. When it is my turn to read out loud, help me take a breath and read one word at a time. In Jesus'' name, amen.'),
    ('1 John 4:4','room-for-one-more','Room for One More','love','Dear God, thank You that I belong to You. Help me notice when someone feels left out. Give me the courage to ask them to play. In Jesus'' name, amen.')
  ) AS x(ref,slug,title,category,body)
  JOIN public.scripture_passages p ON p.reference=x.ref AND p.translation='KJV' AND p.status='published'
  ON CONFLICT (slug) DO NOTHING RETURNING slug
), challenges_added AS (
  INSERT INTO public.challenges(slug,title,challenge_type,description,instructions,status)
  VALUES
    ('verse-echo','The Echo Game','scripture','Can your family remember a verse together?','Read Psalm 56:3 with a grown-up. Take turns being the echo.','draft'),
    ('pass-the-courage','Pass the Courage','kindness','Cheer someone on as they learn something new.','Read 2 Timothy 1:7 together. Think of a way to show love with your words.','draft'),
    ('save-a-seat','Save a Seat','family','Help someone feel welcome at your table.','Read 1 John 4:4 together. Talk about what it means to belong to God.','draft')
  ON CONFLICT (slug) DO NOTHING RETURNING id,slug
), steps AS (
  INSERT INTO public.challenge_steps(challenge_id,sort_order,title,instructions)
  SELECT c.id,x.n,x.title,x.body FROM challenges_added c JOIN (VALUES
    ('verse-echo',0,'Listen and repeat','Ask a grown-up to read a few words at a time. Echo each part.'),
    ('verse-echo',1,'Switch places','Say the verse a little at a time. Let your grown-up echo you.'),
    ('pass-the-courage',0,'Look closely','Watch someone at home try a new skill. What did they work hard on?'),
    ('pass-the-courage',1,'Tell them','Name one thing they did well. Try saying, “I saw you keep going when that got tricky.”'),
    ('save-a-seat',0,'Make a place','Ask a grown-up who will be at the next meal. Fold a napkin for each person.'),
    ('save-a-seat',1,'Welcome someone','Invite someone to sit with you. Ask about the best part of their day.')
  ) AS x(slug,n,title,body) USING(slug)
  RETURNING challenge_id
)
SELECT (SELECT count(*) FROM verses) verses, (SELECT count(*) FROM prayers) prayers,
       (SELECT count(*) FROM challenges_added) challenges, (SELECT count(*) FROM steps) steps;
