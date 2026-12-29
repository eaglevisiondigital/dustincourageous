import { churchTotal } from './church.mjs';
import { planSelection } from './plan-selection.mjs';
import { mountNmiHostedFields } from './nmi-hosted-fields.mjs';
import { countBookItems, giftBoxShippingMethods, quoteShipping } from './shipping.mjs';

const select = id => document.getElementById(id);
const endpoint = '/api/store-preview';
const key = 'dc-store-preview-cart';
const formatMoney = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = cents => formatMoney.format(cents / 100);

let products;
let policy;
let payment;
let mountPaymentComponent;
let sandboxWidget;
let reviewSequence = 0;
let coveredKids = 0;
let checkoutNeedsReview = false;
let cart = new Map();
let currentRequestId;
let shippingMethod = 'standard';
let giftBoxShippingMethod = 'standard';
let priorPriorityAttempt = false;
let canReplacePriorityAttempt = false;
let reviewing = false;
let saving = false;
let receipt = null;

function cartLine([sku, quantity]) {
  return sku === 'CLUB-MINISTRY' ? { sku, quantity, coveredKids } : { sku, quantity };
}

function checkoutPayload() {
  return {
    requestId: currentRequestId,
    items: [...cart].map(cartLine),
    shippingMethod,
    ...(cart.has('GIFT-BOX') && { giftBoxShippingMethod }),
  };
}

function element(tag, text, attributes = {}) {
  const node = document.createElement(tag);
  if (text !== null) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

function button(text, label, className, callback) {
  const node = element('button', text, { 'aria-label': label, class: className, type: 'button' });
  node.addEventListener('click', callback);
  return node;
}

function optionName(product) {
  return product.option ? `${product.name} · ${product.option}` : product.name;
}

function renderCatalog() {
  const grouped = new Map();
  for (const product of products.values()) {
    if (!grouped.has(product.group)) grouped.set(product.group, []);
    grouped.get(product.group).push(product);
  }
  const fragments = {
    'Book One': 'book-one',
    'Book Two': 'book-two',
    'Gift Box': 'gift-box',
    'Adventure Club': 'adventure-club',
    'T-shirts': 't-shirts',
  };

  for (const [group, options] of grouped) {
    const first = options[0];
    const article = element('article', null, { class: 'store-product', id: fragments[group] });
    if (group === 'Book One') article.dataset.amazonUrl = '';
    const figure = element('figure', null);
    figure.append(element('img', null, { src: `/assets/images/${first.image}`, alt: first.alt }));
    const content = element('div', null);
    content.append(element('h2', group));
    if (first.name !== group) content.append(element('p', first.name));
    if (first.contents) {
      const contents = element('ul', null);
      for (const item of first.contents) contents.append(element('li', item));
      content.append(contents);
      const { standard, priority, overnight } = policy.shipping.giftBoxPerBoxCents;
      content.append(element('p', `Shipping and handling per box: standard ${money(standard)}, priority ${money(priority)}, overnight ${money(overnight)}.`));
    }

    const list = element('ul', null, { class: 'store-options' });
    for (const option of options) {
      const item = element('li', null, { class: 'store-option', 'data-sku': option.sku });
      const info = element('span', option.option ?? option.name);
      info.append(element('strong', `${money(option.cents)}${option.interval ? ' / month' : ''}`));
      if (option.terms) info.append(element('small', ' ' + option.terms));
      const add = button('Add', `Add ${optionName(option)}`, 'button small', () => addProduct(option));
      add.disabled = checkoutNeedsReview;
      item.append(info, add);
      list.append(item);
    }
    content.append(list);
    if (group === 'Adventure Club') {
      content.append(element('p','Families can use a church tag when enrollment opens. For church coverage, add the church plan and enter the number of kids in the cart.'));
      content.append(element('p','The e-reader allows 3 registered devices per account. Each digital book purchase includes free club access.'));
    }
    article.append(figure, content);
    select('catalog').append(article);
  }
}

function addProduct(product, kids) {
  if (saving || checkoutNeedsReview || priorPriorityAttempt) return;
  if (receipt) {
    cart.clear();
    coveredKids = 0;
    shippingMethod = giftBoxShippingMethod = 'standard';
    select('payment-token').value = '';
  }
  const quantity = cart.get(product.sku) ?? 0;
  if (quantity >= (product.interval ? 1 : 20) && kids === undefined) {
    select('cart-status').textContent = `${optionName(product)} is already at its test-order limit.`;
    return;
  }
  if (product.interval) {
    for (const [sku] of cart) {
      if (products.get(sku).interval) cart.delete(sku);
    }
  }
  if (product.interval) coveredKids = kids ?? 0;
  cart.set(product.sku, product.interval ? 1 : quantity + 1);
  updateCart(`${optionName(product)} added.`);
}

function saveCart() {
  try {
    sessionStorage.setItem(key, JSON.stringify({
      items: [...cart], coveredKids, requestId: currentRequestId, shippingMethod, giftBoxShippingMethod,
      paymentToken: select('payment-token').value, checkoutNeedsReview,
    }));
    return true;
  }
  catch { return false; }
}

function updateCart(message) {
  currentRequestId = undefined;
  const bookQuantity = countBookItems([...cart].map(([sku, quantity]) => ({ sku, quantity })));
  if (shippingMethod === 'priority' && bookQuantity !== 1) {
    shippingMethod = 'standard';
    if (bookQuantity > 1) message += ' Priority shipping is available for one book. Standard shipping was selected.';
  }
  if (!cart.has('GIFT-BOX')) giftBoxShippingMethod = 'standard';
  reviewing = false;
  receipt = null;
  saveCart();
  renderCart(message);
}

function renderCart(message = '') {
  const items = select('cart-items');
  const totals = select('totals');
  items.replaceChildren();
  totals.replaceChildren();
  select('cart-count').textContent = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  select('prior-priority-attempt').hidden = !priorPriorityAttempt;
  select('prior-priority-reference').textContent = priorPriorityAttempt ? `Saved test order reference: ${checkoutNeedsReview ? 'SANDBOX' : 'TEST'}-${currentRequestId}` : '';
  select('replace-priority-attempt').hidden = !canReplacePriorityAttempt;
  for (const control of document.querySelectorAll('.store-option button')) control.disabled = checkoutNeedsReview || priorPriorityAttempt;
  select('review').hidden = reviewing || Boolean(receipt) || priorPriorityAttempt;
  select('edit-cart').disabled = checkoutNeedsReview;
  select('review').disabled = cart.size === 0;
  select('checkout').hidden = !reviewing || priorPriorityAttempt;
  select('receipt').hidden = !receipt;
  select('cart-status').textContent = message;

  if (cart.size === 0) {
    clearSandboxFields();
    items.append(element('p', 'Your cart is empty.'));
    return;
  }

  const lines = element('ul', null, { class: 'store-cart-lines' });
  let merchandise = 0;
  let monthly = 0;


  for (const [sku, quantity] of cart) {
    const product = products.get(sku);
    const title = optionName(product);
    const line = element('li', null, { class: 'store-cart-line' });
    if (product.interval) line.classList.add('store-plan-line');
    line.append(element('span', product.terms ? title + '. ' + product.terms : title));
    if (sku === 'CLUB-MINISTRY') {
      if (!reviewing && !receipt && !priorPriorityAttempt) {
        const label = element('label','Kids covered by the church ');
        const input = element('input',null,{type:'number',min:'0',step:'1',value:coveredKids,required:'',inputmode:'numeric'});
        input.addEventListener('change', () => {
          try {
            churchTotal([...products.values()],input.valueAsNumber);
            coveredKids = input.valueAsNumber;
            updateCart('Church total updated.');
          } catch {
            input.value = String(coveredKids);
            select('cart-status').textContent = 'Enter a whole number of kids. The price has not changed.';
          }
        });
        label.append(input);
        line.append(label);
      } else line.append(element('span', 'Kids covered by the church: ' + coveredKids));
    }
    if (!reviewing && !receipt && !priorPriorityAttempt && !product.interval) {
      const input = element('input', null, { type: 'number', min: '1', max: '20', value: quantity, 'aria-label': `Quantity of ${title}` });
      input.addEventListener('change', () => {
        if (!input.checkValidity() || !Number.isInteger(input.valueAsNumber)) {
          input.value = String(quantity);
          return;
        }
        cart.set(sku, input.valueAsNumber);
        updateCart('Quantity updated.');
        items.querySelector(`[aria-label="${CSS.escape(`Quantity of ${title}`)}"]`)?.focus();
      });
      line.append(input);
    } else if (quantity > 1) {
      line.append(element('span', `× ${quantity}`));
    }
    if (!reviewing && !receipt && !priorPriorityAttempt) {
      line.append(button('Remove', `Remove ${title}`, 'return-link', () => {
        if (sku === 'CLUB-MINISTRY') coveredKids = 0;
        cart.delete(sku);
        updateCart(`${title} removed.`);
        select('cart').querySelector('button:not(:disabled)')?.focus();
      }));
    }
    lines.append(line);
    if (product.interval) monthly += sku === 'CLUB-MINISTRY' ? churchTotal([...products.values()],coveredKids) : product.cents;
    else merchandise += product.cents * quantity;

  }
  items.append(lines);
  if (priorPriorityAttempt) return;

  if (receipt) {
    merchandise = receipt.totals.merchandiseCents;
    monthly = receipt.totals.monthlyCents;
  }
  const breakdown = element('ul', null, { class: 'store-totals' });
  if (merchandise) addTotal('Merchandise', money(merchandise));
  if (monthly) addTotal('Monthly membership', `${money(monthly)} / month`);
  const linesToQuote = [...cart].map(([sku, quantity]) => ({ sku, quantity }));
  const bookQuantity = countBookItems(linesToQuote);
  const shipping = receipt?.shipping ?? quoteShipping(linesToQuote, policy.shipping, shippingMethod, giftBoxShippingMethod);
  select('shipping-options').hidden = bookQuantity === 0;
  const shippingSelect = select('book-shipping');
  shippingSelect.querySelector('[value="priority"]').disabled = bookQuantity !== 1;
  shippingSelect.value = shippingMethod;
  shippingSelect.disabled = saving || checkoutNeedsReview;
  select('gift-box-shipping-options').hidden = !cart.has('GIFT-BOX');
  select('gift-box-shipping').value = giftBoxShippingMethod;
  select('gift-box-shipping').disabled = saving || checkoutNeedsReview;
  if (shipping.status !== 'not_applicable') {
    addTotal('Shipping and handling', shipping.handlingAndShippingCents === null
      ? 'Pending approval'
      : money(shipping.handlingAndShippingCents));
    if (shipping.handlingAndShippingCents !== null) {
      addTotal('One-time subtotal', money(merchandise + shipping.handlingAndShippingCents));
    }
  }
  const initial = merchandise + monthly + (shipping.handlingAndShippingCents ?? 0);
  const validTotal = Number.isSafeInteger(initial);
  if (shipping.status !== 'pending_approval' && validTotal) {
    addTotal('First test payment', money(initial));
  }
  if (!validTotal) {
    select('review').disabled = true;
    select('cart-status').textContent = 'Check the number of kids and the quantities in your cart.';
  }
  totals.append(breakdown);

  const policySummary = select('checkout-policy');
  policySummary.replaceChildren();
  for (const component of shipping.components ?? []) {
    policySummary.append(element('p', `${component.method} · ${component.cents === null ? 'Pending approval' : money(component.cents)}`));
  }
  policySummary.append(element('p', policy.returns, { class: 'store-policy-text' }));
  void updateSandboxFields(shipping, merchandise, monthly);
  if (!select('synthetic-payment').hidden) {
    policySummary.append(element('a', 'Store policies', { href: './policy.html' }));
  }

  function addTotal(label, value) {
    const line = element('li', null);
    line.append(element('span', label), element('strong', value));
    breakdown.append(line);
  }
}

function sandboxReviewMessage() {
  const reference = currentRequestId ? ` (SANDBOX-${currentRequestId})` : '';
  return `This sandbox test needs review. Keep this checkout ID${reference} for review before resubmitting.`;
}

function clearSandboxFields() {
  reviewSequence++;
  sandboxWidget?.destroy();
  sandboxWidget = undefined;
}

async function updateSandboxFields(shipping, merchandise, monthly) {
  clearSandboxFields();
  const sandbox = checkoutNeedsReview || ['sandbox', 'sandbox_unavailable'].includes(payment?.mode);
  select('sandbox-payment').hidden = !sandbox;
  select('save-synthetic').hidden = sandbox;
  if (!sandbox) return;

  if (!reviewing) return;

  const status = select('sandbox-payment-status');
  if (checkoutNeedsReview) {
    status.textContent = sandboxReviewMessage();
  } else if (payment.mode === 'sandbox_unavailable') {
    status.textContent = 'Sandbox checkout is unavailable until the authorized test configuration is provided.';
  } else if (shipping.status === 'pending_approval') {
    status.textContent = 'Shipping and handling must be configured before this sandbox test can run.';
  } else if (!mountPaymentComponent) {
    status.textContent = 'Sandbox hosted fields could not load. Reload the page before continuing.';
  } else {
    const sequence = reviewSequence;
    currentRequestId ??= crypto.randomUUID();
    status.textContent = 'Checking test prices and shipping…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(checkoutPayload()),
      });
      const { order, sandboxReview } = await response.json();
      if (sequence !== reviewSequence) return;
      if (!response.ok || !sandboxReview || order?.id !== 'SANDBOX-' + currentRequestId ||
          order.totals.merchandiseCents !== merchandise || order.totals.monthlyCents !== monthly ||
          order.shipping.status !== shipping.status ||
          order.shipping.handlingAndShippingCents !== shipping.handlingAndShippingCents) {
        status.textContent = 'The test quote could not be verified. Reload and review your cart.';
        return;
      }
      status.textContent = 'Sandbox only. Enter approved test card details. No actual payment or fulfillment occurs.';
      sandboxWidget = mountNmiHostedFields({
        container: select('sandbox-fields'), payment, mountPaymentComponent,
        submitToken: token => sequence === reviewSequence ? submitCheckout(token, true, sandboxReview) : { state: 'unknown' },
      });
    } catch {
      if (sequence === reviewSequence) status.textContent = 'Sandbox checkout could not load. Reload the page before continuing.';
    }
  }
}

select('book-shipping').addEventListener('change', event => {
  if (saving || checkoutNeedsReview) return;
  shippingMethod = event.target.value;
  currentRequestId = undefined;
  saveCart();
  renderCart('Book shipping updated.');
});

select('gift-box-shipping').addEventListener('change', event => {
  if (saving || checkoutNeedsReview) return;
  giftBoxShippingMethod = event.target.value;
  currentRequestId = undefined;
  saveCart();
  renderCart('Gift Box shipping updated.');
});

select('review').addEventListener('click', () => {
  if (priorPriorityAttempt) return;
  reviewing = true;
  renderCart();
  select('checkout-title').focus();
});

select('edit-cart').addEventListener('click', () => {
  if (saving || checkoutNeedsReview) return;
  reviewing = false;
  renderCart();
  select('review').focus();
});

select('start-over').addEventListener('click', () => {
  cart.clear();
  coveredKids = 0;
  select('payment-token').value = '';
  updateCart('Ready for another test checkout.');
  document.querySelector('.store-option button').focus();
});

select('check-priority-attempt').addEventListener('click', async event => {
  if (!priorPriorityAttempt) return;
  const control = event.currentTarget;
  control.disabled = true;
  const status = select('prior-priority-status');
  status.textContent = 'Checking the saved test order…';
  canReplacePriorityAttempt = false;
  select('replace-priority-attempt').hidden = true;
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...checkoutPayload(),
        priorPriorityMode: checkoutNeedsReview ? 'sandbox' : 'synthetic',
      }),
    });
    const { state } = await response.json();
    const messages = {
      confirmed: 'The local ledger confirms this test order.',
      payment_gated: 'The local ledger has a saved test order with payment disabled.',
      missing: 'The local ledger has no matching test order.',
      processing: 'The saved test order is still marked as processing.',
      declined: 'The local ledger marks this test order declined.',
      failed: 'The local ledger marks this test order failed.',
    };
    status.textContent = response.ok && Object.hasOwn(messages, state)
      ? messages[state] : 'The saved test order could not be verified.';
    if (checkoutNeedsReview) status.textContent += ' Keep this checkout reference for reconciliation.';
    canReplacePriorityAttempt = response.ok && !checkoutNeedsReview
      && ['confirmed', 'payment_gated', 'missing', 'declined', 'failed'].includes(state);
    select('replace-priority-attempt').hidden = !canReplacePriorityAttempt;
  } catch {
    status.textContent = 'The saved test order could not be checked. Keep this checkout reference for reconciliation.';
  } finally {
    control.disabled = false;
  }
});

select('replace-priority-attempt').addEventListener('click', () => {
  if (!canReplacePriorityAttempt || checkoutNeedsReview) return;
  canReplacePriorityAttempt = false;
  priorPriorityAttempt = false;
  shippingMethod = 'standard';
  updateCart('New test cart ready with standard shipping.');
  select('review').focus();
});

select('checkout').addEventListener('submit', event => {
  event.preventDefault();
  if (payment?.mode === 'synthetic') void submitCheckout(select('payment-token').value, false);
});

async function submitCheckout(paymentToken, sandbox, sandboxReview) {
  if (saving || checkoutNeedsReview || priorPriorityAttempt || !reviewing || cart.size === 0) return { state: 'unknown' };
  saving = true;
  currentRequestId ??= crypto.randomUUID();
  if (sandbox) checkoutNeedsReview = true;
  const cartSaved = saveCart();
  if (sandbox && !cartSaved) {
    saving = false;
    checkoutNeedsReview = false;
    currentRequestId = undefined;
    select('cart-status').textContent = 'Sandbox checkout needs browser storage to keep its review ID.';
    return { state: 'unknown' };
  }
  const controls = document.querySelectorAll('#edit-cart, #save-synthetic, #payment-token, #book-shipping, #gift-box-shipping, .store-option button');
  for (const control of controls) control.disabled = true;
  select('cart-status').textContent = sandbox ? 'Submitting sandbox test…' : 'Saving synthetic order…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST', redirect: 'error',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...checkoutPayload(),
        ...(sandbox && { sandboxReview }),
        ...(paymentToken ? { paymentToken } : {}),
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      if (result.code === 'test_payment_declined' || (!sandbox && result.code === 'test_payment_failed')) {
        currentRequestId = undefined;
        checkoutNeedsReview = false;
        saveCart();
      }
      if (sandbox && result.code === 'test_payment_declined') {
        renderCart(result.error);
        return { state: 'declined' };
      }
      throw new Error(result.error);
    }
    if (sandbox && (result.order?.status !== 'sandbox_confirmed' ||
        result.order.id !== 'SANDBOX-' + currentRequestId || result.order.payment?.mode !== 'sandbox')) {
      throw new Error('The sandbox test result could not be confirmed.');
    }
    receipt = result.order;
    reviewing = false;
    const simulated = ['synthetic_confirmed', 'sandbox_confirmed'].includes(receipt.status);
    const orderLabel = sandbox ? 'Sandbox test' : 'Synthetic';
    select('receipt-title').textContent = simulated ? `${sandbox ? 'Sandbox' : 'Synthetic'} payment test complete` : 'Payment is disabled';
    select('receipt-record').textContent = `${orderLabel} order ${receipt.id} recorded. Actual amount charged ${money(receipt.payment.chargeCents)}.`;
    select('receipt-payment').hidden = !simulated;
    if (simulated) {
      const { quoteComplete, simulatedAmountCents } = receipt.payment;
      const total = money(simulatedAmountCents);
      select('receipt-payment').textContent = quoteComplete
        ? `Test amount ${total}.`
        : `Test subtotal ${total}. Shipping and handling pending.`;
      if (sandbox) select('receipt-payment').textContent += ` Sandbox transaction ${receipt.payment.reference}.`;
    }
    select('receipt-subscription').hidden = !receipt.subscription;
    if (receipt.subscription) {
      const { monthlyCents, nextBillingDate } = receipt.subscription;
      const billingLabel = sandbox ? 'Next sandbox billing date' : 'Next simulated billing date';
      select('receipt-subscription').textContent =
        `Test subscription ${money(monthlyCents)} per month. ${billingLabel} ${nextBillingDate}. Club access disabled.`;
      if (sandbox) select('receipt-subscription').textContent += ` Sandbox subscription ${receipt.subscription.id}.`;
    }
    select('receipt-policy').textContent = receipt.returnsPolicy ?? '';
    select('receipt-policy').hidden = !receipt.returnsPolicy;
    try { sessionStorage.removeItem(key); }
    catch { /* The receipt still reflects the recorded order. */ }
    checkoutNeedsReview = false;
    renderCart();
    select('receipt-title').focus();
    return { state: 'confirmed' };
  } catch (error) {
    if (sandbox) {
      checkoutNeedsReview = true;
      saveCart();
      select('sandbox-payment-status').textContent = sandboxReviewMessage();
    }
    select('cart-status').textContent = error.message || 'The test order could not be confirmed.';
    return { state: 'unknown' };
  } finally {
    saving = false;
    for (const control of controls) control.disabled = checkoutNeedsReview;
  }
}

try {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('Store preview unavailable.');
  const data = await response.json();
  products = new Map(data.catalog.map(product => [product.sku, product]));
  policy = data.policy;
  payment = data.payment;
  if (payment?.mode === 'sandbox' && payment.live === false) {
    try {
      ({ mountNmiPayments: mountPaymentComponent } = await import('./nmi-payment-component.mjs'));
    } catch { /* The checkout displays a hosted-fields error. */ }
  }
  select('book-shipping').append(
    element('option', `Standard · ${money(policy.shipping.bookStandardPerBookCents)} per book`, { value: 'standard' }),
    element('option', `Priority · ${money(policy.shipping.bookPriorityPerBookCents)} for one book`, { value: 'priority' }),
  );
  for (const [value, label] of Object.entries(giftBoxShippingMethods)) {
    const rate = policy.shipping.giftBoxPerBoxCents[value];
    select('gift-box-shipping').append(element('option', `${label} · ${money(rate)} per box`, { value }));
  }
  if (data.payment?.mode === 'synthetic' && data.payment.live === false && data.payment.testTokens) {
    const outcomeLabels = { approved: 'Simulate approval', declined: 'Simulate decline', failed: 'Simulate a gateway failure' };
    for (const [outcome, token] of Object.entries(data.payment.testTokens)) {
      if (Object.hasOwn(outcomeLabels, outcome)) {
        select('payment-token').append(element('option', outcomeLabels[outcome], { value: token }));
      }
    }
    select('synthetic-payment').hidden = false;
  }
  try {
    const stored = JSON.parse(sessionStorage.getItem(key) ?? '{}');
    const valid = (stored.items ?? []).filter(([sku, quantity]) => {
      const product = products.get(sku);
      return product && Number.isInteger(quantity) && quantity >= 1 && quantity <= (product.interval ? 1 : 20);
    });
    cart = new Map(valid);
    if (cart.has('CLUB-MINISTRY') && Number.isSafeInteger(stored.coveredKids) && stored.coveredKids >= 0) {
      churchTotal([...products.values()],stored.coveredKids);
      coveredKids = stored.coveredKids;
    }
    if (cart.has('GIFT-BOX') && Object.hasOwn(giftBoxShippingMethods, stored.giftBoxShippingMethod)) {
      giftBoxShippingMethod = stored.giftBoxShippingMethod;
    }
    currentRequestId = stored.requestId;
    if (currentRequestId && cart.size > 0 && stored.checkoutNeedsReview === true) {
      checkoutNeedsReview = true;
      reviewing = true;
    }
    const savedSyntheticToken = stored.paymentToken;
    if ([...select('payment-token').options].some(option => option.value === savedSyntheticToken)) {
      select('payment-token').value = savedSyntheticToken;
    }
    if (stored.shippingMethod === 'priority') {
      const bookQuantity = countBookItems([...cart].map(([sku, quantity]) => ({ sku, quantity })));
      if (bookQuantity === 1) {
        shippingMethod = 'priority';
      } else if (currentRequestId && bookQuantity > 1) {
        shippingMethod = 'priority';
        priorPriorityAttempt = true;
      } else if (!checkoutNeedsReview) {
        saveCart();
      }
    }
  } catch { /* Ignore unavailable or invalid saved cart data. */ }
  renderCatalog();
  const url = new URL(location.href);
  const selection = planSelection(url.searchParams, products);
  if (url.searchParams.has('plan')) {
    url.searchParams.delete('plan');
    url.searchParams.delete('coveredKids');
    history.replaceState(null, '', url);
  }
  if (selection && !currentRequestId && !checkoutNeedsReview && !priorPriorityAttempt) {
    addProduct(selection.product, selection.coveredKids);
  } else {
    renderCart(selection ? 'Finish reviewing your saved checkout before changing plans.' : '');
  }
  select('load-status').hidden = true;
  select('store-layout').hidden = false;
  if (selection) select('cart').scrollIntoView();
  else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} catch {
  select('load-status').textContent = 'Store preview unavailable.';
}
