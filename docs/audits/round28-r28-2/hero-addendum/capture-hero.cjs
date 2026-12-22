const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { PNG } = require('pngjs');

const [target, baselineAssets, selection = 'both'] = process.argv.slice(2);
const longName = Array(7).fill('Alexandria').join('-').padEnd(80, 'a');
assert.equal(longName.length, 80);
const service = 'http://127.0.0.1:45121';
const household = { id: 'fixture-household', name: 'Fixture household', status: 'active', timezone: 'UTC' };
const profiles = ['Avery', longName, 'Casey'].map((display_name, index) => ({
  id: `fixture-child-${index + 1}`, household_id: household.id, display_name, birth_year: 2019, avatar_key: null,
}));
const session = {
  access_token: 'local-render-fixture', refresh_token: 'local-render-fixture',
  expires_at: 2000000000, expires_in: 3600, token_type: 'bearer',
  user: { id: 'fixture-guardian', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid',
    app_metadata: {}, user_metadata: { family_relationship: 'parent' } },
};
const widths = [[1440, 960], [390, 844]];
const revisions = { before: 'http://127.0.0.1:45326', after: 'http://127.0.0.1:45327' };
const order = ['faith', 'courage', 'victory'];
const labels = ['Faith.', 'Courage.', 'Victory.'];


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
      const asset = path.join(baselineAssets, url.pathname);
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
  await hero.waitFor();
  assert.equal(await page.locator('[data-template]').getAttribute('data-template'), 'dc-global-v1');
  assert.equal(await page.getByRole('button', { name: 'Adventure Home' }).count(), 1);
  assert.match(await page.getByRole('button', { name: 'Adventure Home' }).getAttribute('class'), /active/);
  for (const profile of profiles) {
    await page.locator('.child-switcher').filter({ hasText: profile.display_name }).click();
    const greeting = hero.getByRole('heading', { name: `Hey, ${profile.display_name}!`, exact: true });
    await greeting.waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      window.scrollTo(0, 0);
    });
    const heroMetrics = await hero.evaluate(async section => {
      const bound = section.getBoundingClientRect();
      const clip = {
        left: bound.left + section.clientLeft,
        top: bound.top + section.clientTop,
        right: bound.left + section.clientLeft + section.clientWidth,
        bottom: bound.top + section.clientTop + section.clientHeight,
      };
      const [greeting, intro, strip, art] = [
        section.querySelector('h1'), section.querySelector('.kid-adventure-hero-copy > p:not(.eyebrow)'),
        section.querySelector('.dc-approved-motto'), section.querySelector('img.dc-approved-hero-art'),
      ];
      const artBox = art.getBoundingClientRect();
      await art.decode();
      const shieldImages = strip.matches('img') ? [strip] : [...strip.querySelectorAll('img')];
      await Promise.all(shieldImages.map(image => image.decode()));
      const overflow = rects => {
        const amount = (start, end, startSide, endSide) => Math.max(0, ...rects.flatMap(rect => [start - rect[startSide], rect[endSide] - end]));
        return { x: amount(clip.left, clip.right, 'left', 'right'), y: amount(clip.top, clip.bottom, 'top', 'bottom') };
      };
      const textRects = element => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return [...range.getClientRects()];
      };
      const fit = getComputedStyle(art).objectFit;
      const fitScale = fit === 'cover'
        ? Math.max(artBox.width / art.naturalWidth, artBox.height / art.naturalHeight)
        : Math.min(artBox.width / art.naturalWidth, artBox.height / art.naturalHeight);
      return {
        pageOverflowX: Math.max(document.documentElement.scrollWidth - document.documentElement.clientWidth, document.body.scrollWidth - document.documentElement.clientWidth),
        heroOverflowX: section.scrollWidth - section.clientWidth,
        greetingClipped: overflow(textRects(greeting)), introClipped: overflow(textRects(intro)),
        shieldClipped: overflow(shieldImages.map(image => image.getBoundingClientRect())),
        heroSize: [Math.round(bound.width), Math.round(bound.height)],
        heroArt: { fit, element: [Math.round(artBox.width), Math.round(artBox.height)], source: [art.naturalWidth, art.naturalHeight],
          croppedSourcePixels: [Math.max(0, Math.round(art.naturalWidth - artBox.width / fitScale)), Math.max(0, Math.round(art.naturalHeight - artBox.height / fitScale))] },
        shieldImages: shieldImages.map(image => ({ label: image.alt, src: new URL(image.currentSrc).pathname.split('/').at(-1),
          rendered: [Math.round(image.getBoundingClientRect().width), Math.round(image.getBoundingClientRect().height)] })),
      };
    });
    const profileCase = profile.display_name === longName ? 'long-name' : profile.display_name.toLowerCase();
    if (profileCase !== 'casey') {
      // Capture just the public artwork, the hero copy and the synthetic greeting.
      const crop = await hero.evaluate(section => {
        const box = section.getBoundingClientRect();
        return { left: Math.floor(box.left + window.scrollX), top: Math.floor(box.top + window.scrollY),
          right: Math.ceil(box.right + window.scrollX), bottom: Math.ceil(box.bottom + window.scrollY) };
      });
      const frame = PNG.sync.read(await page.screenshot({ fullPage: true, animations: 'disabled' }));
      const pixels = new PNG({ width: crop.right - crop.left, height: crop.bottom - crop.top });
      PNG.bitblt(frame, pixels, crop.left, crop.top, pixels.width, pixels.height, 0, 0);
      fs.writeFileSync(path.join(target, `${revision}-${width}-${profileCase}.png`), PNG.sync.write(pixels));
    }
    console.log(`${revision} ${width}x${height} HTTP ${response.status()} ${page.url()} profile=${profileCase} nameLength=${profile.display_name.length} ${JSON.stringify(heroMetrics)}`);
    if (revision === 'after') {
      assert.equal(heroMetrics.pageOverflowX, 0, 'page horizontal overflow');
      assert.equal(heroMetrics.heroOverflowX, 0, 'hero horizontal overflow');
      // CSS subpixel rounding in the clip measurement is less than one pixel.
      for (const key of ['greetingClipped', 'introClipped', 'shieldClipped']) {
        assert.ok(heroMetrics[key].x < 1 && heroMetrics[key].y < 1, `${width}px ${profileCase} ${key}: ${JSON.stringify(heroMetrics[key])}`);
      }
      assert.deepEqual(heroMetrics.heroArt.croppedSourcePixels, [0, 0], 'complete original illustration');
      assert.deepEqual(heroMetrics.shieldImages.map(image => image.label), labels, 'complete shield labels');
      assert.deepEqual(heroMetrics.shieldImages.map(image => image.src), order.map(shield => `faith-courage-victory-${shield}.png`));
      assert.ok(heroMetrics.shieldImages.every(image => image.rendered.every(dimension => dimension > 0)));
    } else {
      assert.deepEqual(heroMetrics.shieldImages.map(image => image.src), ['faith-courage-victory.webp']);
    }
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(blocked, []);
  console.log(`${revision} ${width}x${height} template=dc-global-v1 profiles=${profiles.length} pageErrors=${errors.length}; external requests blocked=${blocked.length}; local fixture paths=${fixtures.size}; local public art=${publicArt.size}`);
  await context.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  try {
    const selected = selection === 'both' ? ['before', 'after'] : [selection];
    for (const revision of selected) {
      for (const [width, height] of widths) await render(browser, revision, width, height);
    }
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
