import { getDeployStore } from '@netlify/blobs';
import { previewPaymentGate } from './nmi.mjs';
import { catalog, makeOrder, merchant, parseCart, readPolicy } from './store.mjs';
import { recordGatedCheckout, recordSyntheticPayment } from './synthetic-payment.mjs';

const responseHeaders = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
const json = (body, status = 200) => Response.json(body, { status, headers: responseHeaders });
const env = key => globalThis.Netlify?.env.get(key);
const returnsPolicyPlaceholder = '[RETURNS_POLICY_TEXT]';

export function readPreviewPolicy(readEnv) {
  const policy = readPolicy(readEnv);
  return { ...policy, returns: policy.returns ?? returnsPolicyPlaceholder };
}

export async function handleStorePreview(request, { deployContext, openStore, policy, simulate }) {
  if (deployContext !== 'deploy-preview' && deployContext !== 'dev') {
    return json({ error: 'Store preview unavailable.' }, 404);
  }

  const payment = previewPaymentGate(deployContext, env);
  if (request.method === 'GET') return json({ catalog, merchant, policy, payment });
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
  let paymentToken;
  try {
    const { paymentToken: token, ...cartPayload } = JSON.parse(payload);
    cart = parseCart(cartPayload);
    if (token !== undefined && !Object.values(payment.testTokens).includes(token)) {
      return json({ error: 'Choose a synthetic payment token from the preview.' }, 400);
    }
    paymentToken = token;
  } catch (error) {
    const invalidPayload = error instanceof SyntaxError || error instanceof TypeError;
    return json({ error: invalidPayload ? 'Invalid preview request.' : error.message }, 400);
  }

  try {
    const store = openStore();
    const draft = makeOrder(cart, policy);
    const result = paymentToken === undefined
      ? await recordGatedCheckout(store, draft)
      : await recordSyntheticPayment(store, draft, paymentToken, simulate);
    const { status, ...body } = result;
    return json(body, status);
  } catch {
    console.error('Synthetic store checkout result could not be recorded.');
    return json({ error: 'The test order could not be confirmed. Retry from this checkout.' }, 503);
  }
}

export default function storePreview(request, context) {
  return handleStorePreview(request, {
    deployContext: context.deploy.context,
    openStore: () => getDeployStore('synthetic-store-orders'),
    policy: readPreviewPolicy(env),
  });
}

export const config = {
  path: '/api/store-preview',
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 40 },
};
