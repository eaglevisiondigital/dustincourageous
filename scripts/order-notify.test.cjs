const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { buildPage, storeUrl } = require('./build-order-notify.cjs');

const root = path.resolve(__dirname, '..');
const destination = storeUrl('https://shop.example.org/book?format=print&lang=en#one');

test('public builds without an approved URL keep the original update links', () => {
  assert.equal(storeUrl(''), null);
  for (const bad of ['javascript:alert(1)', 'http://shop.example.org', 'https://user:pass@shop.example.org',
    'https://dustincourageous.com/store-preview/', 'https://deploy-preview-4--dustincourageous.netlify.app/']) {
    assert.throws(() => storeUrl(bad));
  }
  for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
    const original = fs.readFileSync(path.join(root, file), 'utf8');
    assert.equal(buildPage(original, null), original);
  }
});

test('every Book One placement has a direct purchase link and one static Netlify dialog per page', () => {
  for (const [directory, expected] of [[root, 18], [path.join(root, 'dustin-courageous-netlify'), 14]]) {
    let total = 0;
    for (const file of fs.readdirSync(directory).filter(file => file.endsWith('.html'))) {
      const original = fs.readFileSync(path.join(directory, file), 'utf8');
      const html = buildPage(original, destination);
      assert.equal(buildPage(html, destination), html);
      assert.doesNotMatch(html, /Get Pre-Order Updates|Get Book #1 Updates|Pre-order purchase link coming soon|store-preview/);
      assert.equal(html.split('id="order-notify"').length, 2);
      assert.match(html, /<form name="order-notify" data-netlify="true"/);
      const links = html.split('data-order href="https://shop.example.org/book?format=print&amp;lang=en#one"').length - 1;
      assert.ok(links > 0, file);
      total += links;
      for (const [form] of original.matchAll(/<form\b[\s\S]*?<\/form>/g)) assert.ok(html.includes(form));
    }
    assert.equal(total, expected);
  }
});

test('existing Buy and Order links keep their own destinations, unrelated links stay untouched', () => {
  const html = buildPage('<head></head><body><a href="/store/paperback">Buy now</a><a href="/store/hardcover">Order hardcover</a><a href="/club">Join the Club</a></body>', null);
  assert.ok(html.includes('<a href="/store/paperback" data-order>Buy now</a>'));
  assert.ok(html.includes('<a href="/store/hardcover" data-order>Order hardcover</a>'));
  assert.ok(html.includes('<a href="/club">Join the Club</a>'));
});

test('Netlify sends both builds to the exact Square homepage without store or customer parameters', () => {
  const config = fs.readFileSync(path.join(root, 'netlify.toml'), 'utf8');
  const url = config.match(/BOOK_ONE_STORE_URL = "([^"]+)"/)?.[1];
  assert.equal(url, 'https://dustin-courageous.square.site/');
  const html = buildPage(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), storeUrl(url));
  const hrefs = Array.from(html.matchAll(/data-order href="([^"]+)"/g), m => m[1]);
  assert.deepEqual(hrefs, [url, url, url, url]);
});
