import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE) : 'playwright-core');
const root = process.cwd();
const out = process.env.EVIDENCE_DIR ?? 'artifacts/r16-3-club';
mkdirSync(out, { recursive: true });
const fixtureHost = 'r21fixture.invalid';
const sampleSession = globalThis.crypto.randomUUID();
const userId = '10000000-0000-4000-8000-000000000001';
const homeId = '10000000-0000-4000-8000-000000000002';
const children = ['Fern', 'Cedar', 'Birch'].map((display_name, index) => ({
  id: '20000000-0000-4000-8000-00000000000' + (index + 1), household_id: homeId, display_name, birth_year: 2019 - index, status: 'active'
}));
const household = { id: homeId, name: 'Fixture Household', timezone: 'America/Chicago', status: 'active' };
const book = { id: '30000000-0000-4000-8000-000000000001', book_number: 1, cover_asset_key: 'book1-front.jpeg', slug:'the-no-fear-secret', description:'Synthetic Book One companion fixture.', completion_xp:150, title: 'The No-Fear Secret™', status: 'coming_soon' };
const created_at = '2026-11-28T20:00:00Z';
const user = { id: userId, aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', user_metadata: { family_relationship: 'parent' }, app_metadata: {}, created_at };
const plan = { id: 'fixture-plan', plan_key: 'free', name: 'Adventure Club Free', description: 'Synthetic plan for local visual verification.', monthly_price_cents: 0 };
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
const beforeSite = new URL(process.env.BEFORE_SITE).origin;
const afterSite = new URL(process.env.AFTER_SITE).origin;

async function inspect(site, viewport, changed) {
  const context = await fixtureContext(viewport, site);
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(site + '/');
    assert.equal(response.status(), 200);

    const button = (name) => page.getByRole('button', { name, exact: true }).first();
    await page.getByLabel('Email', { exact: true }).fill('fixture@example.invalid');
    await page.getByLabel('Password', { exact: true }).fill(globalThis.crypto.randomUUID());
    await button('Sign In').click();
    await page.getByRole('heading', { name: 'Fixture Household' }).waitFor();
    await button('Lock Kid View').click();
    await button('Unlock Family Hub').waitFor({ state: 'attached' });
    assert.equal(await page.evaluate(() => localStorage.getItem('dc_adventure_club_kid_locked')), '1');
    const hero = page.locator('.kid-adventure-hero');
    const shield = hero.locator('.dc-approved-motto');
    const heading = hero.getByRole('heading', { level: 1 });
    const expectedAlts = changed ? ['Faith.', 'Courage.', 'Victory.'] : ['Faith. Courage. Victory.'];
    const settle = async () => {
      await page.waitForLoadState('networkidle');
      await hero.evaluate(async element => {
        await document.fonts.ready;
        await Promise.all([...element.querySelectorAll('img')].map(img => img.decode()));
      });
    };

    await settle();
    const name = await heading.textContent();
    const geometry = await page.evaluate(() => {
      const rect = (el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return { x, y, width, height };
      };
      const hero = document.querySelector('.kid-adventure-hero');
      const motto = hero.querySelector('.dc-approved-motto');
      const copy = hero.querySelector('.kid-adventure-hero-copy');
      return {
        hero: rect(hero),
        copy: rect(copy),
        greeting: rect(copy.querySelector('h1')),
        description: rect(copy.querySelector('h1 + p')),
        motto: rect(motto),
        nextSection: rect(hero.nextElementSibling),
        images: [...hero.querySelectorAll('.kid-hero-motto img')].map(img => ({
          ...rect(img), alt: img.alt, src: img.getAttribute('src'), naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight
        })),
        documentWidth: document.documentElement.scrollWidth
      };
    });
    assert.deepEqual(geometry.images.map(image => image.alt), expectedAlts);
    assert.deepEqual(geometry.images.map(image => [image.naturalWidth, image.naturalHeight]), changed ? [[108, 122], [108, 122], [108, 122]] : [[324, 122]]);
    assert.equal(geometry.documentWidth, viewport.width);

    const suffix = changed ? 'after' : 'before';
    await hero.screenshot({ path: `${out}/${suffix}-hero-${viewport.width}.png`, animations: 'disabled' });
    const clip = await shield.evaluate(element => {
      const frame = element.closest('.kid-adventure-hero').getBoundingClientRect();
      const rect = element.getBoundingClientRect();
      const left = Math.max(frame.x + 2, rect.x - 12);
      const top = Math.max(frame.y + 2, rect.y - 12);
      const right = Math.min(frame.right - 2, rect.right + 12);
      const bottom = Math.min(frame.bottom - 2, rect.bottom + 12);
      return {
        x: Math.floor(left + window.scrollX),
        y: Math.floor(top + window.scrollY),
        width: Math.ceil(right - left),
        height: Math.ceil(bottom - top)
      };
    });
    await page.screenshot({ path: `${out}/${suffix}-${viewport.width}.png`, clip, fullPage: true, animations: 'disabled' });
    const checked = [name];
    for (const child of children) {
      if (name.includes(child.display_name)) continue;
      await page.locator('.children-list').getByRole('button', { name: child.display_name, exact: false }).click();
      assert.match(await heading.textContent(), new RegExp(child.display_name, 'u'));
      await settle();
      assert.deepEqual(await hero.locator('.kid-hero-motto img').evaluateAll(images => images.map(image => image.alt)), expectedAlts);
      checked.push(child.display_name);
    }
    assert.deepEqual(errors, []);
    const surface = await page.locator('[data-template]').getAttribute('data-template');
    console.log(`${suffix} ${viewport.width}px HTTP ${response.status()} ${page.url()} template=${surface} profileCount=${checked.length} pageErrors=${errors.length}`);
    console.log(JSON.stringify(geometry));
    return geometry;
  } finally {
    await context.close();
  }
}

try {
  for (const viewport of [{ width: 1440, height: 960 }, { width: 390, height: 844 }]) {
    const before = await inspect(beforeSite, viewport, false);
    const after = await inspect(afterSite, viewport, true);
    for (const surface of ['hero', 'copy', 'greeting', 'description', 'motto', 'nextSection']) {
      for (const dimension of ['x', 'y', 'width', 'height']) {
        const difference = Math.abs(before[surface][dimension] - after[surface][dimension]);
        assert.ok(difference <= 1, `${surface} ${dimension} changed by ${difference} CSS pixels`);
      }
    }
    writeFileSync(`${out}/geometry-${viewport.width}.json`, JSON.stringify({before, after}));
    console.log(`PASS ${viewport.width}px: three profiles per render use the shared Adventure Home; label order, native dimensions, and layout within 1 CSS pixel.`);
  }
} finally {
  await browser.close();
}
