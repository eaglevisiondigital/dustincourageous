const { Server } = require('node:net');

const listen = Server.prototype.listen;
Server.prototype.listen = function (...args) {
  const [target, next] = args;
  if (target && typeof target === 'object' && 'port' in target) {
    args[0] = { ...target, host: '127.0.0.1' };
  } else if (typeof target === 'number') {
    if (typeof next === 'string') {
      args[1] = '127.0.0.1';
    } else {
      args.splice(1, 0, '127.0.0.1');
    }
  }
  return Reflect.apply(listen, this, args);
};
