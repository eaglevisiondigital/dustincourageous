// The caller passes the public payment state returned by the server's activation gate.
// The mount function is mountNmiPayments from @nmipayments/nmi-pay.
export function mountNmiHostedFields({ container, payment, mountPaymentComponent, submitToken }) {
  const sandbox = payment?.live === false && payment.mode === 'sandbox';
  if ((!sandbox && payment?.live !== true) || typeof payment.tokenizationKey !== 'string'
    || !payment.tokenizationKey.trim()) {
    return null;
  }

  const unconfirmedMessage = 'We could not confirm this checkout. Check its status before submitting again.';
  let state = 'ready';
  return mountPaymentComponent(container, {
    tokenizationKey: payment.tokenizationKey,
    paymentMethods: ['card'],
    ...(sandbox ? { payButtonText: 'Run sandbox test' } : {}),
    async onPay({ token } = {}) {
      if (state === 'submitting') return 'This checkout is already processing.';
      if (state === 'confirmed') return true;
      if (state === 'review') return unconfirmedMessage;
      if (typeof token !== 'string' || !token.trim()) return 'Card verification could not be completed. Try again.';

      state = 'submitting';
      let result;
      try {
        // Never forward the widget's lookup data or retain the single-use token.
        result = await submitToken(token);
      } catch {
        state = 'review';
        return unconfirmedMessage;
      }
      if (result?.state === 'confirmed') {
        state = 'confirmed';
        return true;
      }
      if (result?.state === 'declined') {
        state = 'ready';
        return 'Your card was declined. No order was confirmed.';
      }
      state = 'review';
      return unconfirmedMessage;
    },
  });
}
