import { getDeployStore } from '@netlify/blobs';
import { catalog, makeOrder, merchant, parseCart, readPolicy } from './store.mjs';

const responseHeaders = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
const json = (body, status = 200) => Response.json(body, { status, headers: responseHeaders });

export async function handleStorePreview(request, { deployContext, openStore, policy }) {
  if (deployContext !== 'deploy-preview' && deployContext !== 'dev') {
    return json({ error: 'Store preview unavailable.' }, 404);
  }

  if (request.method === 'GET') return json({ catalog, merchant, policy });
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { ...responseHeaders, allow: 'GET, POST' } });
  }

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ error: 'Invalid origin.' }, 403);
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Expected a JSON preview request.' }, 415);
  }
  if (Number(request.headers.get('content-length')) > 4096) return json({ error: 'Preview request too large.' }, 413);
  const payload = await request.text();
  if (payload.length > 4096) return json({ error: 'Preview request too large.' }, 413);

  let cart;
  try {
    cart = parseCart(JSON.parse(payload));
  } catch (error) {
    return json({ error: error instanceof SyntaxError ? 'Invalid preview request.' : error.message }, 400);
  }

  try {
    const store = openStore();
    const order = makeOrder(cart, policy);
    const { modified } = await store.setJSON(order.id, order, { onlyIfNew: true });
    const recorded = await store.get(order.id, { type: 'json', consistency: 'strong' });
    if (!recorded) throw new Error('Preview order could not be read after creation.');
    if (JSON.stringify(recorded.items) !== JSON.stringify(cart.items) ||
        (recorded.shipping.selection ?? 'standard') !== cart.shippingMethod) {
      return json({ error: 'That preview request ID already belongs to a different cart.' }, 409);
    }
    return json({ order: recorded }, modified ? 201 : 200);
  } catch (error) {
    console.error('Synthetic store order could not be recorded.', error);
    return json({ error: 'The test order could not be confirmed. Retry from this checkout.' }, 503);
  }
}

export default function storePreview(request, context) {
  return handleStorePreview(request, {
    deployContext: context.deploy.context,
    openStore: () => getDeployStore('synthetic-store-orders'),
    policy: readPolicy(key => globalThis.Netlify?.env.get(key)),
  });
}

export const config = {
  path: '/api/store-preview',
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 40 },
};
