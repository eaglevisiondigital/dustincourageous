const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { buildSync } = require('esbuild');
const returnsPolicy = require('./store-functions/store-preview/returns-policy.cjs');
const { readShippingConfig } = require('./store-functions/store-preview/shipping.mjs');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'store-preview-dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output);

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isFile() && (/\.(?:html|pdf|jpeg|jpg|png|ico|webmanifest)$/.test(entry.name) ||
      ['_headers', '_redirects'].includes(entry.name))) {
    fs.copyFileSync(path.join(root, entry.name), path.join(output, entry.name));
  }
}

for (const directory of ['assets', 'book-1-coloring-sheets', 'resources']) {
  fs.cpSync(path.join(root, directory), path.join(output, directory), { recursive: true });
}

fs.cpSync(path.join(__dirname, 'store-preview'), path.join(output, 'store-preview'), { recursive: true });
buildSync({
  stdin: { contents: "export { mountNmiPayments } from '@nmipayments/nmi-pay';", resolveDir: root },
  bundle: true,
  format: 'esm',
  outfile: path.join(output, 'store-preview', 'nmi-payment-component.mjs'),
});
const policyPage = path.join(output, 'store-preview', 'policy.html');
const policyText = returnsPolicy.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const policyTemplate = fs.readFileSync(policyPage, 'utf8');
fs.writeFileSync(policyPage, policyTemplate.replace('<!-- Returns policy is inserted by the preview build. -->', () => policyText));
fs.copyFileSync(path.join(__dirname, 'store-functions', 'store-preview', 'shipping.mjs'),
  path.join(output, 'store-preview', 'shipping.mjs'));

fs.copyFileSync(path.join(__dirname, 'store-functions/store-preview/church.mjs'),
  path.join(output, 'store-preview', 'church.mjs'));
const commit = process.env.COMMIT_REF ?? execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
fs.writeFileSync(path.join(output, 'store-preview', 'revision.json'), JSON.stringify({ commit }));

// Keep the synthetic catalog available by direct URL for checkout tests.
// With public ordering configured, preview the same pages and shipping copy as production.
if (process.env.BOOK_ONE_STORE_URL) return;

const booksPage = path.join(output, 'books.html');
const bookShipping = readShippingConfig(() => undefined);
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const standard = dollars.format(bookShipping.bookStandardPerBookCents / 100);
const priority = dollars.format(bookShipping.bookPriorityPerBookCents / 100);
const bookShippingNote = `<p class="book-shipping-note">Standard Book One shipping is ${standard} per book. Priority shipping for one book is ${priority}.</p>`;
const booksTemplate = fs.readFileSync(booksPage, 'utf8');
fs.writeFileSync(booksPage, booksTemplate
  .replace('</head>', '<link rel="stylesheet" href="/store-preview/books.css"></head>')
  .replace('<div class="book-action-row book-cta-hierarchy">', `${bookShippingNote}<div class="book-action-row book-cta-hierarchy">`));

const destinations = {
  'books.html': ['book-one', 'Preview Book One checkout'],
  'gear.html': ['t-shirts', 'Preview T-shirt checkout'],
  'adventure-club.html': ['adventure-club', 'Preview Club checkout'],
};

for (const [file, [fragment, label]] of Object.entries(destinations)) {
  const target = path.join(output, file);
  const link = `<section class="container section-tight"><a class="button secondary" href="/store-preview/#${fragment}">${label}</a></section>`;
  const html = fs.readFileSync(target, 'utf8');
  fs.writeFileSync(target, html.replace('</main>', `${link}</main>`));
}
