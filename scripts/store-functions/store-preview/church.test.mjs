import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { catalog, parseCart } from './store.mjs';
import { churchTotal } from './church.mjs';

const quote = (coveredKids,sku = 'CLUB-MINISTRY') => parseCart({
  requestId: randomUUID(), items: [{sku,quantity:1,coveredKids}]
}).items[0].unitCents;
test('church base and coverage bands are recalculated on the server', () => {
  assert.deepEqual([0,1,3,4,7,8,14,15,21,22].map(n => quote(n)),
    [4999,6998,6998,7998,7998,10997,10997,13996,13996,16995]);
  for (const n of [-1,0.5,null,'3',2147483648,Number.MAX_SAFE_INTEGER]) assert.throws(() => quote(n));
  assert.throws(() => quote(2,'CLUB-CHILD'));
  const changed = catalog.map(t => t.churchBand === 'repeat' ? {...t,cents:3000,kids:8} : t);
  assert.equal(churchTotal(changed,8),7999);
  assert.equal(churchTotal(changed,9),10999);
});
