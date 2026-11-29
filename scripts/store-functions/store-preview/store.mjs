import returnsPolicy from './returns-policy.cjs';
import { bookShippingMethods, quoteShipping, readShippingConfig } from './shipping.mjs';

const book = {
  group: 'Book One',
  name: 'The No-Fear Secret™',
  image: 'book1-front.jpeg',
  alt: 'The No-Fear Secret Book One cover',
  shippable: true,
};
const membership = {
  group: 'Adventure Club',
  image: 'adventure-club-approved.png',
  alt: 'Dustin Courageous Adventure Club artwork',
  interval: 'month',
};
const shirt = {
  group: 'T-shirts',
  name: 'No Fear Here! T-shirt',
  image: 'book1-shirt.jpeg',
  alt: 'No Fear Here! T-shirt design, front and back',
  shippable: true,
};

export const catalog = [
  { ...book, sku: 'BOOK1-PB', option: 'Paperback', cents: 1499 },
  { ...book, sku: 'BOOK1-HC', option: 'Hardcover', cents: 1999 },
  {
    sku: 'GIFT-BOX', group: 'Gift Box', name: 'No-Fear Gift Box', cents: 6999,
    image: 'giftbox-approved-final.png', alt: 'Approved Dustin Courageous No-Fear Gift Box and contents',
    shippable: true,
    contents: [
      'Signed hardcover Book One, personally signed by Dave Fowler',
      'White No Fear Here! T-shirt',
      '3-inch DC Shield sticker',
      'Two DC wristbands',
      'Dustin’s No-Fear Challenge Card',
      'Official Dustin Courageous autograph',
      'Premium DC Gift Box with an inside message',
    ],
  },
  { ...membership, sku: 'CLUB-CHILD', name: 'Adventure Club', option: 'Child', cents: 999 },
  { ...membership, sku: 'CLUB-FAMILY', name: 'Adventure Club', option: 'Family', cents: 1999 },
  { ...membership, sku: 'CLUB-MINISTRY', name: 'Adventure Club', option: 'Ministry or homeschool', cents: 4900 },
  { ...shirt, sku: 'SHIRT-KIDS', option: 'Kids', cents: 1999 },
  { ...shirt, sku: 'SHIRT-ADULT', option: 'Adult', cents: 2500 },
];

const productsBySku = new Map(catalog.map(product => [product.sku, product]));
const requestIdFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const syntheticContact = { name: 'Preview Tester', email: 'store-preview@example.com' };
const syntheticAddress = { line1: '123 Example Street', city: 'Example City', region: 'TX', postalCode: '00000', country: 'US' };
export const merchant = { legalName: 'Dustin Courageous LLC', tradeName: 'Dustin Courageous' };

export function readPolicy(env) {
  return {
    shipping: readShippingConfig(env),
    returns: returnsPolicy,
  };
}

export function parseCart(payload) {
  if (!payload || typeof payload !== 'object' || typeof payload.requestId !== 'string' || !requestIdFormat.test(payload.requestId) ||
    Object.keys(payload).some(key => !['requestId', 'items', 'shippingMethod'].includes(key)) ||
    !Array.isArray(payload.items) || payload.items.length < 1 || payload.items.length > catalog.length) {
    throw new Error('Send a preview request ID and a nonempty cart.');
  }

  const seen = new Set();
  const items = payload.items.map(line => {
    const product = productsBySku.get(line?.sku);
    if (!product || seen.has(line.sku) || Object.keys(line).some(key => !['sku', 'quantity'].includes(key)) ||
      !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > (product.interval ? 1 : 20)) {
      throw new Error('Choose a valid item and quantity for each cart line.');
    }
    seen.add(line.sku);
    const { sku, name, option, cents, interval, shippable } = product;
    return {
      sku, name, option: option ?? null, quantity: line.quantity, unitCents: cents,
      interval: interval ?? null, shippable: Boolean(shippable),
    };
  }).sort((left, right) => left.sku.localeCompare(right.sku));

  if (items.filter(item => item.interval).length > 1) {
    throw new Error('Choose one Adventure Club tier per test order.');
  }
  const shippingMethod = payload.shippingMethod === undefined ? 'standard' : payload.shippingMethod;
  if (typeof shippingMethod !== 'string' || !Object.hasOwn(bookShippingMethods, shippingMethod) ||
      (shippingMethod === 'priority' && !items.some(item => item.sku.startsWith('BOOK1-')))) {
    throw new Error('Choose a supported book shipping method.');
  }
  return { requestId: payload.requestId.toLowerCase(), items, shippingMethod };
}

export function priceCart(cart, shippingConfig) {
  const shipping = quoteShipping(cart.items, shippingConfig, cart.shippingMethod);
  const merchandiseCents = cart.items.filter(item => !item.interval)
    .reduce((total, item) => total + item.unitCents * item.quantity, 0);
  const monthlyCents = cart.items.filter(item => item.interval)
    .reduce((total, item) => total + item.unitCents, 0);
  const knownShippingCents = shipping.components.reduce((total, item) => total + (item.cents ?? 0), 0);
  return { shipping, merchandiseCents, monthlyCents, knownShippingCents };
}

export function makeOrder(cart, policy) {
  const requiresShipping = cart.items.some(item => item.shippable);
  const { shipping, merchandiseCents, monthlyCents } = priceCart(cart, policy.shipping);
  return {
    id: `TEST-${cart.requestId}`,
    createdAt: new Date().toISOString(),
    synthetic: true,
    merchant,
    currency: 'USD',
    status: 'payment_gated',
    payment: { status: 'disabled', chargeCents: 0 },
    fulfillment: 'disabled',
    contact: syntheticContact,
    shipping: {
      ...shipping,
      selection: cart.shippingMethod,
      address: requiresShipping ? syntheticAddress : null,
    },
    returnsPolicy: policy.returns,
    totals: { merchandiseCents, monthlyCents },
    items: cart.items,
  };
}
