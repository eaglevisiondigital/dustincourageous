const net = require('node:net');
const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (...args) {
  if (typeof args[0] === 'object' && Object.hasOwn(args[0], 'port')) {
    args[0] = { ...args[0], host: '127.0.0.1' };
  } else if (typeof args[0] === 'number') {
    const [port, hostOrCallback, ...options] = args;
    args = [port, '127.0.0.1', ...(typeof hostOrCallback === 'string'
      ? options
      : args.slice(1))];
  }
  return listen.apply(this, args);
};
const previousFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) {
    throw new Error('Offline preflight blocks outbound fetch.');
  }
  return previousFetch(input, { ...init, redirect: 'error' });
};
