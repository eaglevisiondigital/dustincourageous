import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE) : 'playwright-core');
const root = process.cwd();
const out = process.env.EVIDENCE_DIR ?? 'docs/audits/round3-r3-5/screenshots';
mkdirSync(out, { recursive: true });
const updatedSite = process.env.FIXTURE_SITE ?? 'http://127.0.0.1:5185';
const baselineSite = process.env.BASELINE_SITE ?? 'http://127.0.0.1:5186';
const fixtureHost = 'r21fixture.invalid';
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
const tables = {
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
  get_child_book_adventure_steps: [
    ['book', 'Read The No-Fear Secret™', 150],
    ['power_verse', 'God Gave Me Power, Love, and a Sound Mind', 75],
    ['devotional', 'No Fear Here: 3-Day Alpha', 105],
    ['identity', 'The Greater One Is In Me', 0],
    ['prayer', 'Choose Faith Prayer', 25],
    ['challenge', 'Alpha Demo: Choose Faith', 100],
    ['activity', 'Book #1 Coloring Sheets', 25]
  ].map(([step_type, title, xp_reward], index) => ({
    step_type, title, xp_reward, source_id: index === 0 ? book.id : 'fixture-step-' + index,
    completed: step_type === 'identity', is_required: true, sort_group: index, sort_order: index,
    subtitle: '', status: step_type === 'identity' ? 'complete' : 'ready'
  })),
  has_book_access: true,
  guardian_pin_status: [{ configured: true }],
  get_child_book_adventure_summary: [{ required_steps: 7, completed_required_steps: 1, progress_percent: 14 }]
};
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH ?? '/usr/bin/chromium', args:['--no-sandbox', '--disable-dev-shm-usage'] });
const results = {};
async function fixtureContext(viewport, site) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript(({ user, fixtureHost }) => {
    let randomSeed = 12;
    Math.random = () => ((randomSeed = (randomSeed * 48271) % 2147483647) / 2147483647);
    localStorage.setItem('sb-' + fixtureHost.split('.')[0] + '-auth-token', JSON.stringify({
      user, access_token: 'fixture-local-only', refresh_token: 'fixture-local-only', expires_at: Math.floor(Date.now() / 1000) + 86400
    }));
  }, { user, fixtureHost });
  await ctx.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin === site) return route.continue();
    if (url.hostname === 'dustincourageous.com' && url.pathname === '/assets/images/dc-shield.jpeg') return route.fulfill({ path: root + '/assets/images/dc-shield.jpeg' });
    if (url.hostname === 'dustincourageous.com' && ['/assets/images/dc-shield.jpeg','/assets/images/book1-front.jpeg'].includes(url.pathname)) return route.fulfill({ path:root+'/club-app/public'+url.pathname });
    if (url.hostname !== fixtureHost) return route.abort();
    const key = url.pathname.split('/').at(-1);
    const headers = { 'access-control-allow-origin':'*', 'access-control-allow-headers':'*', 'access-control-allow-methods':'GET,HEAD,POST,PATCH,OPTIONS', 'access-control-expose-headers':'content-range', 'content-range':'*/0' };
    if (req.method() === 'HEAD' || req.method() === 'OPTIONS') return route.fulfill({ status:200, headers });
    const data = key === 'user' ? user : tables[key] ?? [];
    const json = req.headers().accept?.includes('vnd.pgrst.object') && Array.isArray(data) ? data[0] ?? null : data;
    await route.fulfill({ json, headers });
  });
  return ctx;
}
async function run(label, viewport) {
  const site = label === 'before' ? baselineSite : updatedSite;
  const context = await fixtureContext(viewport, site);
  const page = await context.newPage();
  const selectors = {};
  const geometry = {};
  const gameInteractions = {};
  const errors = [];
  const consoleErrors = [];
  const wait = () => page.waitForLoadState('networkidle');
  page.on('pageerror', error => { errors.push(error.message); console.log('Browser:', error.message); });
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  results[label] = process.env.CAPTURE_WIDTHS ? { selectors, geometry, gameInteractions, errors, consoleErrors } : { selectors, errors, consoleErrors };
  const style = (node, pseudo) => {
    const {backgroundImage, backgroundColor, borderTopColor, color, mixBlendMode, clipPath} = getComputedStyle(node, pseudo);
    return {backgroundImage, backgroundColor, borderTopColor, color, mixBlendMode, clipPath};
  };
  async function save(name, selector, options = {}) {
    const { capture = true, main = false, fullPage = false } = options;
    const captureRevision = label !== 'before' || /^(kid-|game-|membership-settings$|family-events$|activity-)/.test(name);
    const targetActivity = !process.env.BASELINE_ONLY || (label === 'desktop' ? /^(kid-(home|bible|books|activities|trophies)|activity-missions)$/.test(name) : name === 'kid-home');
    const node = page.locator(selector).first();
    await node.waitFor({ timeout: 5000 });
    await wait();
    selectors[name] = await node.evaluate(style);
    if (process.env.CAPTURE_WIDTHS) geometry[name] = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const offending = [...document.querySelectorAll('body *')].flatMap(node => {
        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.right <= width + 1) return [];
        const clip = node.parentElement?.closest('.kid-nav, .kid-subnav, .children-list, .dc-puzzle-workbench');
        return [{ tag: node.localName, cls: String(node.className.baseVal ?? node.className), right: Math.round(rect.right), text: node.textContent?.trim().slice(0, 32), internal: Boolean(clip) }];
      });
      const shell = Object.fromEntries(['.app-shell', '.app-header', '.app-body', '.side-panel', '.portal-main', '.kid-subnav'].map(selector => {
        const element = document.querySelector(selector);
        return [selector, element && {width: Math.round(element.getBoundingClientRect().width), grid: getComputedStyle(element).gridTemplateColumns}];
      }));
      return { width, shell, scrollWidth: document.documentElement.scrollWidth, offending: offending.filter(item => !item.internal).slice(0, 25) };
    });
    if (!process.env.NO_SCREENSHOTS && capture && captureRevision && targetActivity && /^(kid-home|game-scramble|game-puzzle)$/.test(name)) {
      if (main) await page.evaluate(() => document.documentElement.scrollTop = 0);
      await node.evaluate(async element => {
        await document.fonts.ready;
        await Promise.all([...element.querySelectorAll('img')].map(img => img.decode().catch(() => {})));
      });
      const target = main ? page : node;
      const screenshotOptions = {path:out+'/'+label+'-'+name+'.jpg', quality:Number(process.env.SCREENSHOT_QUALITY ?? 80), animations:'disabled'};
      if (main) screenshotOptions.fullPage = fullPage;
      else screenshotOptions.style = '.app-header { position: static !important; }';
      await target.screenshot(screenshotOptions);
    }
  }
  const button = name => page.getByRole('button', {name, exact:true}).first().click();
  await page.goto(site);
  await page.getByRole('heading', {name:'Walker Family'}).waitFor({timeout:5000});
  await save('family-overview', '.parent-hero', {main:true, fullPage:true});
  await save('family-progress-grid', '.parent-progress-overview');
  await save('child-detail-progress', '.parent-progress-card');
  await save('child-detail-rewards', '.family-detail-grid > .family-section-card:first-child');
  await save('child-detail-notifications', '.family-detail-grid > .family-section-card:last-child');
  await save('child-detail-reading', '.child-reading-history');
  await button('Membership & Settings');
  await save('membership-access', '.membership-access-card');
  await save('membership-privacy', '.privacy-controls-card');
  await save('membership-referral-support', '.referral-support-card');
  await save('membership-settings', '.settings-card');
  const paid = page.locator('.settings-card').filter({has:page.getByRole('heading',{name:'Adventure Club paid membership',exact:true})});
  for (const [tier, price] of [['Child','$9.99 / month'], ['Family','$19.99 / month'], ['Ministry or homeschool','$49.00 / month']]) {
    const card = paid.locator('.membership-plan-card').filter({has:page.getByRole('heading',{name:tier,exact:true})});
    assert.equal(await card.locator('strong').innerText(), price);
    console.log(label + ' PASS Family Settings | ' + tier + ' | ' + price);
  }
  assert.match(await paid.innerText(), /Paid enrollment is not open yet\. Offered by Dustin Courageous LLC, DBA Dustin Courageous\./);
  assert.equal(await paid.getByRole('button').count(), 0);
  await paid.screenshot({path:out+'/'+label+'-membership-tiers.jpg', quality:78, animations:'disabled', style:'.app-header { position: static !important; }'});
  await save('membership-order-history', '.order-history-card');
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
  await save('family-store-catalog', '.store-catalog');
  await save('family-store-cart', '.store-cart');
  await button('Lock Kid View');
  await save('kid-home', '.kid-adventure-hero', {main:true, fullPage:true});
  await page.locator('.child-switcher').filter({hasText:'QA Comet'}).click();
  await page.getByRole('heading', {name:'Hey, QA Comet!'}).waitFor({timeout:5000});
  await save('kid-personal-comet', '.kid-adventure-hero', {main:true});
  await page.locator('.child-switcher').filter({hasText:'QA Nova'}).click();
  await page.getByRole('heading', {name:'Hey, QA Nova!'}).waitFor({timeout:5000});
  await save('kid-personal-nova', '.kid-adventure-hero', {main:true});
  await page.locator('.child-switcher').filter({hasText:'Sally'}).click();
  for (const [name, tab, target] of [
    ['kid-bible','Bible Basecamp','main h1'],
    ['kid-books','My Books','main h1'],
    ['kid-trophies','Trophy Room','main h1'],
    ['kid-activities','Activities','main h1'],
  ]) {
    await button(tab);
    await save(name, target, {main:true, fullPage: name !== 'kid-activities'});
    if (name === 'kid-books') {
      assert.equal(await page.locator('.book-adventure-step').count(), 7);
      await save('kid-book-steps', '.book-adventure-steps');
    }
  }
  await save('game-scramble', '.dc-scripture-scramble');
  if (process.env.CAPTURE_WIDTHS) {
    await page.locator('.dc-scramble-bank button').first().click();
    assert.equal(await page.locator('.dc-scramble-answer button').count(), 1);
    await button('Give Me a Hint');
    assert.ok((await page.locator('.dc-scramble-feedback').textContent()).trim());
    await button('Read the Verse');
    assert.equal(await page.locator('.dc-scramble-full-verse').isVisible(), true);
    gameInteractions.scramble = { tile: true, hint: true, reveal: true };
  }
  await button('Start Puzzle');
  await save('game-puzzle', '.dc-picture-puzzle');
  if (process.env.CAPTURE_WIDTHS) {
    const pieces = page.locator('.dc-puzzle-piece');
    const challenge = page.getByLabel('Choose Your Challenge');
    await challenge.selectOption('champion');
    assert.equal(await pieces.count(), 40);
    const workbench = page.locator('.dc-puzzle-workbench');
    const sizing = await workbench.evaluate(element => {
      element.scrollLeft = element.scrollWidth;
      const sizing = { width: element.clientWidth, scrollWidth: element.scrollWidth, reachableOffset: element.scrollLeft };
      element.scrollLeft = 0;
      return sizing;
    });
    const first = await pieces.nth(0).getAttribute('aria-label');
    const second = await pieces.nth(1).getAttribute('aria-label');
    await pieces.nth(0).click();
    await pieces.nth(1).click();
    assert.match(await pieces.nth(0).getAttribute('aria-label'), new RegExp(second.split(', ')[1]));
    assert.match(await pieces.nth(1).getAttribute('aria-label'), new RegExp(first.split(', ')[1]));
    await button('Show Picture');
    assert.equal(await page.locator('.dc-puzzle-reference').isVisible(), true);
    gameInteractions.puzzle = { pieces: 40, swapped: true, reveal: true, workbench: sizing };
    await save('game-puzzle-40', '.dc-picture-puzzle');
  }
  await button('View Missions');
  await save('activity-missions', '.dc-courage-missions');
  await save('activity-missions-shield', '.dc-mission-head img[src*="dc-shield.jpeg"]', {capture:false});
  await button('Go to Coloring');
  await save('activity-coloring', '.dc-coloring-zone');
  await save('activity-coloring-shield', '.dc-coloring-head img[src*="dc-shield.jpeg"]', {capture:false});
  await page.locator('.dc-color-digitally').first().click();
  await save('activity-coloring-studio', '.dc-digital-coloring');
  await context.close();
}
try {
  const viewports = [['after',{width:1440,height:900}], ['mobile',{width:390,height:844}]];
  if (process.env.CAPTURE_WIDTHS) {
    viewports.splice(0, viewports.length, ...process.env.CAPTURE_WIDTHS.split(',').map(value => {
      const width = Number(value);
      return [width === 1440 ? 'desktop' : 'phone-' + width, { width, height: width === 1440 ? 900 : 844 }];
    }));
  } else if (!process.env.NAVY_RECHECK) {
    viewports.unshift(['before',{width:1440,height:900}]);
  }
  for (const [label, viewport] of viewports) {
    await run(label, viewport);
    const measured = Object.values(results[label].geometry);
    const overflow = measured.filter(check => check.scrollWidth > check.width);
    for (const surface of ['game-scramble', 'game-puzzle']) {
      const style = results[label].selectors[surface];
      assert.match(style.backgroundImage, /rgb\(14, 49, 95\).*rgb\(8, 26, 57\)/);
      assert.equal(style.borderTopColor, 'rgb(52, 119, 187)');
      assert.equal(style.color, 'rgb(244, 248, 255)');
    }
    if (!process.env.BASELINE_ONLY) {
      for (const surface of ['activity-missions-shield', 'activity-coloring-shield']) {
        const style = results[label].selectors[surface];
        assert.match(style.clipPath, /^polygon\(/);
        assert.equal(style.mixBlendMode, 'normal');
      }
    }
    console.log(`${label}: ${measured.length} measured, ${overflow.length} document overflow, ${results[label].errors.length} uncaught browser errors, ${results[label].consoleErrors.length} console errors`);
    if (!process.env.BASELINE_ONLY) assert.equal(overflow.length, 0, label + ' document overflow');
    assert.equal(results[label].errors.length, 0, label + ' page errors');
    assert.equal(results[label].consoleErrors.length, 0, label + ' console errors');
  }
} finally {
  writeFileSync(out+'/../computed-styles.json', JSON.stringify(results,null,2)+'\n');
  await browser.close();
}
