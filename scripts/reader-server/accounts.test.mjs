import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { accounts, AccountError } from './accounts.mjs';
import { handleReader } from './handler.mjs';
import { tiers } from './catalog.mjs';

const signup = { email: 'family@example.test', password: 'only for unit tests', deviceName: 'Phone' };
const hash = text => createHash('sha256').update(text).digest('hex');
const origin = 'https://preview.example.test/reader';

function fixture() {
  const records = new Map();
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
      if (method === 'issue' || method === 'purchase') {
        const response = await handleReader(new Request(new URL('/api/reader', origin), {
          method: 'POST', headers: { cookie, origin: new URL(origin).origin, 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: method })
        }), { deployContext: 'dev', openStore: () => store });
        assert.equal(response.status, 200);
        return response.json();
      }
      const submitted = hash(input?.code?.trim().toUpperCase() ?? '');
      const codeHashes = new Set(records.has('test/issued/' + submitted) ? [submitted] : []);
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
  return { browser, records, store };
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

test('sign-up validates synthetic identities and rejects codes before creating an account', async () => {
  const { browser, records } = fixture();
  const family = browser();
  await rejects(family.call('signup', { ...signup, email: 'real@example.org' }), 400, 'invalid_email');
  await rejects(family.call('signup', { ...signup, password: '123456789' }), 400, 'invalid_password');
  await rejects(family.call('signup', { ...signup, deviceName: '<script>' }), 400, 'invalid_device');
  await rejects(family.call('signup', { ...signup, code: 'unknown' }), 400, 'invalid_code');
  assert.equal([...records.keys()].filter(key => key.startsWith('sample/accounts/')).length, 0);
  const account = await family.call('signup', { ...signup, email: ' FAMILY@example.test ' });
  assert.equal(account.email, signup.email);
  assert.equal(account.lifetime, false);
  const { code: first } = await family.call('issue');
  const other = { ...signup, email: 'different@example.test', code: first };
  await rejects(browser().call('signup', other), 403, 'purchase_required');
  assert.equal([...records.keys()].filter(key => key.startsWith('sample/accounts/')).length, 1);
  await family.call('purchase');
  await family.call('redeem', { code: ' ' + first.toLowerCase() + ' ' });
  assert.ok(!JSON.stringify([...records]).includes(first));
  await rejects(browser().call('signup', signup), 409, 'email_taken');
  await rejects(browser().call('signup', other), 409, 'code_used');
  await rejects(browser().call('login', { ...signup, password: 'different password' }), 401, 'invalid_credentials');
  assert.equal((await browser().call('login', signup)).lifetime, true);
});

test('an issued code alone leaves no reservation, owner or Lifetime receipt, even after sign-in', async () => {
  const { browser, records } = fixture();
  const buyer = browser();
  await buyer.call('signup', signup);
  const { id } = await buyer.call('purchase');
  const nonbuyer = browser();
  const login = { ...signup, email: 'other@example.test' };
  const account = await nonbuyer.call('signup', login);
  const { code } = await nonbuyer.call('issue');
  const attempts = () => [...records].filter(([key]) => /^sample\/(redemptions|codes|lifetime)\//.test(key));
  await rejects(nonbuyer.call('redeem', { code, id, purchases: ['book-1'], lifetime: true }), 403, 'purchase_required');
  assert.deepEqual(attempts(), []);
  assert.deepEqual(await nonbuyer.call('current'), account);
  await nonbuyer.call('logout');
  assert.deepEqual(await nonbuyer.call('login', login), account);
  assert.equal((await buyer.call('redeem', { code })).lifetime, true);
  const committed = attempts();
  assert.deepEqual(committed, [
    ['sample/redemptions/' + id + '/0', hash(code)],
    ['sample/codes/' + hash(code), id],
    ['sample/lifetime/' + id, true]
  ]);
  assert.equal((await buyer.call('redeem', { code })).lifetime, true);
  assert.deepEqual(attempts(), committed);
  assert.equal((await nonbuyer.call('current')).lifetime, false);
});

test('only a verified digital purchase qualifies, and failed reads cannot spend a code', async () => {
  const { browser, store, records } = fixture();
  const family = browser();
  const { id } = await family.call('signup', signup);
  const issued = await family.call('issue');
  const key = 'test/grants/' + id;
  const read = store.get;
  for (const grants of [{}, { purchases: [] }, { purchases: 'book-1' }, { purchases: ['BOOK1-HC', 'unknown'] },
    { membership: { sku: tiers[0].sku, active: true, until: Date.now() + 60000 } }]) {
    store.get = (k, opts) => k === key ? grants : read(k, opts);
    await rejects(family.call('redeem', issued), 403, 'purchase_required');
  }
  store.get = (k, opts) => {
    if (k === key) throw new Error('read interrupted');
    return read(k, opts);
  };
  await assert.rejects(family.call('redeem', issued), /read interrupted/);
  assert.equal((await family.call('current')).lifetime, false);
  assert.ok(![...records.keys()].some(k => /^sample\/(redemptions|codes|lifetime)\//.test(k)));
  store.get = read;
  await family.call('purchase');
  assert.equal((await family.call('redeem', issued)).lifetime, true);
});

test('one code, two accounts, one grant. The winner can retry and the other account can use another code', async () => {
  const { browser } = fixture();
  const families = [browser(), browser()];
  const [one] = await Promise.all(families.map((b, i) => b.call('signup', { ...signup, email: i + '@example.test' })));
  await Promise.all(families.map(b => b.call('purchase')));
  const { code: first } = await families[0].call('issue');
  const { code: second } = await families[1].call('issue');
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
  const { browser, records } = fixture();
  const family = browser();
  await family.call('signup', signup);
  await family.call('purchase');
  const issued = await Promise.all([family.call('issue'), family.call('issue')]);
  await Promise.all(issued.map(input => family.call('redeem', input)));
  assert.equal([...records.keys()].filter(key => key.startsWith('sample/codes/')).length, 1);
  assert.equal((await family.call('current')).lifetime, true);
});

test('a retry after a lost receipt completes the same lifetime grant', async () => {
  const { browser, store } = fixture();
  const family = browser();
  await family.call('signup', signup);
  await family.call('purchase');
  const { code: first } = await family.call('issue');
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
  const { browser } = fixture();
  const family = browser();
  await family.call('signup', signup);
  const { code: first } = await family.call('issue');
  t.mock.method(Date, 'now', () => 1000000);
  for (let i = 0; i < 12; i++) await rejects(family.call('redeem', { code: 'incorrect' }), 400, 'invalid_code');
  await rejects(family.call('redeem', { code: first }), 429, 'rate_limited');
  const other = browser();
  await other.call('signup', { ...signup, email: 'other@example.test' });
  await other.call('purchase');
  assert.equal((await other.call('redeem', { code: first })).lifetime, true);
});

test('sample sessions and lifetime receipts never carry over to private content', async () => {
  const { browser } = fixture();
  const sample = browser();
  await sample.call('signup', signup);
  await sample.call('purchase');
  const account = await sample.call('redeem', await sample.call('issue'));
  assert.equal(account.lifetime, true);
  const isolated = browser(sample.jar, 'private');
  await rejects(isolated.call('current'), 401, 'login_required');
  await rejects(isolated.call('login', signup), 401, 'invalid_credentials');
  const clean = await isolated.call('signup', signup);
  assert.notEqual(clean.id, account.id);
  assert.equal(clean.lifetime, false);
});
