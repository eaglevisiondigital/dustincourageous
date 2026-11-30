import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE) : 'playwright-core');
const root = process.cwd();
const out = process.env.EVIDENCE_DIR ?? 'artifacts/r16-3-club';
mkdirSync(out, { recursive: true });
const updatedSite = process.env.FIXTURE_SITE ?? 'http://127.0.0.1:5197';
const fixtureHost = 'r21fixture.invalid';
const sampleSession = globalThis.crypto.randomUUID();
const userId = '10000000-0000-4000-8000-000000000001';
const homeId = '10000000-0000-4000-8000-000000000002';
const children = ['Sally', 'QA Comet', 'QA Nova'].map((display_name, index) => ({
  id: '20000000-0000-4000-8000-00000000000' + (index + 1), household_id: homeId, display_name, birth_year: 2019 - index, status: 'active'
}));
const household = { id: homeId, name: 'Walker Family', timezone: 'America/Chicago', status: 'active' };
const book = { id: '30000000-0000-4000-8000-000000000001', book_number: 1, cover_asset_key: 'book1-front.jpeg', slug:'the-no-fear-secret', description:'Synthetic Book One companion fixture.', completion_xp:150, title: 'The No-Fear Secret™', status: 'coming_soon' };
const created_at = '2026-11-28T20:00:00Z';
const user = { id: userId, aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', user_metadata: { family_relationship: 'parent' }, app_metadata: {}, created_at };
const plan = { id: 'fixture-plan', plan_key: 'free', name: 'Adventure Club Free', description: 'Synthetic plan for local visual verification.', monthly_price_cents: 0 };
const tiers = JSON.parse((await import('node:fs')).readFileSync(root+'/shared/club-membership-tiers.json', 'utf8'));
const policy = JSON.parse((await import('node:fs')).readFileSync(root+'/shared/returns-policy.json', 'utf8'));
const steps = [
  ['reading','Read The No-Fear Secret™',150],
  ['power_verse','God Gave Me Power, Love, and a Sound Mind',75],
  ['devotional','No Fear Here: 3-Day Alpha',105],
  ['identity','The Greater One Is In Me',0],
  ['prayer','Choose Faith Prayer',25],
  ['challenge','Alpha Demo: Choose Faith',100],
  ['activity','Book #1 Coloring Sheets',25]
];
const tables = {
  products: [{id:'fixture-product', product_key:'fixture-book', name:'Book One Paperback', product_type:'physical_book', base_price_cents:1499, currency:'USD', image_asset_key:'book1-front.jpeg', product_variants:[]}],
  get_checkout_readiness: [{provider_configured:false, provider_status:'disabled', health_status:'disabled'}],
  checkout_session_summary: [{checkout_status:'canceled', order_status:'canceled'}],
  create_guardian_unlock_session: 'fixture-unlock-result',
  get_child_book_adventure_steps: steps.map(([step_type,title,xp_reward], position) => ({ step_id:'fixture-step-'+position, step_type, title, xp_reward, is_required:true, is_completed:step_type==='identity' })),
  membership_plans: [plan],
  household_subscriptions: [{ id: 'fixture-subscription', plan_id: plan.id, status: 'active', membership_plans: plan }],
  power_verses: [{ id: 'fixture-verse', title: 'God Gave Me Power, Love, and a Sound Mind', kid_explanation: 'Fear does not get to tell you who you are.', say_it: 'God has given me power, love, and a sound mind.', live_it: 'When fear tries to speak today, answer it with what God says.', give_it_away: 'Encourage someone else with this truth.', memorize_xp: 75, scripture_passages: { reference: '2 Timothy 1:7', translation:'KJV', verse_text:'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.' } }],
  household_members: [{ household_id: homeId, role: 'guardian', households: household }],
  child_profiles: children,
  household_membership_summary: [{ plan_name: 'Adventure Club Free', plan_description: 'Free household access to the Dustin Courageous Adventure Club.', subscription_status: 'active', plan_entitlements: ['book_companions', 'family_faith'], granted_entitlements: [] }],
  parent_child_progress_summary: children.map(child => ({ child_profile_id: child.id, household_id: homeId, display_name: child.display_name, total_xp: 0, weekly_stars: 0, lifetime_badges: 0, completed_challenges: 0, verses_memorized: 0, devotional_days_completed: 0, books_completed: 0, unlocked_rewards: 0 })),
  child_level_progress: [{ current_level_name: 'Courage Starter', current_level_number: 1, total_xp: 0, next_level_name: 'Courage Builder', xp_to_next_level: 250 }],
  books: [book],
  child_book_reading_positions: [{ child_profile_id: children[0].id, book_id: book.id, revision: 'rev-1', page_number: 3, updated_at: created_at, books: { title: book.title } }],
  user_notifications: [{ id: '40000000-0000-4000-8000-000000000001', user_id: userId, title: 'Fixture notification', body: 'Sample family activity for the browser check.', status: 'unread', created_at }],
  has_book_access: true,
  guardian_pin_status: [{ configured: true }],
  get_child_book_adventure_summary: [{ required_steps: 7, completed_required_steps: 1, progress_percent: 14 }]
};
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH ?? '/usr/bin/chromium', args:['--no-sandbox', '--disable-dev-shm-usage'] });
const results = {};
async function fixtureContext(viewport, site) {
  const ctx = await browser.newContext({ viewport, reducedMotion:'reduce' });
  await ctx.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin === site) return route.continue();
    if (url.hostname === 'dustincourageous.com' && url.pathname.startsWith('/assets/')) {
      const path = [root+'/club-app/public'+url.pathname, root+url.pathname].find(existsSync);
      return path ? route.fulfill({path}) : route.fulfill({status:204});
    }
    if (url.hostname !== fixtureHost) return route.fulfill({status:204});
    const key = url.pathname.split('/').at(-1);
    const headers = { 'access-control-allow-origin':'*', 'access-control-allow-headers':'*', 'access-control-allow-methods':'GET,HEAD,POST,PATCH,OPTIONS', 'access-control-expose-headers':'content-range', 'content-range':'*/0' };
    if (req.method() === 'HEAD' || req.method() === 'OPTIONS') return route.fulfill({ status:200, headers });
    if (process.env.READER_ONLY && url.pathname.startsWith('/storage/v1/object/')) {
      return route.fulfill({path:root+'/club-app/public/assets/images/book1-front.jpeg',contentType:'image/jpeg',headers});
    }
    const readerData = {
      get_digital_book: {availability:'ready', revision:'fixture-reader', page_number:1,
        pages:[1,2].map(page=>({path:book.id+'/fixture-reader/'+page+'.jpeg',alt:'Synthetic page '+page+' using public cover art'}))},
      save_digital_book_position: key==='save_digital_book_position' ? req.postDataJSON().p_page_number : null
    };
    const data = key === 'user' ? user :
      key === 'token' ? {user, access_token:sampleSession, refresh_token:sampleSession, expires_in:86400, token_type:'bearer'} :
      (process.env.READER_ONLY ? readerData[key] : null) ?? tables[key] ?? [];
    const json = req.headers().accept?.includes('vnd.pgrst.object') && Array.isArray(data) ? data[0] ?? null : data;
    await route.fulfill({ json, headers });
  });
  return ctx;
}
async function run(label, viewport) {
  const site = updatedSite;
  const context = await fixtureContext(viewport, site);
  const page = await context.newPage();
  const selectors = {};
  const errors = [];
  const consoleErrors = [];
  const wait = () => page.waitForLoadState('networkidle');
  const shot = ['desktop','phone-390'].includes(label);
  page.on('pageerror', error => { errors.push(error.message); console.log('Browser:', error.message); });
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  results[label] = { selectors, errors, consoleErrors };
  const style = (node, pseudo) => {
    const {backgroundImage, backgroundColor, borderTopColor, color} = getComputedStyle(node, pseudo);
    return {backgroundImage, backgroundColor, borderTopColor, color};
  };
  async function save(name, selector, options = {}) {
    const { capture = true, main = false, fullPage = false } = options;
    const node = page.locator(selector).first();
    await node.waitFor({ timeout: 5000 });
    await wait();
    const geometry = await page.evaluate(async () => {
      const scroller = document.scrollingElement;
      const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
      const maxTop = () => scroller.scrollHeight - window.innerHeight;
      const jump = top => window.scrollTo(0, top, 'instant');
      async function settleAt(target) {
        let stableFrames = 0;
        for (let frame = 0; frame < 90 && stableFrames < 5; frame += 1) {
          const top = target();
          jump(top);
          await nextFrame();
          stableFrames = scroller.scrollTop === top && target() === top ? stableFrames + 1 : 0;
        }
      }
      await document.fonts.ready;
      await settleAt(() => 0);
      const start = scroller.scrollTop;
      const step = Math.max(1, Math.floor(window.innerHeight * 0.8));
      for (let top = step; top < maxTop(); top += step) {
        jump(top);
        await nextFrame();
      }
      // Recompute the bottom after late-rendering data and lazy images settle.
      await settleAt(maxTop);
      const end = scroller.scrollTop;
      const limit = maxTop();
      jump(0);
      await nextFrame();
      return {start, end, limit, viewport: window.innerWidth, document: scroller.scrollWidth};
    });
    assert.equal(geometry.start, 0);
    assert.equal(geometry.end, geometry.limit);
    assert.equal(geometry.document, geometry.viewport);
    console.log(label, name, JSON.stringify(geometry));
    selectors[name] = await node.evaluate(style);
    if (shot && capture && /^(family-overview|family-store-cart|membership-order-history|kid-|game-|club-return-status)/.test(name)) {
      if (main) await page.evaluate(() => document.documentElement.scrollTop = 0);
      await node.evaluate(async element => {
        await document.fonts.ready;
        await Promise.all([...element.querySelectorAll('img')].map(img => img.decode().catch(() => {})));
      });
      const target = main ? page : node;
      const screenshotOptions = {path:out+'/'+label+'-'+name+'.jpg', quality:80, animations:'disabled'};
      if (main) screenshotOptions.fullPage = fullPage;
      else screenshotOptions.style = '.app-header { position: static !important; }';
      await target.screenshot(screenshotOptions);
    }
  }
  const button = name => page.getByRole('button', {name, exact:true}).first().click();
  async function policyIn(selector) {
    const placement = page.locator(selector).getByText(policy,{exact:true});
    await placement.waitFor();
    assert.equal((await placement.textContent()).trim(), policy);
    console.log(label, 'PASS policy', selector, policy);
  }
  async function tierCheck(selector, name) {
    const panel=page.locator(selector).filter({hasText:'Paid enrollment is not open yet.'}).last();
    for (const tier of tiers) {
      const card=panel.locator('.membership-plan-card').filter({hasText:tier.option});
      const amount=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(tier.cents/100)+' / '+tier.interval;
      await card.getByText(amount,{exact:true}).waitFor();
      console.log(label,'PASS',name,tier.option,amount);
    }
    await panel.getByText('Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.',{exact:true}).waitFor();
    assert.equal(await panel.locator('.membership-plan-card button').count(), 0);
    if (shot) await panel.screenshot({path:out+'/'+label+'-'+name+'.jpg', quality:84});
  }
  await page.goto(site);
  await button('New family? Create An Account');
  await tierCheck('.settings-card', 'signup-tiers');
  await button('Back To Sign In');
  await page.getByLabel('Email',{exact:true}).fill('fixture@example.invalid');
  await page.getByLabel('Password',{exact:true}).fill(globalThis.crypto.randomUUID());
  await button('Sign In');
  await page.getByRole('heading', {name:'Walker Family'}).waitFor();
  console.log(label, 'PASS synthetic adult sign-in; Walker Family loaded');
  if (process.env.READER_ONLY) {
    await button('Lock Kid View');
    await button('My Books');
    await button('Open digital book');
    const reader = page.getByRole('dialog');
    await reader.getByText('Your place is saved on page 1.',{exact:true}).waitFor({timeout:8000});
    await reader.getByRole('button',{name:'Next Page',exact:true}).click();
    await reader.getByText('Your place is saved on page 2.',{exact:true}).waitFor({timeout:8000});
    await reader.getByRole('button',{name:'Read page text',exact:true}).click();
    await reader.getByText('Synthetic page 2 using public cover art',{exact:true}).waitFor();
    const geometry = await reader.evaluate(async el => {
      const nextFrame = () => new Promise(resolve=>requestAnimationFrame(resolve));
      el.scrollTop = 0;
      await nextFrame();
      const start = el.scrollTop;
      const limit=el.scrollHeight-el.clientHeight;
      for(let y=200;y<limit;y+=200) {
        el.scrollTop=y;
        await nextFrame();
      }
      el.scrollTop=limit;
      await nextFrame();
      return {start,end:el.scrollTop,limit,width:el.clientWidth,content:el.scrollWidth,viewport:innerWidth,document:document.scrollingElement.scrollWidth};
    });
    assert.equal(geometry.start,0); assert.equal(geometry.end,geometry.limit);
    assert.equal(geometry.width,geometry.content); assert.equal(geometry.document,geometry.viewport);
    console.log(label,'PASS two-page synthetic reader opened and saved both pages; modal rect and scroll',JSON.stringify(geometry));
    if (shot) await reader.screenshot({path:out+'/'+label+'-digital-reader-fixture.jpg',quality:82});
    await reader.getByRole('button',{name:'Close Book',exact:true}).click();
    assert.equal(await reader.count(),0);
    assert.deepEqual(errors,[]); assert.deepEqual(consoleErrors,[]);
    await context.close();
    return;
  }
  await save('family-overview', '.parent-hero');
  await save('family-progress-grid', '.parent-progress-overview');
  await save('child-detail-progress', '.parent-progress-card');
  await save('child-detail-rewards', '.family-detail-grid > .family-section-card:first-child');
  await save('child-detail-notifications', '.family-detail-grid > .family-section-card:last-child');
  await save('child-detail-reading', '.child-reading-history', {capture:false});
  await button('Membership & Settings');
  await save('membership-access', '.membership-access-card');
  await save('membership-privacy', '.privacy-controls-card');
  await save('membership-referral-support', '.referral-support-card', {capture:false});
  await save('membership-settings', '.settings-card');
  await tierCheck('.settings-card', 'membership-tiers');
  await save('membership-order-history', '.order-history-card');
  await policyIn('.order-history-card');
  await save('membership-plan', '.membership-plan-card');
  await button('Notifications');
  await save('settings-notifications', '.settings-card');
  await button('Household');
  await save('settings-household', '.settings-card');
  await page.locator('.family-settings-tabs button').last().click();
  await save('settings-pin', '.settings-card');
  await button('Family');
  await save('family-activities', '.family-workspace .family-section-card');
  await save('family-faith', '.family-faith-card');
  await button('Groups');
  await save('family-groups', '.family-groups-card');
  await button('Events');
  await save('family-events', '.family-events-card');
  await button('Store');
  await save('family-store', '.family-store-hero');
  await save('family-store-catalog', '.store-catalog', {capture:false});
  await page.getByRole('button', {name:'Add to Cart',exact:false}).first().click();
  await save('family-store-cart', '.store-cart');
  await policyIn('.store-cart');
  assert(await page.getByRole('button',{name:'Checkout coming soon',exact:false}).first().isDisabled());
  console.log(label, 'PASS Club checkout is disabled', await page.getByRole('button',{name:'Checkout coming soon',exact:false}).first().textContent());
  await button('Family Overview');
  await page.getByRole('button',{name:'View Adventure',exact:true}).first().click();
  await page.getByRole('heading',{name:'Hey, Sally!'}).waitFor({timeout:5000});
  await button('Lock Kid View');
  await page.getByRole('button',{name:'Unlock Family Hub',exact:true}).waitFor();
  console.log(label, 'PASS Sally View Adventure, then Lock Kid View');
  await save('kid-home', '.kid-adventure-hero');
  await page.locator('.child-switcher').filter({hasText:'QA Comet'}).click();
  await page.getByRole('heading', {name:'Hey, QA Comet!'}).waitFor({timeout:5000});
  await save('kid-personal-comet', '.kid-adventure-hero', {});
  await page.locator('.child-switcher').filter({hasText:'QA Nova'}).click();
  await page.getByRole('heading', {name:'Hey, QA Nova!'}).waitFor({timeout:5000});
  await save('kid-personal-nova', '.kid-adventure-hero', {});
  await page.locator('.child-switcher').filter({hasText:'Sally'}).click();
  for (const [name, tab, target] of [
    ['kid-bible','Bible Basecamp','main h1'],
    ['kid-books','My Books','main h1'],
    ['kid-trophies','Trophy Room','main h1'],
    ['kid-activities','Activities','main h1'],
  ]) {
    await button(tab);
    const hero = { 'kid-bible':'.bible-hero', 'kid-books':'.bookshelf-hero', 'kid-trophies':'.trophy-hero', 'kid-activities':'.activities-hero'}[name];
    await save(name, hero ?? target);
    if (name === 'kid-bible') {
      await page.getByText(tables.power_verses[0].scripture_passages.verse_text,{exact:true}).first().waitFor();
      console.log(label,'PASS KJV',tables.power_verses[0].scripture_passages.verse_text);
      for (const [subtab, heading] of [['Memory','Memory'],['Devotionals','Devotionals'],['Who I Am','Who I Am'],['Prayer','Prayer']]) {
        await button(subtab);
        await save('bible-'+heading.toLowerCase().replaceAll(' ','-'),'.bible-hero',{capture:false});
      }
    }
    if (name === 'kid-books') {
      const required = page.locator('.book-adventure-step');
      await required.first().waitFor();
      assert.equal(await required.count(), 7);
      console.log(label, 'PASS seven Book Adventure steps');
    }
  }
  await save('game-scramble', '.dc-scripture-scramble');
  await page.locator('.dc-scramble-bank button').first().click();
  assert.equal(await page.locator('.dc-scramble-answer button').count(), 1);
  await button('Give Me a Hint');
  await page.locator('.dc-scramble-feedback').filter({hasText:/check the order|the next tile/i}).first().waitFor({timeout:5000});
  await button('Read the Verse');
  await page.locator('.dc-scramble-full-verse').waitFor();
  console.log(label,'PASS Scripture Scramble tile, hint and verse; theme', await page.locator('.dc-scripture-scramble').evaluate(node=>getComputedStyle(node).backgroundImage));
  await button('Start Puzzle');
  await save('game-puzzle', '.dc-picture-puzzle');
  const champion = page.getByRole('button',{name:/40 pieces/i}).first();
  await champion.click();
  await button('Start Puzzle');
  await save('game-puzzle-40','.dc-picture-puzzle');
  const tiles = page.locator('.dc-puzzle-board button');
  assert.equal(await tiles.count(), 40);
  await tiles.nth(0).click();
  await tiles.nth(1).click();
  console.log(label,'PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme',await page.locator('.dc-picture-puzzle').evaluate(node=>getComputedStyle(node).backgroundImage));
  await button('View Missions');
  await save('activity-missions', '.dc-courage-missions');
  await save('activity-missions-shield', '.dc-courage-missions header img', {capture:false});
  await button('Go to Coloring');
  await save('activity-coloring', '.dc-coloring-zone');
  await save('activity-coloring-shield', '.dc-coloring-zone header img', {capture:false});
  await page.locator('.dc-color-digitally').first().click();
  await save('activity-coloring-studio', '.dc-digital-coloring');
  await button('Unlock Family Hub');
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[type=password]').fill(String(1000 + Math.floor(Math.random() * 9000)));
  await dialog.getByRole('button',{name:'Unlock Family Hub',exact:true}).click();
  await page.getByRole('navigation',{name:'Family Hub area'}).waitFor({timeout:5000});
  await button('Family Overview');
  await page.getByRole('heading',{name:'Walker Family'}).waitFor({timeout:5000});
  console.log(label, 'PASS locked Kid View and synthetic PIN unlock restored Family Hub');
  await page.evaluate(({homeId}) => sessionStorage.setItem('dc-store-checkout:'+homeId,'fixture-checkout'), {homeId});
  await page.goto(site+'/?checkout=canceled');
  await policyIn('.store-return-status');
  await page.getByText('This checkout did not complete. Your cart is still here if you want to try again.',{exact:true}).waitFor();
  await save('club-return-status','.store-return-status');
  assert.deepEqual(errors, []);
  assert.deepEqual(consoleErrors, []);
  console.log(label, Object.keys(selectors).length+' measured; zero document overflow, uncaught browser errors or console errors');
  await context.close();
}
try {
  const viewports = [1440,320,390,430].map(width => [width===1440?'desktop':'phone-'+width,{width,height:width===1440?900:844}]);
  for (const [label, viewport] of viewports) {
    if (!process.env.CHECK_WIDTH || Number(process.env.CHECK_WIDTH) === viewport.width) await run(label, viewport);
  }
} finally {
  writeFileSync(out+'/computed-styles.json', JSON.stringify(results,null,2)+'\n');
  await browser.close();
}
