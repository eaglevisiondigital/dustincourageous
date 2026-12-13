import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { accounts, AccountError } from './accounts.mjs';

const signup = { email: 'family@example.test', password: 'only for unit tests', deviceName: 'Phone' };
const hash = text => createHash('sha256').update(text).digest('hex');
const origin = 'https://preview.example.test/reader';

function fixture() {
  const records = new Map();
  const first = randomUUID().toUpperCase();
  const second = randomUUID().toUpperCase();
  const store = {
    async get(key, options) {
      assert.equal(options.type, 'json');
      assert.equal(options.consistency, 'strong');
      return structuredClone(records.get(key) ?? null);
    },
    async setJSON(key, data, options) {
      assert.deepEqual(options, { onlyIfNew: true });
      await new Promise(resolve => setImmediate(resolve)); // expose registration and redemption races
      if (records.has(key)) return { modified: false };
      records.set(key, structuredClone(data));
      return { modified: true };
    },
    async delete(key) {
      assert.match(key, /^(sample|private)\/sessions\//);
      records.delete(key);
    },
  };
  function browser(copy = {}, namespace = 'sample') {
    const jar = { ...copy };
    const sent = [];
    async function call(method, input) {
      const cookie = Object.entries(jar).map(([name, value]) => name + '=' + value).join('; ');
      // Simulate a lookup for only the submitted code, never the entire batch.
      const submitted = input?.code?.trim().toUpperCase();
      const codeHashes = new Set([first, second].filter(code => code === submitted).map(hash));
      const auth = accounts({ request: new Request(origin, { headers: { cookie } }), store, codeHashes, namespace });
      const response = await auth[method](input);
      for (const header of auth.cookies) {
        sent.push(header);
        const [name, value] = header.split(';')[0].split('=');
        if (value) jar[name] = value;
        else delete jar[name];
      }
      return response;
    }
    return { jar, sent, call };
  }
  return { browser, records, first, second, store };
}

function rejects(operation, status, code) {
  return assert.rejects(operation, error =>
    error instanceof AccountError && error.status === status && error.code === code);
}

test('three registrations, fourth refused, trusted sign-in, and durable revocation after slot reuse', async () => {
  const { browser } = fixture();
  const [phone, tablet, child, fourth] = Array.from({ length: 4 }, () => browser());
  await phone.call('signup', signup);
  await tablet.call('login', { ...signup, deviceName: 'Tablet' });
  const family = await child.call('login', { ...signup, deviceName: 'Child tablet' });
  assert.deepEqual(family.devices.map(d => [d.name, d.current]), [['Phone', false], ['Tablet', false], ['Child tablet', true]]);
  await rejects(fourth.call('login', signup), 403, 'device_limit');
  assert.deepEqual(fourth.jar, {});
  await rejects(fourth.call('current'), 401, 'login_required');
  const revoked = browser(tablet.jar);
  await tablet.call('logout');
  await rejects(revoked.call('current'), 401, 'login_required');
  await rejects(fourth.call('login', signup), 403, 'device_limit');
  const returning = await tablet.call('login', signup);
  assert.deepEqual(returning.devices.filter(d => d.current).map(d => d.id), [family.devices[1].id]);
  const deviceId = family.devices[1].id;
  const left = await child.call('remove', { deviceId });
  assert.equal(left.devices.length, 2);
  await rejects(tablet.call('current'), 401, 'login_required');
  const replacement = await fourth.call('login', { ...signup, deviceName: 'Grandma' });
  assert.equal(replacement.devices.length, 3);
  assert.ok(!replacement.devices.some(device => device.id === deviceId));
  await rejects(tablet.call('current'), 401, 'login_required');
  await rejects(child.call('remove', { deviceId }), 404, 'device_not_found');
  assert.equal((await fourth.call('current')).devices.length, 3);
  const own = replacement.devices.find(d => d.current);
  assert.equal(await fourth.call('remove', { deviceId: own.id }), null);
  await rejects(fourth.call('current'), 401, 'login_required');
  assert.equal((await tablet.call('login', signup)).devices.length, 3);
});

test('competing sign-ins for the last slot admit exactly one browser', async () => {
  const { browser } = fixture();
  const first = browser();
  await first.call('signup', signup);
  await browser().call('login', signup);
  const candidates = Array.from({ length: 4 }, () => browser());
  const outcomes = await Promise.allSettled(candidates.map(b => b.call('login', signup)));
  assert.equal(outcomes.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal(outcomes.filter(result => result.reason?.code === 'device_limit').length, 3);
  assert.equal((await first.call('current')).devices.length, 3);
});

test('session alone cannot read, device alone cannot read, expired sessions cannot read', async () => {
  const { browser, records } = fixture();
  const phone = browser();
  const account = await phone.call('signup', { ...signup, lifetime: true, membership: 'paid', purchases: ['book-one'] });
  assert.equal(account.lifetime, false);
  assert.deepEqual(Object.keys(account).sort(), ['devices', 'email', 'id', 'lifetime']);
  assert.deepEqual(Object.keys(account.devices[0]).sort(), ['createdAt', 'current', 'id', 'name']);
  assert.equal(phone.sent.length, 2);
  const persisted = JSON.stringify([...records]);
  assert.ok(!persisted.includes(signup.password));
  for (const header of phone.sent) {
    assert.match(header, /^__Host-/);
    for (const item of ['Path=/', 'Secure', 'HttpOnly', 'SameSite=Strict']) assert.ok(header.includes(item));
  }
  for (const [name, value] of Object.entries(phone.jar)) {
    assert.ok(!persisted.includes(value));
    await rejects(browser({ [name]: value }).call('current'), 401, 'login_required');
  }
  const session = [...records].find(([key]) => key.startsWith('sample/sessions/'))[1];
  session.expiresAt = Date.now() - 1;
  await rejects(phone.call('current'), 401, 'login_required');
});

test('sign-up validates synthetic identities, passwords, and code before granting access', async () => {
  const { browser, records, first } = fixture();
  const family = browser();
  await rejects(family.call('signup', { ...signup, email: 'real@example.org' }), 400, 'invalid_email');
  await rejects(family.call('signup', { ...signup, password: '123456789' }), 400, 'invalid_password');
  await rejects(family.call('signup', { ...signup, deviceName: '<script>' }), 400, 'invalid_device');
  await rejects(family.call('signup', { ...signup, code: 'unknown' }), 400, 'invalid_code');
  assert.equal([...records.keys()].filter(key => key.startsWith('sample/accounts/')).length, 0);
  const account = await family.call('signup', { ...signup, email: ' FAMILY@example.test ', code: ' ' + first.toLowerCase() + ' ' });
  assert.equal(account.email, signup.email);
  assert.equal(account.lifetime, true);
  assert.ok(!JSON.stringify([...records]).includes(first));
  await rejects(browser().call('signup', signup), 409, 'email_taken');
  await rejects(browser().call('signup', { ...signup, email: 'different@example.test', code: first }), 409, 'code_used');
  await rejects(browser().call('login', { ...signup, password: 'different password' }), 401, 'invalid_credentials');
  assert.equal((await browser().call('login', signup)).lifetime, true);
});

test('one code, two accounts, one grant. The winner can retry and the other account can use another code', async () => {
  const { browser, first, second } = fixture();
  const families = [browser(), browser()];
  const [one] = await Promise.all(families.map((b, i) => b.call('signup', { ...signup, email: i + '@example.test' })));
  await rejects(families[1].call('remove', { deviceId: one.devices[0].id }), 404, 'device_not_found');
  await rejects(browser().call('redeem', { code: first }), 401, 'login_required');
  const outcomes = await Promise.allSettled(families.map(b => b.call('redeem', { code: first })));
  const winner = outcomes.findIndex(r => r.status === 'fulfilled');
  assert.notEqual(winner, -1);
  assert.equal(outcomes[1 - winner].reason.code, 'code_used');
  assert.equal((await families[winner].call('redeem', { code: first })).lifetime, true);
  assert.equal((await families[1 - winner].call('current')).lifetime, false);
  assert.equal((await families[1 - winner].call('redeem', { code: second })).lifetime, true);
});

test('parallel redemption cannot spend two codes on the same account', async () => {
  const { browser, first, second, records } = fixture();
  const family = browser();
  await family.call('signup', signup);
  await Promise.all([first, second].map(code => family.call('redeem', { code })));
  assert.equal([...records.keys()].filter(key => key.startsWith('sample/codes/')).length, 1);
  assert.equal((await family.call('current')).lifetime, true);
});

test('a retry after a lost receipt completes the same lifetime grant', async () => {
  const { browser, first, store } = fixture();
  const family = browser();
  await family.call('signup', signup);
  const write = store.setJSON;
  store.setJSON = (key, ...rest) => {
    if (key.startsWith('sample/lifetime/')) throw new Error('simulated interruption');
    return write(key, ...rest);
  };
  await assert.rejects(family.call('redeem', { code: first }), /simulated interruption/);
  assert.equal((await family.call('current')).lifetime, false);
  store.setJSON = write;
  await rejects(browser().call('signup', { ...signup, email: 'other@example.test', code: first }), 409, 'code_used');
  assert.equal((await family.call('redeem', { code: first })).lifetime, true);
});

test('redemption attempts are limited per account', async t => {
  const { browser, first } = fixture();
  const family = browser();
  await family.call('signup', signup);
  t.mock.method(Date, 'now', () => 1000000);
  for (let i = 0; i < 12; i++) await rejects(family.call('redeem', { code: 'incorrect' }), 400, 'invalid_code');
  await rejects(family.call('redeem', { code: first }), 429, 'rate_limited');
  const other = browser();
  await other.call('signup', { ...signup, email: 'other@example.test' });
  assert.equal((await other.call('redeem', { code: first })).lifetime, true);
});

test('sample sessions and lifetime receipts never carry over to private content', async () => {
  const { browser, first } = fixture();
  const sample = browser();
  const account = await sample.call('signup', { ...signup, code: first });
  const isolated = browser(sample.jar, 'private');
  await rejects(isolated.call('current'), 401, 'login_required');
  await rejects(isolated.call('login', signup), 401, 'invalid_credentials');
  const clean = await isolated.call('signup', signup);
  assert.notEqual(clean.id, account.id);
  assert.equal(clean.lifetime, false);
});
