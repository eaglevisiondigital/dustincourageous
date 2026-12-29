import { getDeployStore, getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { openSandboxLedger } from './local-sandbox-ledger.mjs';
import { createPreviewNmiGateway, isNmiToken, previewPaymentGate } from './nmi.mjs';
import { countBookItems } from './shipping.mjs';
import { catalog, makeOrder, merchant, parseCart, readPolicy } from './store.mjs';
import { readPriorPriorityAttempt, recordGatedCheckout, recordTestPayment } from './synthetic-payment.mjs';

const responseHeaders = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
const json = (body, status = 200) => Response.json(body, { status, headers: responseHeaders });
const env = key => globalThis.Netlify?.env.get(key);

// A change detector for the reviewed sandbox cart, never an authorization
// credential. Rebuild every line and shipping rate from server data on submit.
function sandboxReviewId({ id, items, totals, shipping, currency }) {
  return createHash('sha256').update(JSON.stringify({ id, items, totals, shipping, currency })).digest('hex');
}

export async function handleStorePreview(request, { deployContext, openStore, policy, simulate, sendFixture }) {
  if (deployContext !== 'deploy-preview' && deployContext !== 'dev') {
    return json({ error: 'Store preview unavailable.' }, 404);
  }

  const { gateway, ...payment } = previewPaymentGate(deployContext, env, new URL(request.url).hostname);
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
  let reviewId;
  try {
    const { paymentToken: token, priorPriorityMode, sandboxReview, ...cartPayload } = JSON.parse(payload);
    if (sandboxReview !== undefined && (!gateway || token === undefined || typeof sandboxReview !== 'string')) {
      return json({ error: 'Invalid sandbox review.' }, 400);
    }
    reviewId = sandboxReview;
    if (priorPriorityMode !== undefined) {
      if (!['sandbox', 'synthetic'].includes(priorPriorityMode) || token !== undefined || cartPayload.shippingMethod !== 'priority') {
        return json({ error: 'Invalid saved priority checkout lookup.' }, 400);
      }
      // Validate identity without applying the new shipping rule to a historic record.
      const savedCart = parseCart({ ...cartPayload, shippingMethod: 'standard' }, { preview: true });
      if (countBookItems(savedCart.items) <= 1) return json({ error: 'Invalid saved priority checkout lookup.' }, 400);
      if (priorPriorityMode !== payment.mode) return json({ state: 'unavailable' }, 409);
      try {
        const state = await readPriorPriorityAttempt(openStore(payment.mode), savedCart, payment.mode);
        return json({ state });
      } catch {
        return json({ state: 'unavailable' }, 503);
      }
    }
    cart = parseCart(cartPayload, { preview: true });
    paymentToken = token;
  } catch (error) {
    const invalidPayload = error instanceof SyntaxError || error instanceof TypeError;
    return json({ error: invalidPayload ? 'Invalid preview request.' : error.message }, 400);
  }

  if (payment.mode === 'sandbox_unavailable') {
    return json({
      code: 'sandbox_configuration_missing',
      error: 'NMI sandbox checkout requires its merchant ID and private and public test keys.',
    }, 503);
  }
  if (paymentToken !== undefined) {
    const validToken = gateway ? isNmiToken(paymentToken) : Object.values(payment.testTokens).includes(paymentToken);
    if (!validToken) {
      return json({
        error: gateway ? 'Use a token issued by NMI sandbox hosted fields.'
          : 'Choose a synthetic payment token from the preview.',
      }, 400);
    }
  }

  let draft;
  try {
    draft = makeOrder(cart, policy);
  } catch {
    return json({ error: 'Check the cart quantities and shipping choices.' }, 400);
  }
  try {
    if (gateway) {
      draft.id = draft.id.replace(/^TEST-/, 'SANDBOX-');
      const sandboxReview = sandboxReviewId(draft);
      if (paymentToken === undefined) return json({ order: draft, sandboxReview });
      if (draft.shipping.status === 'pending_approval') {
        return json({ code: 'sandbox_shipping_unset', error: 'Configure test shipping and handling before submitting this sandbox checkout.' }, 422);
      }
      if (reviewId !== sandboxReview) {
        return json({ code: 'sandbox_review_required', error: 'Review the latest prices and shipping before this sandbox test.' }, 409);
      }
    }
    const store = openStore(payment.mode);
    const result = paymentToken === undefined
      ? await recordGatedCheckout(store, draft)
      : await recordTestPayment(store, draft, paymentToken, gateway ?? createPreviewNmiGateway({
        payment, simulate, send: deployContext === 'dev' ? sendFixture : undefined,
      }), payment.mode);
    const { status, ...body } = result;
    return json(body, status);
  } catch {
    console.error('Store test checkout result could not be recorded.');
    return json({ error: 'The test order could not be confirmed. Retry from this checkout.' }, 503);
  }
}

export default function storePreview(request, context) {
  // Netlify Dev may omit Context.deploy.context, but injects NETLIFY_DEV into the runtime.
  const cliDev = env('NETLIFY_DEV') === 'true';
  const deployContext = context?.deploy?.context || (cliDev ? 'dev' : undefined);
  return handleStorePreview(request, {
    deployContext,
    openStore(mode) {
      // The local Blobs emulator checks existence and writes separately. Real
      // sandbox dispatch needs an atomic claim shared by all Function processes.
      if (mode === 'sandbox') return openSandboxLedger(resolve('.netlify', 'store-sandbox-orders'));
      return cliDev && deployContext === 'dev'
        ? getStore('local-store-test-orders') : getDeployStore('synthetic-store-orders');
    },
    policy: readPolicy(env),
  });
}

export const config = {
  path: '/api/store-preview',
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 40 },
};
