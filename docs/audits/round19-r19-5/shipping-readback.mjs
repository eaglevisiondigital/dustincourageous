import { spawnSync } from 'node:child_process';

const shippingPath = 'scripts/store-functions/store-preview/shipping.mjs';
const expected = { standard: 1500, priority: 2299, overnight: 4500 };
const scenarios = ['standard', 'priority', 'overnight'];

for (const ref of process.argv.slice(2)) {
  const source = spawnSync('git', ['show', ref + ':' + shippingPath], { encoding: 'utf8' });
  console.log('$ git show ' + ref + ':' + shippingPath);
  if (source.status !== 0) {
    for (const selection of scenarios) {
      console.log('FAIL', ref, selection, JSON.stringify({ configuredCents: null, expectedCents: expected[selection], reason: 'shipping module absent' }));
    }
    continue;
  }
  const module = await import('data:text/javascript;base64,' + Buffer.from(source.stdout).toString('base64'));
  const config = module.readShippingConfig(() => undefined);
  console.log(ref, 'book shipping config', JSON.stringify({ standardPerBookCents: config.bookStandardPerBookCents, priorityPerBookCents: config.bookPriorityPerBookCents }));
  for (const selection of scenarios) {
    const rates = config.giftBoxPerBoxCents ?? config.giftBoxRates;
    const configuredCents = typeof rates === 'object' && rates !== null ? rates[selection] ?? null : null;
    const quote = module.quoteShipping([{ sku: 'GIFT-BOX', quantity: 1 }], config, 'standard', selection);
    const quotedCents = quote.handlingAndShippingCents;
    const verdict = configuredCents === expected[selection] && quotedCents === expected[selection] ? 'PASS' : 'FAIL';
    console.log(verdict, ref, selection, JSON.stringify({ configuredCents, quotedCents, expectedCents: expected[selection], quoteStatus: quote.status }));
  }
}
