// Exercise the real preview UI and API in independent Chromium cookie jars.
// Only test identities are used. Do not save traces, request bodies, cookies or book files.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from 'playwright';

const {
  READER_PREVIEW_URL: origin,
  READER_COMMIT: expected,
  READER_CHROMIUM: executablePath,
  READER_EVIDENCE: destination = 'reader-evidence',
} = process.env;
const local = /^http:\/\/127\.0\.0\.1:\d+$/.test(origin ?? '');
if (!local) assert.match(origin ?? '', /^https:\/\/deploy-preview-\d+--dustincourageous\.netlify\.app$/);
if (expected) assert.match(expected, /^[a-f0-9]{40}$/);
const output = path.resolve(destination);
await mkdir(output, { recursive: true });

async function verifyRevision() {
  const deadline = Date.now() + 300_000;
  do {
    try {
      const response = await fetch(origin + '/revision.json', {
        redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(5_000),
      });
      if (response.ok) {
        const { commit } = await response.json();
        if (!expected || expected === commit) return commit;
      }
    } catch { /* The preview may still be building. */ }
    if (!expected) return null;
    await wait(5_000);
  } while (Date.now() < deadline);
  throw new Error('Preview did not serve revision ' + expected + ' within five minutes.');
}

const run = randomBytes(6).toString('hex');
const email = 'proof-' + run + '@example.test';
const password = randomBytes(24).toString('base64url');
const report = {
  environment: local ? 'Local preview' : 'Hosted Netlify Deploy Preview',
  origin, commit: await verifyRevision(), started: new Date().toISOString(),
  account: email, fixture: 'Simulated Book One purchase and single-use staging code',
  devices: 'Independent Chromium browser contexts, including phone and tablet emulation',
  checks: [],
};
const browser = await chromium.launch({ executablePath });
report.browser = 'Chromium ' + browser.version();
const api = origin + '/api/reader';
const errors = [];
const secrets = [password];
let active;

async function writeReport() {
  await writeFile(path.join(output, 'reader-proof.json'), JSON.stringify(report, null, 2) + '\n');
}

async function record(check, facts, page) {
  const result = { check, passed: true, ...facts };
  if (page) {
    result.screenshot = check + '.png';
    await page.screenshot({
      path: path.join(output, result.screenshot), animations: 'disabled', fullPage: true,
      mask: [page.locator('[name=password]:visible, [name=code]:visible, [data-code]:visible')],
      maskColor: '#182b43',
    });
  }
  report.checks.push(result);
  console.log(JSON.stringify(result));
  await writeReport();
}

async function device(viewport = { width: 1440, height: 980 }, mobile = false) {
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  active = page;
  page.on('pageerror', error => errors.push(error.name));
  await page.goto(origin + '/');
  assert.equal(new URL(page.url()).origin, origin);
  await page.locator('form[data-auth]').waitFor();
  return page;
}

async function act(page, action, trigger, status) {
  active = page;
  const [result] = await Promise.all([
    page.waitForResponse(response => response.url() === api &&
      response.request().method() === 'POST' && response.request().postDataJSON().action === action),
    trigger(),
  ]);
  assert.ok(status ? result.status() === status : result.ok(), action + ' returned ' + result.status());
  return result;
}

async function request(page, action, body, status) {
  const response = await page.context().request.post(api, {
    data: { action, ...body }, maxRedirects: 0, headers: { Origin: origin },
  });
  assert.equal(response.status(), status, action + ' returned ' + response.status());
  const data = await response.json();
  if (status >= 400) {
    // An error response must never include a chapter list or a page payload.
    assert.deepEqual(Object.keys(data).sort(), ['code', 'error']);
    if (status === 401) assert.equal(data.code, 'login_required');
    if (status === 403) assert.equal(data.code, 'book_locked');
  }
  return data;
}

const me = page => request(page, 'me', {}, 200);
const nav = (page, section) => page.locator('[data-nav="' + section + '"]:visible').first().click();
const alert = page => page.locator('[role=alert]:visible').first().innerText();
const book = (account, id) => account.books.find(item => item.id === id);
const names = account => account.devices.map(device => device.name).sort();

async function signIn(page, deviceName, { signup = false, address = email, status } = {}) {
  if (signup) await page.locator('[data-signup]').click();
  const form = page.locator('form[data-auth]');
  await form.locator('[name=email]').fill(address);
  await form.locator('[name=password]').fill(password);
  await form.locator('[name=deviceName]').fill(deviceName);
  const response = await act(page, signup ? 'signup' : 'login',
    () => form.locator('button[type=submit]').click(), status);
  if (!status) await page.locator('[data-nav=library]:visible').first().waitFor();
  return response;
}

async function read(page, resume = false) {
  await nav(page, 'library');
  const opened = await act(page, 'open', () => page.locator('[data-open=book-1]').click());
  const { study, progress } = await opened.json();
  assert.equal(study.sample, true, 'Evidence capture is limited to approved marketing samples.');
  if (resume) assert.deepEqual(progress, { chapterId: 'field-trip', page: 1 });
  const image = page.locator('[data-study-page] img[data-ready=true]');
  await image.waitFor();
  const chapters = page.locator('[data-study-chapter]');
  if (!resume) {
    await act(page, 'progress', () => chapters.selectOption('1'));
    await image.waitFor();
    await act(page, 'progress', () => page.locator('[data-study-next]').click());
    await page.locator('[data-saved]').filter({ hasText: /saved/i }).waitFor();
    await image.waitFor();
  }
  assert.equal(await chapters.inputValue(), '1');
  const position = await page.locator('[data-study-page-number]').innerText();
  assert.match(position, /Page 2 of 3/i);
  assert.ok(await image.evaluate(node => node.complete && node.naturalWidth > 0));
  const { chapterId, page: index } = book(await me(page), 'book-1').progress;
  assert.deepEqual([chapterId, index], ['field-trip', 1]);
  return { chapterId, index, position, chapter: await chapters.locator('option:checked').innerText(),
    revision: study.revision };
}

async function runProof() {
  const first = await device();
  const pageData = { bookId: 'book-1', chapterId: 'cover', page: 0 };
  await request(first, 'open', { bookId: 'book-1' }, 401);
  await request(first, 'page', pageData, 401);
  const creation = await signIn(first, 'Laptop', { signup: true });
  const account = await me(first);
  assert.equal(account.sampleMode, true, 'This exercise requires an isolated sample deployment.');
  assert.equal(account.email, email);
  assert.equal(account.lifetime, false);
  assert.deepEqual(names(account), ['Laptop']);
  assert.equal(book(account, 'book-1').entitled, false);
  await request(first, 'open', { bookId: 'book-1' }, 403);
  await first.locator('[data-purchase]').waitFor();
  await record('01-account', { signup: creation.status(), signedOutOpen: 401, signedOutPage: 401,
    registered: names(account), bookOneBeforePurchase: 403 }, first);

  await act(first, 'purchase', () => first.locator('[data-purchase]').click());
  await first.locator('[data-open=book-1]').waitFor();
  const purchaser = await me(first);
  assert.equal(purchaser.lifetime, false);
  assert.equal(book(purchaser, 'book-1').entitled, true);
  assert.equal(book(purchaser, 'book-1').owned, true);
  assert.equal(book(purchaser, 'book-2').entitled, false);
  const denied = await request(first, 'open', { bookId: 'book-2' }, 403);
  const deniedPage = await request(first, 'page', { ...pageData, bookId: 'book-2' }, 403);
  await record('02-purchase-only', {
    owned: purchaser.books.filter(item => item.owned).map(item => item.id),
    club: purchaser.club, bookTwoAvailable: book(purchaser, 'book-2').available,
    bookTwoOpen: 403, bookTwoPage: 403, rejected: [denied.code, deniedPage.code],
    error: denied.error, pagePayloadDisclosed: false,
  }, first);

  const second = await device({ width: 390, height: 844 }, true);
  const phoneLogin = await signIn(second, 'Phone');
  const third = await device({ width: 820, height: 1100 }, true);
  const tabletLogin = await signIn(third, 'Tablet');
  const trio = await me(third);
  assert.equal(trio.id, account.id);
  assert.equal((await me(second)).id, account.id);
  assert.deepEqual(names(trio), ['Laptop', 'Phone', 'Tablet']);
  await nav(first, 'account');
  await first.locator('[data-device]').filter({ hasText: 'Tablet' }).waitFor();
  assert.equal(await first.locator('[data-device]').count(), 3);
  await record('03-three-devices', {
    registered: names(trio), phone: phoneLogin.status(), tablet: tabletLogin.status(),
  }, first);

  const fourth = await device();
  const refusal = await signIn(fourth, 'Spare', { status: 403 });
  assert.equal((await refusal.json()).code, 'device_limit');
  const message = await alert(fourth);
  assert.match(message, /(3|three)/i);
  assert.match(message, /device/i);
  await request(fourth, 'me', {}, 401);
  assert.deepEqual(names(await me(first)), names(trio));
  await record('04-fourth-refused', { login: 403, code: 'device_limit', message,
    sessionCheck: 401, registered: names(trio) }, fourth);

  const saved = await read(first);
  await record('05-saved', { device: 'Laptop', ...saved }, first);
  const resumed = await read(second, true);
  assert.deepEqual(resumed, saved);
  await record('06-resumed', { device: 'Phone', viewport: second.viewportSize(), ...resumed }, second);

  await nav(first, 'account');
  await first.locator('[data-device]').filter({ hasText: 'Tablet' }).locator('[data-remove]').click();
  await act(first, 'remove', () => first.locator('[data-confirm]').click());
  await request(third, 'me', {}, 401);
  await request(third, 'page', pageData, 401);
  assert.deepEqual(names(await me(first)), ['Laptop', 'Phone']);
  await fourth.reload();
  const replacement = await signIn(fourth, 'Spare');
  const updated = await me(fourth);
  assert.deepEqual(names(updated), ['Laptop', 'Phone', 'Spare']);
  await nav(fourth, 'account');
  await fourth.locator('[data-device]').filter({ hasText: 'Spare' }).waitFor();
  await record('07-replacement', { removed: 'Tablet', revokedSession: 401, revokedPage: 401,
    newLogin: replacement.status(), registered: names(updated) }, fourth);

  await nav(first, 'club');
  await first.locator('[data-issue]').click();
  await first.locator('[data-code]').filter({ hasText: /TEST-KK-/ }).waitFor();
  const code = (await first.locator('[data-code]').innerText()).trim();
  assert.ok(/^TEST-KK-[A-F0-9]+$/.test(code));
  secrets.push(code);
  async function redeem(page, status) {
    const form = page.locator('form[data-redeem]');
    await form.locator('[name=code]').fill(code);
    return act(page, 'redeem', () => form.locator('button[type=submit]').click(), status);
  }
  const grant = await redeem(first);
  await first.locator('[data-lifetime]').filter({ hasText: /lifetime/i }).first().waitFor();
  const member = await me(first);
  assert.equal(member.lifetime, true);
  assert.equal(member.club, 'Lifetime');
  assert.equal((await me(fourth)).lifetime, true);
  await record('08-lifetime', { redeemed: grant.status(), lifetimeBefore: false, lifetimeAfter: true,
    club: member.club, confirmedOnOtherDevice: true }, first);

  const other = await device();
  await signIn(other, 'Other family', { signup: true, address: 'other-' + run + '@example.test' });
  await nav(other, 'club');
  const reused = await redeem(other, 409);
  assert.equal((await reused.json()).code, 'code_used');
  assert.equal((await me(other)).lifetime, false);
  await record('09-replay-refused', { secondAccount: 409, code: 'code_used', lifetime: false,
    message: await alert(other) }, other);
  assert.deepEqual(errors, []);
}

try {
  await runProof();
  if (expected) assert.equal(await verifyRevision(), expected);
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.error = secrets.reduce((text, secret) => text.replaceAll(secret, '[redacted]'), error.message);
  report.stepAfter = report.checks.at(-1)?.check ?? 'start';
  report.viewport = active?.viewportSize();
  console.error(report.error);
  process.exitCode = 1;
} finally {
  report.ended = new Date().toISOString();
  await writeReport();
  await browser.close();
}
