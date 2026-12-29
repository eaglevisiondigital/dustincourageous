import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import tiers from '../shared/club-membership-tiers.json' with { type: 'json' };

// Public pages only. No accounts, posted forms or payment requests.
const production = process.env.GITHUB_EVENT_NAME === 'push' || process.argv.includes('--published');
const pr = process.env.CLUB_PR;
if (!production) assert.match(pr, /^\d+$/);
const origin = production ? 'https://dustincourageous.com' : 'https://deploy-preview-' + pr + '--dustincourageous.netlify.app';
const sha = process.env.CLUB_RELEASE_COMMIT;
assert.match(sha, /^[a-f0-9]{40}$/);
let verified = false;
for (let attempt = 0; attempt < 36; attempt++) {
  try {
    const reply = await fetch(origin + '/club/revision.json?ref=' + sha,
      { signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (reply.ok && (await reply.json()).commit === sha) {
      verified = true;
      break;
    }
  } catch { /* A previous deployment may still be active. */ }
  await new Promise(resolve => setTimeout(resolve,10000));
}
assert.ok(verified, 'The expected revision was not served by ' + origin);
console.log('Verified public revision', origin, sha);
const browser = await chromium.launch();
try {
  for (const width of [390,1366]) {
    const page = await browser.newPage({ viewport: { width, height: 860 } });
    for (const path of ['/','/adventure-club','/books','/join','/club/']) {
      const response = await page.goto(origin+path,{waitUntil:'domcontentloaded'});
      assert.equal(response?.status(),200);
      assert.equal(new URL(page.url()).origin,origin);
      if (path === '/') await page.locator('a[href*="adventure-club"]').first().waitFor({state:'attached'});
      if (path === '/adventure-club' || path === '/join') {
        const group = page.locator(path === '/join' ? '.membership-plan-grid' : '.club-prices');
        await group.first().waitFor();
        assert.equal(await group.count(),1);
        const rows = group.first().locator(':scope > *');
        assert.equal(await rows.count(),4);
        for (const [i,tier] of tiers.entries()) {
          const row = await rows.nth(i).textContent();
          assert.ok(row.includes(tier.option) && row.includes('$'+(tier.cents/100).toFixed(2)));
          assert.match(row,/Family Hub/);
        }
        assert.doesNotMatch(await page.locator('body').innerText(), /\$9\.99\b|\$49(?!\.99)|\$29(?!\.99)/);
        console.log('Four monthly prices and Family Hub terms verified',width,path,
          tiers.map(tier => '$' + (tier.cents / 100).toFixed(2)).join(' '));
        const closed = /Paid enrollment hasn[’']t opened yet/.test(await page.locator('body').innerText());
        console.log('Paid enrollment closed notice',width,path,closed);
        if (path === '/join') {
          const choices = await group.getByRole('button', { name: /^Choose / }).count();
          console.log('Plan selectors',width,path,choices);
          if (!production && process.env.GITHUB_HEAD_REF === 'codex/dec31-club-completion') assert.equal(choices,4);
        }
      }
      if (path === '/books') assert.match(await page.locator('#e-reader').textContent(),/3 devices per account/);
      if (path === '/join') {
        await page.getByRole('button',{name:/^create family account$/i}).waitFor();
        const band = tiers.find(t => t.churchBand === 'repeat');
        const church = tiers.find(t => t.sku === 'CLUB-MINISTRY');
        await page.getByLabel(/How many kids will the church pay for/).fill(String(band.kids + 1));
        const quoted = '$' + ((church.cents + 2 * band.cents) / 100).toFixed(2);
        assert.ok((await page.locator('output').first().innerText()).includes(quoted));
      }
      if (path === '/club/') await page.getByRole('button',{name:/^sign in$/i}).waitFor();
      if (path === '/join' || path === '/adventure-club') {
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Horizontal overflow on '+path);
      }
      console.log(response.status(),width,path);
    }
    await page.close();
  }
} finally { await browser.close(); }
