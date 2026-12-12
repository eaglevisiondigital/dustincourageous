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

test('book orders have direct purchase links and one static Netlify dialog per page', () => {
  for (const [directory, expected] of [[root, 18], [path.join(root, 'dustin-courageous-netlify'), 14]]) {
    let total = 0;
    for (const file of fs.readdirSync(directory).filter(file => file.endsWith('.html'))) {
      const original = fs.readFileSync(path.join(directory, file), 'utf8');
      const html = buildPage(original, destination);
      assert.equal(buildPage(html, destination), html);
      assert.doesNotMatch(original, /pre[- ]order/i, file);
      assert.doesNotMatch(html, /pre[- ]order|>Books on sale today<\/a>|Get Book (?:#1 )?Updates|store-preview/i, file);
      assert.equal(html.split('id="order-notify"').length, 2);
      assert.match(html, /<form name="order-notify" data-netlify="true"/);
      const links = html.split('data-order href="https://shop.example.org/book?format=print&amp;lang=en#one"').length - 1;
      assert.ok(links > 0, file);
      if (file === 'books.html') {
        const bookTwo = html.match(/<article id="book2"[\s\S]*?<\/article>/)[0];
        assert.ok(bookTwo.includes('<small>Paperback</small><strong>$16.99</strong>'));
        assert.ok(bookTwo.includes('<small>Hardcover</small><strong>$24.99</strong>'));
        assert.ok(bookTwo.includes(`data-order href="${destination}">Buy the Book</a>`));
      }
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

test("King's Kids keeps its goals, artwork, gift prices and direct links through the order build", () => {
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const banner = html => html.match(/<section [^>]*id="kings-kids"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const section = banner(home);
  assert.ok(section);
  assert.equal(banner(buildPage(home, destination)), section);
  const intro = section.split('<ul class="kings-kids-choices"')[0];
  assert.ok(intro.includes('Our goal is to sow 10,000 Dustin Courageous books into the hands of foster children across the United States, so every child can find their identity in Him.'));
  assert.match(intro, /stretch goal.*every foster child under 10 in America.*about 180,000/);
  assert.match(intro, /share this with your friends.*each do our part.*massive impact together/);
  assert.ok(section.includes('The Fowler family has spent years helping foster kids and families in need'));
  assert.ok(intro.includes("Your gift covers it all: the book, printing, handling, and shipping wherever it's needed to put it in a child's hands. Nothing extra is charged."));
  assert.ok(intro.includes("Every child in foster care who receives a book through the King's Kids Foster Care Project also gets a code for free lifetime access to the Dustin Courageous Adventure Club."));
  assert.ok(intro.includes('Books are hand-delivered to local foster children.'));
  const image = 'assets/images/marketing-kingskids-book1.png';
  assert.ok(section.includes(`src="${image}"`) && fs.existsSync(path.join(root, image)));
  const gifts = Array.from(section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g), match => match[1]);
  assert.doesNotMatch(gifts[0], /Just Encourage|\$/);
  assert.ok(gifts[1].includes('Kids <strong>$19.99</strong> / Adult <strong>$25</strong>'));
  assert.deepEqual(gifts[2].match(/\$\d+(?:\.\d\d)?/g), ['$25']);
  const links = gifts.map(gift => gift.match(/<a href="(https:\/\/dustin-courageous\.square\.site\/[^"]*)">/)?.[1]);
  assert.ok(links.every(Boolean));
  assert.equal(new Set(links).size, 3);
});

test('Book One prices agree in the original HTML, built pages and order catalog', async () => {
  const { applyPricing } = require('./social-preview.cjs');
  const { catalog } = await import('./store-functions/store-preview/store.mjs');
  const expected = [['BOOK1-PB', 'Paperback', 1699], ['BOOK1-HC', 'Hardcover', 2499]];
  const expectedRow = expected.map(([sku, format, cents]) => {
    const item = catalog.find(product => product.sku === sku);
    assert.equal(item.option, format);
    assert.equal(item.cents, cents);
    return '<div><small>' + format + '</small><strong data-book-price="' + sku + '">$' +
      (cents / 100).toFixed(2) + '</strong></div>';
  }).join('');
  for (const dir of [root, path.join(root, 'dustin-courageous-netlify')]) {
    for (const page of ['index.html', 'books.html']) {
      const source = fs.readFileSync(path.join(dir, page), 'utf8');
      const built = buildPage(applyPricing(source), destination);
      for (const html of [source, built]) {
        assert.ok(html.includes(expectedRow), page);
        assert.equal(html.match(/data-book-price=/g).length, 2);
        // The kids' tee price also appears on the homepage.
        const retail = html.replace(/<ul class="kings-kids-choices"[^>]*>[\s\S]*?<\/ul>/, '');
        assert.doesNotMatch(retail, /\$(?:12|14|19)\.99/);
      }
    }
  }
});

test('only tagged Book One amounts are corrected during a rebuild', () => {
  const { applyPricing } = require('./social-preview.cjs');
  const other = 'Kids tee $19.99, priority shipping $14.99';
  const product = '<strong data-book-price="BOOK1-PB">$14.99</strong><strong data-book-price="BOOK1-HC">$19.99</strong>';
  assert.equal(applyPricing(product + other),
    '<strong data-book-price="BOOK1-PB">$16.99</strong><strong data-book-price="BOOK1-HC">$24.99</strong>' + other);
  assert.throws(() => applyPricing('<strong data-book-price="UNKNOWN">$0.00</strong>'), /Unknown book price/);
});
