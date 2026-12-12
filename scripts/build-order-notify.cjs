'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const previewStore = '/store-preview/#book-one';

function storeUrl(value) {
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password ||
      /store-preview|deploy-preview-|--dustincourageous\.netlify\.app/i.test(url.href)) {
    throw new Error('BOOK_ONE_STORE_URL must be the public HTTPS Book One link.');
  }
  return url.href.replaceAll('&', '&amp;');
}

// Generate real links before publishing. No script or form service is needed to shop.
function buildPage(html, destination) {
  if (html.includes('id="order-notify"')) return html;
  if (destination) {
    html = html.replace(/<a class="button(?: ([^"]+))?"[^>]*>(Get Pre-Order Updates|Get Book #1 Updates)<\/a>/g,
      (_, classes, text) => {
        const label = classes === 'small' ? 'Order Now' :
          text === 'Get Book #1 Updates' ? 'Order Book #1' : 'Buy the Book';
        return `<a class="button${classes ? ' ' + classes : ''}" data-order href="${destination}">${label}</a>`;
      })
      .replace('<div class="notice"><strong>Pre-order purchase link coming soon.</strong><br>Join the launch list below so you know the moment ordering opens.</div><br>', '');
  }

  // Preserve the individual href of any existing purchase link.
  html = html.replace(/<a\b([^>]*\bhref="[^"]+"[^>]*)>\s*((?:Buy|Order)\b[^<]*)<\/a>/gi,
    (tag, attrs, label) => /\bdata-order\b/.test(attrs) ? tag : `<a${attrs} data-order>${label}</a>`);
  if (!html.includes('data-order')) return html;
  const markup = fs.readFileSync(path.join(__dirname, 'order-notify.partial'), 'utf8');
  return html.replace('</head>', '<link rel="stylesheet" href="/assets/css/order-notify.css"></head>')
    .replace('</body>', () => markup + '\n<script src="/assets/js/order-notify.js"></script>\n</body>');
}

function build(preview) {
  const output = preview ? path.join(root, 'store-preview-dist') : root;
  const destination = preview ? previewStore : storeUrl(process.env.BOOK_ONE_STORE_URL);
  const directories = preview ? [output] : [output, path.join(root, 'dustin-courageous-netlify')];
  let count = 0;
  for (const dir of directories) {
    for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.html'))) {
      const filename = path.join(dir, file);
      const original = fs.readFileSync(filename, 'utf8');
      const page = buildPage(original, destination);
      if (original !== page) fs.writeFileSync(filename, page);
      count += (page.match(/<a\b[^>]*\bdata-order\b/g) || []).length;
    }
  }
  console.log(`[order-notify] ${count} order links. ${preview ? 'Test store only.' : destination ? 'Public link configured.' : 'Pre-order updates preserved.'}`);
}

if (require.main === module) build(process.argv.includes('--preview'));
module.exports = { buildPage, storeUrl };
