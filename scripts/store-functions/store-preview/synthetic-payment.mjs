import { interpretNmiPaymentResponse, makeNmiPaymentRequest, simulateNmiPayment } from './nmi.mjs';

const responseForAttempt = {
  processing: {
    status: 409, code: 'test_payment_pending',
    error: 'This synthetic checkout is still processing. Retry with the same checkout.',
  },
  declined: {
    status: 402, code: 'test_payment_declined',
    error: 'The synthetic payment was declined. No test order was confirmed.',
  },
  failed: {
    status: 503, code: 'test_payment_failed',
    error: 'The synthetic payment failed. No test order was confirmed.',
  },
  unknown: {
    status: 409, code: 'test_payment_unknown',
    error: 'The synthetic result needs review. Keep this checkout ID and check again.',
  },
};

function cartMatches(record, draft) {
  const previous = record.order ?? record;
  return JSON.stringify(previous.items) === JSON.stringify(draft.items)
    && (previous.shipping?.selection ?? 'standard') === (draft.shipping?.selection ?? 'standard');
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

export async function recordGatedCheckout(store, draft) {
  const { modified } = await store.setJSON(draft.id, draft, { onlyIfNew: true });
  const recorded = await store.get(draft.id, { type: 'json', consistency: 'strong' });
  if (!recorded) throw new Error('Preview order could not be read after creation.');
  return checkoutResult(recorded, draft, modified);
}

export async function recordSyntheticPayment(store, draft, token, simulate = simulateNmiPayment) {
  const { merchandiseCents, monthlyCents } = draft.totals;
  const quoteComplete = draft.shipping.status !== 'pending_approval';
  const knownShippingCents = draft.shipping.components.reduce((total, component) => total + (component.cents ?? 0), 0);
  const simulatedAmountCents = merchandiseCents + monthlyCents + knownShippingCents;
  const request = makeNmiPaymentRequest({
    orderId: draft.id, token, initialCents: simulatedAmountCents, monthlyCents, now: new Date(draft.createdAt),
  });

  // Claim the same key as the gated checkout before processing any payment.
  // Persist only the cart and shipping selection until the fixture confirms.
  const processing = { status: 'processing', items: draft.items, shipping: { selection: draft.shipping.selection } };
  const claim = await store.setJSON(draft.id, processing, { onlyIfNew: true });
  if (!claim.modified) {
    const recorded = await store.get(draft.id, { type: 'json', consistency: 'strong' });
    if (!recorded) throw new Error('Preview checkout claim could not be read.');
    return checkoutResult(recorded, draft, false);
  }
  if (!claim.etag) throw new Error('Preview checkout claim could not be verified.');

  let result;
  try {
    result = interpretNmiPaymentResponse(await simulate(request), monthlyCents > 0);
  } catch {
    result = { status: 'unknown' };
  }

  let outcome = { ...processing, status: result.status };
  if (result.status === 'approved') {
    const subscription = result.subscriptionId ? {
      id: result.subscriptionId, status: 'synthetic_active', monthlyCents, interval: 'month',
      nextBillingDate: request.body.start_date.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3'),
      clubAccess: 'disabled',
    } : null;
    outcome = {
      status: 'confirmed',
      order: {
        ...draft,
        status: 'synthetic_confirmed',
        payment: {
          mode: 'synthetic', status: 'test_approved', chargeCents: 0,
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
