import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

const [repo, store] = process.argv.slice(2);
const pin = '91f436295b71418cff4cf538303a59e437826777';
const exact = '512be6123f688b9cb82915f9d20aeadec6311198';
const shippingPath = 'scripts/store-functions/store-preview/shipping.mjs';
const locked = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.';
const git = (...arguments_) => execFileSync('git', arguments_, { cwd: repo, encoding: 'utf8' });
const source = (ref, path) => git('show', `${ref}:${path}`);
const require = createRequire(import.meta.url);

for (const ref of [exact, pin]) {
  const script = source(ref, shippingPath);
  assert.deepEqual(script.match(/const giftBoxPerBoxCents = .*/)?.[0],
    'const giftBoxPerBoxCents = Object.freeze({ standard: 1500, priority: 2299, overnight: 4500 });');
  console.log(`${ref}:${shippingPath}:12: ${script.split('\n')[11]}`);
  const { readShippingConfig, quoteShipping } = await import(`data:text/javascript,${encodeURIComponent(script)}`);
  const config = readShippingConfig(() => undefined);
  for (const [method, expected] of Object.entries({ standard: 1500, priority: 2299, overnight: 4500 })) {
    const results = [1, 2].map(quantity => quoteShipping([{ sku: 'GIFT-BOX', quantity }], config, 'standard', method).handlingAndShippingCents);
    assert.deepEqual([config.giftBoxPerBoxCents[method], ...results], [expected, expected, 2 * expected]);
    console.log(`  Gift Box ${method}: configured ${expected}; one box ${results[0]}; two boxes ${results[1]} cents`);
  }
  const book = quantity => [{ sku: 'BOOK1-PB', quantity }];
  const oneBook = quoteShipping(book(1), config).handlingAndShippingCents;
  const twoBooks = quoteShipping(book(2), config).handlingAndShippingCents;
  const priorityBook = quoteShipping(book(1), config, 'priority').handlingAndShippingCents;
  assert.deepEqual([config.bookStandardPerBookCents, oneBook, twoBooks, config.bookPriorityPerBookCents, priorityBook], [799, 799, 1598, 1499, 1499]);
  assert.throws(() => quoteShipping(book(2), config, 'priority'), { message: 'Priority shipping is available only when the cart contains one book.' });
  console.log('  Book standard one/two=799/1598 cents, priority one=1499 cents, priority two rejected');
  assert.equal(source(ref, 'scripts/store-functions/store-preview/returns-policy.cjs'), `module.exports = '${locked}';\n`);
  console.log(`  returns-policy.cjs: ${locked}`);
}

const base = pathToFileURL(resolve(store, 'scripts/store-functions/store-preview')).href + '/';
const { handleStorePreview } = await import(new URL('index.mjs', base));
const { readPolicy } = await import(new URL('store.mjs', base));
const policy = readPolicy(() => undefined);
assert.equal(policy.returns, locked);
assert.equal(require(resolve(store, 'scripts/store-functions/store-preview/returns-policy.cjs')), locked);
const url = 'https://deploy-preview.example.test/api/store-preview';

let outbound = 0;
globalThis.fetch = () => {
  ++outbound;
  throw new Error('Outbound networking blocked by local verifier');
};

let storageOpens = 0;
const openStore = () => { ++storageOpens; throw new Error('Unexpected storage open'); };
for (const deployContext of ['production', 'branch-deploy']) {
  for (const method of ['GET', 'POST']) {
    const response = await handleStorePreview(new Request(url, { method }), { deployContext, openStore, policy });
    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: 'Store preview unavailable.' });
    assert.equal(storageOpens, 0);
    console.log(`${deployContext} ${method} HTTP ${response.status}; storage opens=${storageOpens}; Store preview unavailable.`);
  }
}

const catalogResponse = await handleStorePreview(new Request(url), { deployContext: 'deploy-preview', openStore, policy });
assert.equal(catalogResponse.status, 200);
const body = await catalogResponse.json();
assert.equal(storageOpens, 0);
assert.equal(body.policy.returns, locked);
console.log(`deploy-preview GET HTTP ${catalogResponse.status}; storage opens=0; policy.returns: ${body.policy.returns}`);
for (const [sku, cents] of Object.entries({ 'GIFT-BOX': 6999, 'SHIRT-KIDS': 1999, 'SHIRT-ADULT': 2500, 'CLUB-CHILD': 999, 'CLUB-FAMILY': 1999, 'CLUB-MINISTRY': 4900 })) {
  const item = body.catalog.find(product => product.sku === sku);
  assert.equal(item.cents, cents);
  assert.equal(item.interval, sku.startsWith('CLUB-') ? 'month' : undefined);
  console.log(`${sku} ${item.cents} cents${item.interval ? ' / month' : ''}`);
}

let persisted;
const receiptResponse = await handleStorePreview(new Request(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ requestId: randomUUID(), items: [{ sku: 'GIFT-BOX', quantity: 1 }] }),
}), {
  deployContext: 'deploy-preview',
  policy,
  openStore: () => ({
    setJSON: async (id, record, options) => {
      assert.equal(options.onlyIfNew, true);
      persisted = record;
      return { modified: true };
    },
    get: async (id, options) => {
      assert.equal(id, persisted.id);
      assert.equal(options.consistency, 'strong');
      return persisted;
    },
  }),
});
assert.equal(receiptResponse.status, 201);
const { order } = await receiptResponse.json();
assert.equal(order.status, 'payment_gated');
assert.deepEqual(order.payment, { status: 'disabled', chargeCents: 0 });
assert.equal(order.fulfillment, 'disabled');
assert.equal(order.returnsPolicy, locked);
assert.equal(persisted.returnsPolicy, locked);
console.log(`REHEARSAL staged order and receipt HTTP ${receiptResponse.status} ${order.status}; charged=${order.payment.chargeCents}; fulfillment=${order.fulfillment}; returnsPolicy: ${order.returnsPolicy}`);
const policyPage = readFileSync(resolve(store, 'store-preview-dist/store-preview/policy.html'), 'utf8');
assert.equal(policyPage.match(/<p id="returns-policy"[^>]*>(.*?)<\/p>/s)?.[1], locked);
console.log(`built store-preview/policy.html#returns-policy: ${locked}`);
assert.equal(outbound, 0);
console.log('outbound fetch attempts=0');
