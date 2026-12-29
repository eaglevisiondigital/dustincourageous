import { makeNmiPaymentRequest } from './nmi.mjs';

const responseForAttempt = {
  processing: {
    status: 409, code: 'test_payment_pending',
    error: 'This test checkout is still processing. Retry with the same checkout.',
  },
  declined: {
    status: 402, code: 'test_payment_declined',
    error: 'The test payment was declined. No test order was confirmed.',
  },
  failed: {
    status: 503, code: 'test_payment_failed',
    error: 'The test payment failed. No test order was confirmed.',
  },
  unknown: {
    status: 409, code: 'test_payment_unknown',
    error: 'The test result needs review. Keep this checkout ID and check again.',
  },
};

function cartMatches(record, draft) {
  const previous = record.order ?? record;
  return JSON.stringify(previous.items) === JSON.stringify(draft.items)
    && (previous.shipping?.selection ?? 'standard') === (draft.shipping?.selection ?? 'standard')
    && (previous.shipping?.giftBoxSelection ?? 'standard') === (draft.shipping?.giftBoxSelection ?? 'standard');
}

function checkoutResult(record, draft, modified) {
  if (!cartMatches(record, draft)) {
    return { status: 409, error: 'That preview request ID already belongs to a different cart or shipping choice.' };
  }

  // First-round gated records are stored directly at the same order key.
  if (record.status === 'payment_gated') return { status: modified ? 201 : 200, order: record };
  if (record.status === 'confirmed') return { status: modified ? 201 : 200, order: record.order };

  return responseForAttempt[record.status] ?? responseForAttempt.unknown;
}

export async function readPriorPriorityAttempt(store, cart, mode) {
  const prefix = mode === 'sandbox' ? 'SANDBOX' : 'TEST';
  const record = await store.get(`${prefix}-${cart.requestId}`, { type: 'json', consistency: 'strong' });
  if (!record) return 'missing';
  const { items, giftBoxShippingMethod } = cart;
  if (!cartMatches(record, { items, shipping: { selection: 'priority', giftBoxSelection: giftBoxShippingMethod } })) {
    return 'mismatch';
  }

  switch (record.status) {
    case 'payment_gated':
    case 'confirmed':
    case 'processing':
    case 'declined':
    case 'failed':
      return record.status;
    default:
      return 'unknown';
  }
}

export async function recordGatedCheckout(store, draft) {
  const { modified } = await store.setJSON(draft.id, draft, { onlyIfNew: true });
  const recorded = await store.get(draft.id, { type: 'json', consistency: 'strong' });
  if (!recorded) throw new Error('Preview order could not be read after creation.');
  return checkoutResult(recorded, draft, modified);
}

export async function recordTestPayment(store, draft, token, gateway, mode) {
  const { merchandiseCents, monthlyCents } = draft.totals;
  const quoteComplete = draft.shipping.status !== 'pending_approval';
  const knownShippingCents = draft.shipping.components.reduce((total, component) => total + (component.cents ?? 0), 0);
  const simulatedAmountCents = merchandiseCents + monthlyCents + knownShippingCents;
  const request = makeNmiPaymentRequest({
    orderId: draft.id, token, initialCents: simulatedAmountCents, monthlyCents, now: new Date(draft.createdAt),
  });

  // Claim the same key as the gated checkout before processing any payment.
  // Persist only the cart and shipping selections until the gateway confirms.
  const { selection, giftBoxSelection } = draft.shipping;
  const shipping = { selection, ...(giftBoxSelection && { giftBoxSelection }) };
  const processing = { status: 'processing', items: draft.items, shipping };
  const claim = await store.setJSON(draft.id, processing, { onlyIfNew: true });
  if (!claim.modified) {
    const recorded = await store.get(draft.id, { type: 'json', consistency: 'strong' });
    if (!recorded) throw new Error('Preview checkout claim could not be read.');
    return checkoutResult(recorded, draft, false);
  }
  if (!claim.etag) throw new Error('Preview checkout claim could not be verified.');

  let result;
  try {
    result = await gateway.process(request);
  } catch {
    result = { status: 'unknown' };
  }

  const plan = draft.items.find(item => item.interval === 'month');
  // A recurring request needs an initial transaction and a distinct
  // subscription reference. A sale must never create a subscription.
  if (result.status === 'approved' && (!result.transactionId || Boolean(plan) !== Boolean(result.subscriptionId)
      || result.transactionId === result.subscriptionId)) result = { status: 'unknown' };
  let outcome = { ...processing, status: result.status };
  if (result.status === 'approved') {
    const subscription = result.subscriptionId ? {
      id: result.subscriptionId, status: `${mode}_active`, monthlyCents, interval: 'month',
      sku: plan.sku,
      ...(plan.coveredKids !== undefined && { coveredKids: plan.coveredKids }),
      nextBillingDate: request.body.start_date.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3'),
      clubAccess: 'disabled',
    } : null;
    outcome = {
      status: 'confirmed',
      order: {
        ...draft,
        status: `${mode}_confirmed`,
        payment: {
          mode, status: 'test_approved', chargeCents: 0,
          simulatedAmountCents, quoteComplete, reference: result.transactionId,
        },
        subscription,
      },
    };
  }

  const saved = await store.setJSON(draft.id, outcome, { onlyIfMatch: claim.etag });
  if (!saved.modified) throw new Error('Preview checkout result could not be saved.');
  return checkoutResult(outcome, draft, true);
}
