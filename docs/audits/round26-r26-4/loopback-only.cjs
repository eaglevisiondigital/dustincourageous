const net = require('node:net');
const allowedHosts = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);

const originalListen = net.Server.prototype.listen;
net.Server.prototype.listen = function (...args) {
  if (typeof args[0] === 'object' && Object.hasOwn(args[0], 'port')) {
    args[0] = { ...args[0], host: '127.0.0.1' };
  } else if (typeof args[0] === 'number') {
    const [port, hostOrCallback, ...options] = args;
    args = [port, '127.0.0.1', ...(typeof hostOrCallback === 'string'
      ? options
      : args.slice(1))];
  }
  return originalListen.apply(this, args);
};

const originalConnect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const options = net._normalizeArgs(Array.isArray(args[0]) ? args[0] : args)[0];
  if (!options.path && options.host && !allowedHosts.has(options.host)) {
    throw new Error('Offline rehearsal blocked a non-loopback socket.');
  }
  return originalConnect.apply(this, args);
};

const originalFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  if (!allowedHosts.has(url.hostname)) throw new Error('Offline rehearsal blocked a non-loopback fetch.');
  return originalFetch(input, { ...init, redirect: 'error' });
};
