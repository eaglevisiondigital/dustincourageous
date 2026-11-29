import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE) : 'playwright-core');
const root = process.cwd();
const out = process.env.EVIDENCE_DIR ?? '/tmp/dc-r2-5-evidence';
mkdirSync(out, { recursive: true });
const site = process.env.FIXTURE_SITE ?? 'http://127.0.0.1:5185';
const fixtureHost = 'r21fixture.invalid';
const userId = '10000000-0000-4000-8000-000000000001';
const homeId = '10000000-0000-4000-8000-000000000002';
const children = ['Scout', 'Ranger', 'Explorer'].map((display_name, index) => ({
  id: '20000000-0000-4000-8000-00000000000' + (index + 1), household_id: homeId, display_name, birth_year: 2019 - index, status: 'active'
}));
const household = { id: homeId, name: 'Fixture Family', timezone: 'America/Chicago', status: 'active' };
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
  has_book_access: true,
  guardian_pin_status: [{ configured: true }],
  get_child_book_adventure_summary: [{ required_steps: 7, completed_required_steps: 1, progress_percent: 14 }]
};
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH ?? '/usr/bin/chromium', args:['--no-sandbox', '--disable-dev-shm-usage'] });
const baseCss = execFileSync('git',['show','217774d724b94a37619fe9bacd939f0770779637:club-app/src/global-template.css'],{cwd:root,encoding:'utf8'});
const kidTabs = ['Adventure Home', 'Bible Basecamp', 'My Books', 'Activities', 'Trophy Room'];
const results = {};
async function fixtureContext(viewport) {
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
  const context = await fixtureContext(viewport);
  if (label === 'before') {
    await context.route('**/src/global-template.css', async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace(/(const __vite__css = )"[^\r\n]*"/, (_, prefix) => prefix + JSON.stringify(baseCss));
      await route.fulfill({ response, body });
    });
  }
  const page = await context.newPage();
  const selectors = {};
  const errors = [];
  const wait = () => page.waitForLoadState('networkidle');
  page.on('pageerror', error => { errors.push(error.message); console.log('Browser:', error.message); });
  page.on('console', message => { if (message.type() === 'error') console.log('Page:', message.text()); });
  results[label] = { selectors, errors };
  const style = (node, pseudo) => {
    const {backgroundImage, backgroundColor, borderTopColor, color} = getComputedStyle(node, pseudo);
    return {backgroundImage, backgroundColor, borderTopColor, color};
  };
  async function save(name, selector, options = {}) {
    const { capture = true, main = false, fullPage = false } = options;
    const node = page.locator(selector).first();
    await node.waitFor({ timeout: 5000 });
    await wait();
    selectors[name] = await node.evaluate(style);
    if (capture) {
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
  await page.goto(site);
  await page.getByRole('heading', {name:'Fixture Family'}).waitFor({timeout:5000});
  await save('family-overview', '.parent-hero', {main:true, fullPage:true});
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
  await save('membership-order-history', '.order-history-card', {capture:false});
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
  await save('family-store-cart', '.store-cart', {capture:false});
  await button('Lock Kid View');
  await save('kid-home', '.kid-adventure-hero', {main:true});
  await page.locator('.child-switcher').filter({hasText:'Ranger'}).click();
  await page.getByRole('heading', {name:'Hey, Ranger!'}).waitFor({timeout:5000});
  await save('kid-personal-ranger', '.kid-adventure-hero', {main:true});
  await page.locator('.child-switcher').filter({hasText:'Explorer'}).click();
  await page.getByRole('heading', {name:'Hey, Explorer!'}).waitFor({timeout:5000});
  await save('kid-personal-explorer', '.kid-adventure-hero', {main:true});
  await page.locator('.child-switcher').filter({hasText:'Scout'}).click();
  for (const [name, tab, target] of [
    ['kid-bible','Bible Basecamp','main h1'],
    ['kid-books','My Books','main h1'],
    ['kid-trophies','Trophy Room','main h1'],
    ['kid-activities','Activities','main h1'],
  ]) {
    await button(tab);
    await save(name, target, {main:true});
  }
  await save('game-scramble', '.dc-scripture-scramble');
  await button('Start Puzzle');
  await save('game-puzzle', '.dc-picture-puzzle');
  await button('View Missions');
  await save('activity-missions', '.dc-courage-missions');
  await button('Go to Coloring');
  await save('activity-coloring', '.dc-coloring-zone');
  await page.locator('.dc-color-digitally').first().click();
  await save('activity-coloring-studio', '.dc-digital-coloring');
  await context.close();
}
try {
  for (const [label, viewport] of [['before',{width:1440,height:900}],['after',{width:1440,height:900}], ['mobile',{width:390,height:844}]]) {
    await run(label, viewport);
  }
} finally {
  writeFileSync(out+'/computed-styles.json', JSON.stringify(results,null,2)+'\n');
  await browser.close();
}
