import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const [repo, source] = process.argv.slice(2);
const store = '512be6123f688b9cb82915f9d20aeadec6311198';
const pin = '91f436295b71418cff4cf538303a59e437826777';
const shippingPath = 'scripts/store-functions/store-preview/shipping.mjs';
const locked = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';

for (const revision of [store, pin]) {
  const text = execFileSync('git', ['show', `${revision}:${shippingPath}`], { cwd: repo, encoding: 'utf8' });
  const { readShippingConfig, quoteShipping } = await import(`data:text/javascript,${encodeURIComponent(text)}`);
  const config = readShippingConfig(() => undefined);
  const cents = quote => quote.handlingAndShippingCents;
  for (const [method, expected] of Object.entries({ standard: 1500, priority: 2299, overnight: 4500 })) {
    const one = quoteShipping([{ sku: 'GIFT-BOX', quantity: 1 }], config, 'standard', method);
    const two = quoteShipping([{ sku: 'GIFT-BOX', quantity: 2 }], config, 'standard', method);
    assert.deepEqual([config.giftBoxPerBoxCents[method], cents(one), cents(two)], [expected, expected, expected * 2]);
    console.log(`${revision} Gift Box ${method}: configured=${expected} cents; one box=${cents(one)}; two boxes=${cents(two)}`);
  }

  const oneBook = [{ sku: 'BOOK1-PB', quantity: 1 }];
  const twoBooks = [{ sku: 'BOOK1-PB', quantity: 2 }];
  assert.deepEqual([config.bookStandardPerBookCents, cents(quoteShipping(oneBook, config)), cents(quoteShipping(twoBooks, config))], [799, 799, 1598]);
  console.log(`${revision} Book standard: configured=799 cents; one book=799; two books=1598`);
  assert.deepEqual([config.bookPriorityPerBookCents, cents(quoteShipping(oneBook, config, 'priority'))], [1499, 1499]);
  assert.throws(() => quoteShipping(twoBooks, config, 'priority'), { message: 'Priority shipping is available only when the cart contains one book.' });
  console.log(`${revision} Book priority: configured=1499 cents; one book=1499; two books rejected: Priority shipping is available only when the cart contains one book.`);
}
for (const path of ['index.mjs', 'store.mjs', 'shipping.mjs', 'returns-policy.cjs']) {
  const fullPath = `scripts/store-functions/store-preview/${path}`;
  const expected = execFileSync('git', ['show', `${store}:${fullPath}`], { cwd: repo });
  assert.deepEqual(readFileSync(resolve(source, fullPath)), expected);
}
const base = pathToFileURL(resolve(source, 'scripts/store-functions/store-preview')).href + '/';
const { handleStorePreview } = await import(new URL('index.mjs', base));
const { readPolicy } = await import(new URL('store.mjs', base));
const url = 'https://deploy-preview.example.test/api/store-preview';
const response = await handleStorePreview(new Request(url), {
  deployContext: 'deploy-preview',
  openStore: () => { throw new Error('GET must not open storage'); },
  policy: readPolicy(() => undefined),
});
assert.equal(response.status, 200);
const { catalog, policy, payment } = await response.json();
assert.equal(policy.returns, locked);
console.log(`${store} local GET HTTP ${response.status}, mode=${payment.mode}, live=${payment.live}, policy.returns: ${policy.returns}`);
for (const [sku, expected] of Object.entries({ 'GIFT-BOX': 6999, 'SHIRT-KIDS': 1999, 'SHIRT-ADULT': 2500, 'CLUB-CHILD': 999, 'CLUB-FAMILY': 1999, 'CLUB-MINISTRY': 4900 })) {
  const item = catalog.find(entry => entry.sku === sku);
  assert.equal(item.cents, expected);
  assert.equal(item.interval, sku.startsWith('CLUB-') ? 'month' : undefined);
  console.log(`${store} local GET ${sku}: ${item.cents} cents${item.interval ? ' / month' : ''}`);
}
