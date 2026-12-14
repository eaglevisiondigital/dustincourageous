// Synthetic accounts only. The caller supplies an isolated, deploy-scoped store.
// A persistent browser cookie identifies a registration, never a signed-in user.
import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { digitalPurchases } from './catalog.mjs';

const derive = promisify(scrypt);
const digest = value => createHash('sha256').update(value).digest('hex');
const token = () => randomBytes(32).toString('base64url');
const passwordHash = (password, salt) =>
  derive(password, salt, 32, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
const SESSION_SECONDS = 7 * 86400;
const DEVICE_SECONDS = 365 * 86400;
const DEVICE_LIMIT = 3;

export class AccountError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function signedOut() {
  return new AccountError(401, 'login_required', 'Please sign in to your Dustin Courageous account.');
}

function credentials({ email, password, deviceName }) {
  email = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!/^[a-z0-9][a-z0-9._+-]{0,63}@example\.test$/.test(email)) {
    throw new AccountError(400, 'invalid_email', 'Use a preview address ending in @example.test.');
  }
  if (typeof password !== 'string' || password.length < 10 || password.length > 128 || !password.trim()) {
    throw new AccountError(400, 'invalid_password', 'Use a password with 10 to 128 characters.');
  }
  const name = typeof deviceName === 'string' ? deviceName.trim() : deviceName;
  if (name != null && (typeof name !== 'string' || name.length > 40 || /[<>\x00-\x1f\x7f]/.test(name))) {
    throw new AccountError(400, 'invalid_device', 'Choose a short device name, up to 40 characters.');
  }
  return { email, password, name: name || 'Web browser' };
}

export function accounts({ store, request, codeHashes = new Set(), namespace = 'sample' }) {
  // Switching to private content must never promote sample grants or sessions.
  if (!['sample', 'private'].includes(namespace)) throw new Error('Invalid account namespace.');
  const scoped = key => namespace + '/' + key;
  const grantsKey = id => (namespace === 'sample' ? 'test/' : 'private/') + 'grants/' + id;
  const read = key => store.get(scoped(key), { type: 'json', consistency: 'strong' });
  const claim = async (key, value) => (await store.setJSON(scoped(key), value, { onlyIfNew: true })).modified;
  const { hostname, protocol } = new URL(request.url);
  const loopback = protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const prefix = loopback ? 'dc_reader_' : '__Host-dc_reader_';
  const cookies = [];
  const incoming = (request.headers.get('cookie') || '').split(/;\s*/);
  function cookie(name) {
    const key = prefix + name + '=';
    const value = incoming.find(pair => pair.startsWith(key))?.slice(key.length);
    return /^[a-zA-Z0-9_-]{43}$/.test(value || '') ? value : null;
  }
  function setCookie(name, value, seconds) {
    cookies.push(`${prefix}${name}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${seconds}${loopback ? '' : '; Secure'}`);
  }
  const sessionKey = cookie('session') && `sessions/${digest(cookie('session'))}`;
  const browserToken = cookie('device');

  // Fixed time windows, separate from device slots. Concurrent attempts cannot
  // all pass a read-then-increment check. Keys expire with the preview deploy.
  async function throttle(action, key) {
    const bucket = `limits/${action}/${digest(key)}/${Math.floor(Date.now() / 60000)}`;
    const count = 12;
    const start = randomBytes(1)[0] % count;
    for (let i = 0; i < count; i++) {
      if (await claim(`${bucket}/${(start + i) % count}`, true)) return;
    }
    throw new AccountError(429, 'rate_limited', 'Too many attempts. Please try again in a minute.');
  }

  // Each of exactly three slots is an append-only history. Even records are
  // device registrations, odd records are removals. A stale remove can only
  // close its own generation. A new registration always gets a fresh ID.
  async function slot(accountId, index) {
    const base = `devices/${accountId}/${index}/`;
    let generation = 0;
    for (;;) {
      const device = await read(base + generation);
      if (!device) return { key: base + generation };
      const removalKey = base + (generation + 1);
      if (!await read(removalKey)) return { device, removalKey };
      generation += 2;
    }
  }
  const slots = id => Promise.all(Array.from({ length: DEVICE_LIMIT }, (_, index) => slot(id, index)));
  const active = rows => rows.flatMap(row => row.device ? [row.device] : []);
  function view(account, rows, currentId, lifetime) {
    return {
      id: account.id, email: account.email, lifetime,
      devices: active(rows).map(({ id, name, createdAt }) => ({ id, name, createdAt, current: id === currentId })),
    };
  }

  async function register(id, name, browserHash) {
    for (;;) {
      const rows = await slots(id);
      const existing = active(rows).find(device => device.browserHash === browserHash);
      if (existing) return { device: existing, rows };
      const free = rows.find(row => !row.device);
      if (!free) {
        throw new AccountError(403, 'device_limit',
          'This account already has 3 devices. On a registered device, open My devices and remove one before signing in here.');
      }
      const device = { id: randomUUID(), name, createdAt: new Date().toISOString(), browserHash };
      if (await claim(free.key, device)) {
        free.device = device;
        return { device, rows };
      }
      // A concurrent sign-in won the slot. Recheck all three before retrying.
    }
  }

  async function start(account, name) {
    const browser = browserToken || token();
    const browserHash = digest(account.id + browser);
    const [{ device, rows }, grant] = await Promise.all([
      register(account.id, name, browserHash), read(`lifetime/${account.id}`),
    ]);
    const session = token();
    const sessionData = {
      id: account.id, email: account.email, deviceId: device.id, browserHash,
      expiresAt: Date.now() + SESSION_SECONDS * 1000,
    };
    if (!await claim(`sessions/${digest(session)}`, sessionData)) throw new Error('Session creation failed.');
    if (sessionKey) await store.delete(scoped(sessionKey));
    setCookie('device', browser, DEVICE_SECONDS);
    setCookie('session', session, SESSION_SECONDS);
    return view(account, rows, device.id, Boolean(grant));
  }

  async function verify() {
    if (!sessionKey || !browserToken) throw signedOut();
    const session = await read(sessionKey);
    if (!session || session.expiresAt <= Date.now() || session.browserHash !== digest(session.id + browserToken)) {
      throw signedOut();
    }
    const [rows, grant] = await Promise.all([slots(session.id), read(`lifetime/${session.id}`)]);
    if (!active(rows).some(d => d.id === session.deviceId && d.browserHash === session.browserHash)) throw signedOut();
    return { rows, account: view(session, rows, session.deviceId, Boolean(grant)) };
  }

  function validateCode(code) {
    const normalized = typeof code === 'string' && code.length <= 256 ? code.trim().toUpperCase() : '';
    const hash = digest(normalized);
    if (!normalized || !codeHashes.has(hash)) {
      throw new AccountError(400, 'invalid_code', 'Check your King’s Kids code and try again.');
    }
    return hash;
  }

  function codeUsed() {
    return new AccountError(409, 'code_used', 'This King’s Kids code has already been redeemed.');
  }

  function purchaseRequired() {
    return new AccountError(403, 'purchase_required',
      'Sign in to the account with your digital book purchase, then redeem your code in Club.');
  }

  async function grantLifetime(id, hash) {
    // Pin a pending attempt per account, then claim ownership per code.
    // Concurrent requests cannot spend two codes for one account. A retry
    // after interruption can finish the winning claim and write its receipt.
    for (let index = 0; ; index++) {
      const attempt = `redemptions/${id}/${index}`;
      const selected = await claim(attempt, hash) ? hash : await read(attempt);
      // validateCode checked the selected digest before its immutable reservation.
      // A later request may carry only the new code's allowlist entry.
      if (!/^[a-f0-9]{64}$/.test(selected)) throw new Error('Could not verify code reservation.');
      const key = `codes/${selected}`;
      const owner = await claim(key, id) ? id : await read(key);
      if (!owner) throw new Error('Could not verify code ownership.');
      if (owner === id) {
        await claim(`lifetime/${id}`, true);
        return;
      }
      if (selected === hash) throw codeUsed();
      // A prior attempt lost a race to another account, so a new code may try.
    }
  }

  async function signup(input) {
    const { email, password, name } = credentials(input);
    await throttle('access', email);
    // A new account has no purchase. Reject older clients before creating it.
    if (input.code != null && input.code !== '') {
      const hash = validateCode(input.code);
      if (await read(`codes/${hash}`)) throw codeUsed();
      throw purchaseRequired();
    }
    const salt = token();
    const account = {
      id: randomUUID(), email, salt, verifier: (await passwordHash(password, salt)).toString('hex'),
    };
    if (!await claim(`accounts/${digest(email)}`, account)) {
      throw new AccountError(409, 'email_taken', 'That preview address is already registered. Sign in instead.');
    }
    return start(account, name);
  }

  async function login(input) {
    const { email, password, name } = credentials(input);
    await throttle('access', email);
    const account = await read(`accounts/${digest(email)}`);
    const verifier = await passwordHash(password, account?.salt || token());
    if (!account || !timingSafeEqual(verifier, Buffer.from(account.verifier, 'hex'))) {
      throw new AccountError(401, 'invalid_credentials', 'Please check your email and password.');
    }
    return start(account, name);
  }

  async function logout() {
    if (sessionKey) await store.delete(scoped(sessionKey));
    setCookie('session', '', 0);
    return null;
  }

  async function remove({ deviceId }) {
    const { rows, account } = await verify();
    const row = rows.find(row => row.device && row.device.id === deviceId);
    if (!row) throw new AccountError(404, 'device_not_found', 'That device is no longer registered.');
    await claim(row.removalKey, true);
    if (account.devices.some(d => d.id === deviceId && d.current)) return logout();
    return (await verify()).account;
  }

  async function redeem({ code }) {
    const { account } = await verify();
    await throttle('redeem', account.id);
    const hash = validateCode(code);
    // Check the verified account's fulfillment record before reserving anything.
    const grants = await store.get(grantsKey(account.id), { type: 'json', consistency: 'strong' });
    if (!digitalPurchases(grants).size) throw purchaseRequired();
    const owner = await read(`codes/${hash}`);
    if (owner && owner !== account.id) throw codeUsed();
    if (!account.lifetime) await grantLifetime(account.id, hash);
    return { ...account, lifetime: true };
  }

  return { cookies, signup, login, logout, current: async () => (await verify()).account, redeem, remove, grantsKey };
}
