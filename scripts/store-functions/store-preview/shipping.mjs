export const bookShippingMethods = {
  standard: 'Standard book shipping',
  priority: 'Priority book shipping',
};

export const giftBoxShippingMethods = {
  standard: 'Standard Gift Box shipping and handling',
  priority: 'Priority Gift Box shipping and handling',
  overnight: 'Overnight Gift Box shipping and handling',
};

const giftBoxPerBoxCents = Object.freeze({ standard: 1500, priority: 2299, overnight: 4500 });

function centsFromConfig(value) {
  if (!/^\d+$/.test(value ?? '')) return null;
  const cents = Number(value);
  return Number.isSafeInteger(cents) && cents <= Math.floor(Number.MAX_SAFE_INTEGER / 128) ? cents : null;
}

export function readShippingConfig(env) {
  const otherMethod = env('STORE_SHIPPING_METHOD')?.trim();
  const otherCents = centsFromConfig(env('STORE_SHIPPING_HANDLING_CENTS')?.trim());
  return {
    bookStandardPerBookCents: 799,
    bookPriorityPerBookCents: 1499,
    giftBoxPerBoxCents,
    other: otherMethod && otherCents !== null ? { method: otherMethod, cents: otherCents } : null,
  };
}

export function countBookItems(items) {
  return items.reduce((total, item) => total + (item.sku.startsWith('BOOK1-') ? item.quantity : 0), 0);
}

export function checkBookShippingQuantity(selection, bookQuantity) {
  if (selection === 'priority' && bookQuantity !== 1) {
    throw new Error('Priority shipping is available only when the cart contains one book.');
  }
}

export function quoteShipping(items, config, selection = 'standard', giftBoxSelection = 'standard') {
  const components = [];
  const bookQuantity = countBookItems(items);
  checkBookShippingQuantity(selection, bookQuantity);
  if (bookQuantity) {
    const cents = selection === 'priority'
      ? config.bookPriorityPerBookCents
      : config.bookStandardPerBookCents * bookQuantity;
    components.push({ method: bookShippingMethods[selection], cents });
  }

  const boxQuantity = items.find(item => item.sku === 'GIFT-BOX')?.quantity;
  if (boxQuantity) {
    components.push({
      method: giftBoxShippingMethods[giftBoxSelection],
      cents: config.giftBoxPerBoxCents[giftBoxSelection] * boxQuantity,
    });
  }
  if (items.some(item => item.sku.startsWith('SHIRT-'))) {
    components.push({ method: config.other?.method ?? 'T-shirt shipping and handling', cents: config.other?.cents ?? null });
  }

  const pending = components.some(component => component.cents === null);
  return {
    status: components.length ? (pending ? 'pending_approval' : 'configured') : 'not_applicable',
    method: components.length ? components.map(component => component.method).join(' + ') : null,
    handlingAndShippingCents: components.length && !pending ? components.reduce((sum, component) => sum + component.cents, 0) : null,
    components,
  };
}
