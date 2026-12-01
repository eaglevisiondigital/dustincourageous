const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { PNG } = require('pngjs');

const [target, scratch] = process.argv.slice(2);
const service = 'http://127.0.0.1:34121';
const household = { id: 'fixture-household', name: 'Fixture household', status: 'active', timezone: 'UTC' };
const profiles = ['Avery', 'Blake', 'Casey'].map((display_name, index) => ({
  id: `fixture-child-${index + 1}`, household_id: household.id, display_name, birth_year: 2019, avatar_key: null,
}));
const session = {
  access_token: 'local-render-fixture', refresh_token: 'local-render-fixture',
  expires_at: 2000000000, expires_in: 3600, token_type: 'bearer',
  user: { id: 'fixture-guardian', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid',
    app_metadata: {}, user_metadata: { family_relationship: 'parent' } },
};
const widths = [[1440, 960], [390, 844]];
const revisions = { before: 'http://127.0.0.1:44326', after: 'http://127.0.0.1:44327' };
const order = ['faith', 'courage', 'victory'];

async function render(browser, revision, width, height) {
  const origin = revisions[revision];
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  const blocked = [];
  const publicArt = new Set();
  const fixtures = new Set();
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(state => {
    localStorage.setItem('sb-127-auth-token', JSON.stringify(state));
    localStorage.setItem('dc_adventure_club_kid_locked', '1');
  }, session);
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.origin === 'https://dustincourageous.com' && /^\/assets\/images\/[a-z0-9_-]+\.(?:png|jpe?g|webp)$/i.test(url.pathname)) {
      const asset = path.join(scratch, 'before', url.pathname);
      if (fs.existsSync(asset)) {
        publicArt.add(url.pathname);
        return route.fulfill({ path: asset });
      }
    }
    if (url.origin !== service) {
      blocked.push(`${url.origin}${url.pathname}`);
      return route.abort();
    }
    fixtures.add(url.pathname);
    const values = {
      '/rest/v1/household_members': [{ household_id: household.id, role: 'guardian', households: household }],
      '/rest/v1/child_profiles': profiles,
      '/rest/v1/rpc/guardian_pin_status': [{ configured: true }],
      '/auth/v1/user': { user: session.user },
    };
    const headers = { 'access-control-allow-origin': origin, 'content-range': '*/0' };
    if (route.request().method() === 'HEAD') return route.fulfill({ status: 200, headers });
    return route.fulfill({ status: 200, headers, json: values[url.pathname] ?? [] });
  });
  const url = `${origin}/`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  const hero = page.locator('.kid-adventure-hero');
  const shields = hero.locator('.dc-approved-motto');
  const images = revision === 'after' ? shields.locator('img') : shields;
  const measure = locator => locator.evaluate(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  });
  await hero.waitFor();
  assert.equal(await page.locator('[data-template]').getAttribute('data-template'), 'dc-global-v1');
  assert.equal(await page.getByRole('button', { name: 'Adventure Home' }).count(), 1);
  assert.match(await page.getByRole('button', { name: 'Adventure Home' }).getAttribute('class'), /active/);
  const imageData = [];
  for (const profile of profiles) {
    await page.locator('.child-switcher').filter({ hasText: profile.display_name }).click();
    await hero.getByRole('heading', { name: `Hey, ${profile.display_name}!` }).waitFor();
    const data = await images.evaluateAll(nodes => Promise.all(nodes.map(async image => {
      await image.decode();
      return { asset: new URL(image.currentSrc).pathname, alt: image.alt, w: image.naturalWidth, h: image.naturalHeight };
    })));
    if (revision === 'after') {
      assert.deepEqual(data, order.map(shield => ({ asset: `/assets/approved-ui/faith-courage-victory-${shield}.png`,
        alt: `${shield[0].toUpperCase()}${shield.slice(1)}.`, w: 108, h: 122 })));
    } else {
      assert.deepEqual(data, [{ asset: '/assets/approved-ui/faith-courage-victory.webp',
        alt: 'Faith. Courage. Victory.', w: 324, h: 122 }]);
    }
    imageData.push(data);
  }
  await page.locator('.child-switcher').filter({ hasText: profiles[0].display_name }).click();
  await hero.getByRole('heading', { name: `Hey, ${profiles[0].display_name}!` }).waitFor();
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
  });
  const selectors = { hero, greeting: hero.locator('h1'), intro: hero.locator('.kid-adventure-hero-copy > p').last(),
    shields, next: page.locator('.kid-home-focus') };
  const boxes = {};
  for (const [key, locator] of Object.entries(selectors)) boxes[key] = await measure(locator);
  const frame = PNG.sync.read(await page.screenshot({ path: path.join(scratch, `${revision}-${width}-page.png`), animations: 'disabled', fullPage: true }));
  const shieldBox = boxes.shields;
  const left = Math.max(0, Math.floor(shieldBox.x) - 6);
  const top = Math.max(0, Math.floor(shieldBox.y) - 2, Math.ceil(boxes.intro.y + boxes.intro.height));
  const right = Math.min(frame.width, Math.ceil(shieldBox.x + shieldBox.width) + 6);
  const bottom = Math.min(frame.height, Math.floor(boxes.hero.y + boxes.hero.height), Math.ceil(shieldBox.y + shieldBox.height) + 6);
  const crop = new PNG({ width: right - left, height: bottom - top });
  PNG.bitblt(frame, crop, left, top, crop.width, crop.height, 0, 0);
  fs.writeFileSync(path.join(target, `${revision}-${width}.png`), PNG.sync.write(crop));
  if (revision === 'after') {
    const { x, y, width: heroWidth, height: heroHeight } = boxes.hero;
    const heroLeft = Math.floor(x);
    const heroTop = Math.floor(y);
    const heroRight = Math.min(frame.width, Math.ceil(x + heroWidth));
    const heroBottom = Math.min(frame.height, Math.ceil(y + heroHeight));
    const heroCrop = new PNG({ width: heroRight - heroLeft, height: heroBottom - heroTop });
    PNG.bitblt(frame, heroCrop, heroLeft, heroTop, heroCrop.width, heroCrop.height, 0, 0);
    fs.writeFileSync(path.join(target, `${revision}-${width}-hero.png`), PNG.sync.write(heroCrop));
    console.log(`hero context crop=${heroCrop.width}x${heroCrop.height} at ${heroLeft},${heroTop}`);
  }
  assert.deepEqual(errors, []);
  console.log(`${revision} ${width}x${height} HTTP ${response.status()} ${page.url()} template=dc-global-v1 profiles=${imageData.length} pageErrors=${errors.length}`);
  console.log(`rendered assets=${JSON.stringify(imageData[0])}`);
  console.log(`local public art=${JSON.stringify([...publicArt].sort())}`);
  console.log(`local API fixture endpoints=${fixtures.size} external requests blocked=${JSON.stringify([...new Set(blocked)])}`);
  console.log(`shield crop=${right - left}x${bottom - top} at ${left},${top}`);
  await context.close();
  return boxes;
}

(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  try {
    const byWidth = {};
    for (const [width, height] of widths) {
      const before = await render(browser, 'before', width, height);
      const after = await render(browser, 'after', width, height);
      for (const key of Object.keys(before)) {
        for (const dim of Object.keys(before[key])) {
          assert.ok(Math.abs(before[key][dim] - after[key][dim]) <= 1, `${width} ${key} ${dim}`);
        }
      }
      byWidth[width] = { before, after };
      console.log(`PASS ${width}px geometry: hero, greeting, intro, shields and next section within 1 CSS pixel.`);
    }
    fs.writeFileSync(path.join(scratch, 'geometry.json'), JSON.stringify(byWidth, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
