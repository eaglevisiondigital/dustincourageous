import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

const origin = 'http://127.0.0.1:48893';
const line = { sku: 'BOOK1-PB', quantity: 1 };
const scenarios = [
  ['client total', { items: [line], totalCents: 1 }, 400, 'error', 'Send a preview request ID and a nonempty cart.'],
  ['line price', { items: [{ ...line, priceCents: 1 }] }, 400, 'error', 'Choose a valid item and quantity for each cart line.'],
  ['valid cardless cart', { items: [line] }, 503, 'code', 'sandbox_configuration_missing'],
];
for (const [name, payload, status, property, expected] of scenarios) {
  const response = await fetch(origin + '/api/store-preview', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify({ requestId: randomUUID(), ...payload }),
  });
  const result = await response.json();
  assert.equal(response.status, status);
  assert.equal(result[property], expected);
  assert.equal(Object.hasOwn(result, 'order'), false);
  console.log(`${name}: HTTP ${status} "${expected}" • order absent`);
}
