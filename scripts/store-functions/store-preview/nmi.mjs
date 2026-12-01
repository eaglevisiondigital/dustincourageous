import { parseCart, priceCart } from './store.mjs';
import { readShippingConfig } from './shipping.mjs';

const productionEndpoint = 'https://secure.nmi.com/api/v5';
const sandboxEndpoint = 'https://sandbox.nmi.com/api/v5';
const fixtureEndpoint = 'https://nmi-checkout.test/api/v5';
const unavailable = Object.freeze({ live: false });

export const testTokens = Object.freeze({
  approved: 'dc-synthetic-approved',
  declined: 'dc-synthetic-declined',
  failed: 'dc-synthetic-failed',
});

export function readNmiActivation(context, env) {
  if (context !== 'production' || env('DC_NMI_LIVE') !== 'true') return unavailable;

  const merchantId = env('DC_NMI_MERCHANT_ID')?.trim();
  const privateKey = env('DC_NMI_PRIVATE_API_KEY')?.trim();
  const tokenizationKey = env('DC_NMI_PUBLIC_TOKENIZATION_KEY')?.trim();
  if (!merchantId || !privateKey || !tokenizationKey) return unavailable;

  return { live: true, merchantId, privateKey, tokenizationKey };
}

export function previewPaymentGate(context, env, hostname) {
  if (context !== 'deploy-preview' && context !== 'dev') return { live: false, mode: 'closed' };

  if (context === 'dev' && ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
    && env('DC_NMI_SANDBOX_ENABLED') === 'true') {
    const merchantId = env('DC_NMI_SANDBOX_MERCHANT_ID')?.trim();
    const privateKey = env('DC_NMI_SANDBOX_PRIVATE_API_KEY')?.trim();
    const tokenizationKey = env('DC_NMI_SANDBOX_PUBLIC_TOKENIZATION_KEY')?.trim();
    if (!merchantId || !privateKey || !tokenizationKey) return { live: false, mode: 'sandbox_unavailable' };
    return {
      live: false, mode: 'sandbox', tokenizationKey,
      gateway: createAccountNmiGateway(sandboxEndpoint, privateKey, fetch),
    };
  }

  return { live: false, mode: 'synthetic', testTokens };
}

export function isNmiToken(token) {
  return typeof token === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(token);
}

function dollars(cents) {
  if (!Number.isSafeInteger(cents) || cents <= 0) throw new Error('Invalid payment amount.');
  return cents / 100;
}

function monthlySchedule(now) {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const day = now.getUTCDate();
  const lastDayNextMonth = new Date(Date.UTC(year, month + 2, 0)).getUTCDate();
  const next = new Date(Date.UTC(year, month + 1, Math.min(day, lastDayNextMonth)));
  return {
    month_frequency: 1,
    day_of_month: day,
    start_date: next.toISOString().slice(0, 10).replaceAll('-', ''),
  };
}

export function makeNmiPaymentRequest({ orderId, token, initialCents, monthlyCents, now = new Date() }) {
  if (typeof token !== 'string' || !token || token.length > 256 || /\s/.test(token)) {
    throw new Error('Invalid payment token.');
  }
  if (!Number.isSafeInteger(monthlyCents) || monthlyCents < 0) throw new Error('Invalid subscription amount.');

  const body = {
    amount: dollars(initialCents),
    payment_details: { payment_token: token },
    order_details: { order_id: orderId },
  };
  if (monthlyCents === 0) {
    return { path: '/payments/sale', body: { ...body, currency: 'USD', industry: 'ecommerce' } };
  }

  return {
    path: '/subscriptions',
    body: {
      ...body,
      type: 'sale',
      plan_payments: 0,
      plan_amount: dollars(monthlyCents),
      ...monthlySchedule(now),
    },
  };
}

function validReference(value) {
  return typeof value === 'string' && /^[a-z0-9_-]{1,128}$/i.test(value) && value !== '0';
}

export function interpretNmiPaymentResponse(body, recurring) {
  if (String(body?.response) === '2') return { status: 'declined' };
  if (String(body?.response) === '3') return { status: 'failed' };
  if (String(body?.response) !== '1') return { status: 'unknown' };

  const transactionId = recurring ? body.transaction_id : body.id;
  const subscriptionId = recurring ? body.id : null;
  if (!validReference(transactionId) ||
      (recurring && (!validReference(subscriptionId) || subscriptionId === transactionId))) {
    return { status: 'unknown' };
  }

  return { status: 'approved', transactionId, subscriptionId };
}

export function simulateNmiPayment({ path, body }) {
  // The fixture accepts only the named synthetic tokens.
  const token = body.payment_details.payment_token;
  if (token === testTokens.declined) return { response: '2' };
  if (token === testTokens.failed) return { response: '3' };
  if (token !== testTokens.approved) return null;

  const reference = body.order_details.order_id;
  return path === '/subscriptions'
    ? { response: '1', id: `synthetic-sub-${reference}`, transaction_id: `synthetic-txn-${reference}` }
    : { response: '1', id: `synthetic-txn-${reference}` };
}

export function createLiveNmiGateway({ context, env, send = fetch }) {
  const activation = readNmiActivation(context, env);
  if (!activation.live) return null;

  const gateway = createAccountNmiGateway(productionEndpoint, activation.privateKey, send);
  return {
    tokenizationKey: activation.tokenizationKey,
    async process({ orderId, token, cart }) {
      if (/^(TEST|SANDBOX)-/i.test(orderId) || Object.values(testTokens).includes(token)) {
        throw new Error('Synthetic checkout cannot use the payment gateway.');
      }
      if (typeof orderId !== 'string' || !validReference(orderId)) {
        throw new Error('Invalid checkout order reference.');
      }

      const { shipping, merchandiseCents, monthlyCents, knownShippingCents } =
        priceCart(parseCart(cart), readShippingConfig(env));
      if (shipping.status === 'pending_approval') {
        throw new Error('Shipping and handling must be configured before payment.');
      }
      return gateway.process(makeNmiPaymentRequest({
        orderId, token, initialCents: merchandiseCents + monthlyCents + knownShippingCents, monthlyCents,
      }));
    },
  };
}

function createAccountNmiGateway(endpoint, privateKey, send) {
  return {
    async process(request) {
      const result = await dispatchNmiRequest({
        request, endpoint, send, headers: { authorization: privateKey },
      });
      // An ambiguous provider error must retain the checkout claim for reconciliation.
      return result.status === 'failed' ? { status: 'unknown' } : result;
    },
  };
}

async function dispatchNmiRequest({ request, endpoint, send, headers = {} }) {
  try {
    const response = await send(`${endpoint}${request.path}`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: { 'content-type': 'application/json', accept: 'application/json', ...headers },
      body: JSON.stringify(request.body),
    });
    if (!response.ok) return { status: 'unknown' };
    return interpretNmiPaymentResponse(await response.json(), request.path === '/subscriptions');
  } catch {
    return { status: 'unknown' };
  }
}

export function createPreviewNmiGateway({ payment, simulate = simulateNmiPayment, send }) {
  if (payment.live || payment.mode !== 'synthetic') return null;

  const transport = send ?? (async (url, { body }) => Response.json(await simulate({
    path: new URL(url).pathname.slice('/api/v5'.length),
    body: JSON.parse(body),
  })));
  return {
    async process(request) {
      if (!Object.values(payment.testTokens).includes(request.body.payment_details.payment_token)) {
        throw new Error('Choose a synthetic payment token from the preview.');
      }
      return dispatchNmiRequest({ request, endpoint: fixtureEndpoint, send: transport });
    },
  };
}
