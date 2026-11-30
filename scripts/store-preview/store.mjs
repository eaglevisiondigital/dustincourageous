import { bookShippingMethods, countBookItems, quoteShipping } from './shipping.mjs';

const select = id => document.getElementById(id);
const endpoint = '/api/store-preview';
const key = 'dc-store-preview-cart';
const formatMoney = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = cents => formatMoney.format(cents / 100);

let products;
let policy;
let cart = new Map();
let currentRequestId;
let shippingMethod = 'standard';
let priorPriorityAttempt = false;
let reviewing = false;
let saving = false;
let receipt = null;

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
      const shippingNote = policy.shipping.giftBoxPerBoxCents === null
        ? 'Plus shipping and handling. The shipping rate is pending approval.'
        : 'Plus shipping and handling.';
      content.append(element('p', shippingNote));
    }

    const list = element('ul', null, { class: 'store-options' });
    for (const option of options) {
      const item = element('li', null, { class: 'store-option', 'data-sku': option.sku });
      const info = element('span', option.option ?? option.name);
      info.append(element('strong', `${money(option.cents)}${option.interval ? ' / month' : ''}`));
      item.append(info, button('Add', `Add ${optionName(option)}`, 'button small', () => addProduct(option)));
      list.append(item);
    }
    content.append(list);
    article.append(figure, content);
    select('catalog').append(article);
  }
}

function addProduct(product) {
  if (saving || priorPriorityAttempt) return;
  const quantity = cart.get(product.sku) ?? 0;
  if (quantity >= (product.interval ? 1 : 20)) {
    select('cart-status').textContent = `${optionName(product)} is already at its test-order limit.`;
    return;
  }
  if (product.interval) {
    for (const [sku] of cart) {
      if (products.get(sku).interval) cart.delete(sku);
    }
  }
  cart.set(product.sku, quantity + 1);
  updateCart(`${optionName(product)} added.`);
}

function saveCart() {
  try { sessionStorage.setItem(key, JSON.stringify({
    items: [...cart], requestId: currentRequestId, shippingMethod, paymentToken: select('payment-token').value,
  })); }
  catch { /* Cart remains available during this page visit. */ }
}

function updateCart(message) {
  currentRequestId = undefined;
  const bookQuantity = countBookItems([...cart].map(([sku, quantity]) => ({ sku, quantity })));
  if (shippingMethod === 'priority' && bookQuantity !== 1) {
    shippingMethod = 'standard';
    if (bookQuantity > 1) message += ' Priority shipping is available for one book. Standard shipping was selected.';
  }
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
  select('prior-priority-reference').textContent = priorPriorityAttempt ? `Saved test order reference: TEST-${currentRequestId}` : '';
  for (const control of document.querySelectorAll('.store-option button')) control.disabled = priorPriorityAttempt;
  select('review').hidden = reviewing || Boolean(receipt) || priorPriorityAttempt;
  select('review').disabled = cart.size === 0;
  select('checkout').hidden = !reviewing;
  select('receipt').hidden = !receipt;
  select('cart-status').textContent = message;

  if (cart.size === 0) {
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
    line.append(element('span', title));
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
        cart.delete(sku);
        updateCart(`${title} removed.`);
        select('cart').querySelector('button:not(:disabled)')?.focus();
      }));
    }
    lines.append(line);
    if (product.interval) monthly += product.cents;
    else merchandise += product.cents * quantity;

  }
  items.append(lines);
  if (priorPriorityAttempt) return;

  const breakdown = element('ul', null, { class: 'store-totals' });
  if (merchandise) addTotal('Merchandise', money(merchandise));
  if (monthly) addTotal('Monthly membership', `${money(monthly)} / month`);
  const linesToQuote = [...cart].map(([sku, quantity]) => ({ sku, quantity }));
  const bookQuantity = countBookItems(linesToQuote);
  const shipping = receipt?.shipping ?? quoteShipping(linesToQuote, policy.shipping, shippingMethod);
  select('shipping-options').hidden = bookQuantity === 0;
  const shippingSelect = select('book-shipping');
  shippingSelect.querySelector('[value="priority"]').disabled = bookQuantity !== 1;
  shippingSelect.value = shippingMethod;
  if (shipping.status !== 'not_applicable') {
    addTotal('Shipping and handling', shipping.handlingAndShippingCents === null
      ? 'Pending approval'
      : money(shipping.handlingAndShippingCents));
    if (shipping.handlingAndShippingCents !== null) {
      addTotal('One-time subtotal', money(merchandise + shipping.handlingAndShippingCents));
    }
  }
  totals.append(breakdown);

  const policySummary = select('checkout-policy');
  policySummary.replaceChildren();
  for (const component of shipping.components ?? []) {
    policySummary.append(element('p', `${component.method} · ${component.cents === null ? 'Pending approval' : money(component.cents)}`));
  }
  policySummary.append(element('p', policy.returns, { class: 'store-policy-text' }));
  if (!select('synthetic-payment').hidden) {
    policySummary.append(element('a', 'Store policies', { href: './policy.html' }));
  }

  function addTotal(label, value) {
    const line = element('li', null);
    line.append(element('span', label), element('strong', value));
    breakdown.append(line);
  }
}

select('book-shipping').addEventListener('change', event => {
  shippingMethod = event.target.value;
  currentRequestId = undefined;
  saveCart();
  renderCart('Book shipping updated.');
});

select('review').addEventListener('click', () => {
  if (priorPriorityAttempt) return;
  reviewing = true;
  renderCart();
  select('checkout-title').focus();
});

select('edit-cart').addEventListener('click', () => {
  if (saving) return;
  reviewing = false;
  renderCart();
  select('review').focus();
});

select('start-over').addEventListener('click', () => {
  cart.clear();
  updateCart('Ready for another synthetic checkout.');
  document.querySelector('.store-option button').focus();
});

select('replace-priority-attempt').addEventListener('click', () => {
  priorPriorityAttempt = false;
  shippingMethod = 'standard';
  updateCart('New test cart ready with standard shipping.');
  select('review').focus();
});

select('checkout').addEventListener('submit', async event => {
  event.preventDefault();
  if (saving || priorPriorityAttempt || !reviewing || cart.size === 0) return;
  saving = true;
  currentRequestId ??= crypto.randomUUID();
  saveCart();
  const controls = document.querySelectorAll('#checkout button, #checkout select, .store-option button');
  for (const control of controls) control.disabled = true;
  select('cart-status').textContent = 'Saving synthetic order…';
  try {
    const paymentToken = select('payment-token').value;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        requestId: currentRequestId,
        items: [...cart].map(([sku, quantity]) => ({ sku, quantity })),
        shippingMethod,
        ...(paymentToken ? { paymentToken } : {}),
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      if (['test_payment_declined', 'test_payment_failed'].includes(result.code)) {
        currentRequestId = undefined;
        saveCart();
      }
      throw new Error(result.error);
    }
    receipt = result.order;
    reviewing = false;
    const simulated = receipt.status === 'synthetic_confirmed';
    select('receipt-title').textContent = simulated ? 'Synthetic payment test complete' : 'Payment is disabled';
    select('receipt-record').textContent = `Synthetic order ${receipt.id} recorded. Actual amount charged ${money(receipt.payment.chargeCents)}.`;
    select('receipt-payment').hidden = !simulated;
    if (simulated) {
      const { quoteComplete, simulatedAmountCents } = receipt.payment;
      const total = money(simulatedAmountCents);
      select('receipt-payment').textContent = quoteComplete
        ? `Test amount ${total}.`
        : `Test subtotal ${total}. Shipping and handling pending.`;
    }
    select('receipt-subscription').hidden = !receipt.subscription;
    if (receipt.subscription) {
      const { monthlyCents, nextBillingDate } = receipt.subscription;
      select('receipt-subscription').textContent =
        `Test subscription ${money(monthlyCents)} per month. Next simulated billing date ${nextBillingDate}. Club access disabled.`;
    }
    select('receipt-policy').textContent = receipt.returnsPolicy ?? '';
    select('receipt-policy').hidden = !receipt.returnsPolicy;
    try { sessionStorage.removeItem(key); }
    catch { /* The receipt still reflects the recorded order. */ }
    renderCart();
    select('receipt-title').focus();
  } catch (error) {
    select('cart-status').textContent = error.message || 'The synthetic order could not be confirmed.';
  } finally {
    saving = false;
    for (const control of controls) control.disabled = false;
  }
});

try {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('Store preview unavailable.');
  const data = await response.json();
  products = new Map(data.catalog.map(product => [product.sku, product]));
  policy = data.policy;
  select('book-shipping').append(
    element('option', `${bookShippingMethods.standard} · ${money(policy.shipping.bookStandardPerBookCents)} per book`, { value: 'standard' }),
    element('option', `${bookShippingMethods.priority} · ${money(policy.shipping.bookPriorityPerBookCents)} for one book`, { value: 'priority' }),
  );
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
    currentRequestId = stored.requestId;
    if ([...select('payment-token').options].some(option => option.value === stored.paymentToken)) {
      select('payment-token').value = stored.paymentToken;
    }
    if (stored.shippingMethod === 'priority') {
      const bookQuantity = countBookItems([...cart].map(([sku, quantity]) => ({ sku, quantity })));
      if (bookQuantity === 1) {
        shippingMethod = 'priority';
      } else if (currentRequestId) {
        priorPriorityAttempt = true;
      } else {
        saveCart();
      }
    }
  } catch { /* Ignore unavailable or invalid saved cart data. */ }
  renderCatalog();
  renderCart();
  select('load-status').hidden = true;
  select('store-layout').hidden = false;
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} catch {
  select('load-status').textContent = 'Store preview unavailable.';
}
