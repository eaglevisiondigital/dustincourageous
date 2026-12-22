// Exercise the real preview UI and API in independent Chromium cookie jars.
// Only test identities are used. Do not save traces, request bodies, cookies or book files.
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { reviewScreens } from './reader-review.mjs';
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
  account: email, fixture: 'Simulated Book One purchases and a single-use staging code',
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
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile,
    deviceScaleFactor: mobile ? (viewport.width < 600 ? 3 : 2) : 1 });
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
    if (status === 403 && ['open', 'page'].includes(action)) assert.equal(data.code, 'book_locked');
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

async function signOut(page) {
  await nav(page, 'account');
  const response = await act(page, 'logout', () => page.locator('[data-logout]').click());
  await page.locator('form[data-auth]').waitFor();
  await request(page, 'me', {}, 401);
  return response.status();
}

async function openBook(page) {
  await nav(page, 'library');
  const opened = await act(page, 'open', () => page.locator('[data-open=book-1]').click());
  const { study, progress } = await opened.json();
  assert.equal(study.sample, true, 'Evidence capture is limited to approved marketing samples.');
  const image = page.locator('[data-study-page] img[data-ready=true]');
  await image.waitFor();
  assert.ok(await image.evaluate(node => node.complete && node.naturalWidth > 0));
  return { study, progress, image };
}

async function read(page, resume = false) {
  const { study, progress, image } = await openBook(page);
  if (resume) assert.deepEqual(progress, { chapterId: 'field-trip', page: 1 });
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

async function colorSheet(page, capture) {
  await nav(page, 'coloring');
  await page.locator('[data-sheet="1"]').click();
  const canvas = page.locator('canvas');
  const status = page.getByRole('status');
  await status.filter({ hasText: 'Choose a color' }).waitFor();

  // Use the hair seed from the pixel regression and a point outside the hair.
  const points = [[662, 295], [1000, 100]];
  const pixels = () => canvas.evaluate((node, points) => points.map(([x, y]) =>
    Array.from(node.getContext('2d').getImageData(x, y, 1, 1).data)), points);
  const before = await pixels();
  assert.deepEqual(before[0], [255, 255, 255, 255]);
  if (capture) await capture('coloring-blank', '.studio');
  else await record('coloring-before', { sheet: 1, painter: 'Lifetime member' }, page);

  await page.locator('[data-color="#A36C43"]').click();
  const size = await canvas.boundingBox();
  assert.ok(size);
  await canvas.click({ position: { x: size.width * 662.5 / 1426, y: size.height * 295.5 / 1102 } });
  await status.filter({ hasText: 'Saved in this browser' }).waitFor();
  const after = await pixels();
  assert.deepEqual(after[0], [163, 108, 67, 255]);
  assert.deepEqual(after[1], before[1]);
  if (capture) await capture('coloring-filled', '.studio');
  else await record('coloring-after', { sheet: 1, hairFilled: true, outsidePixelUnchanged: true }, page);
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

  const otherAddress = 'other-' + run + '@example.test';
  const other = await device();
  await signIn(other, 'Other family', { signup: true, address: otherAddress });
  const nonbuyer = await me(other);
  assert.notEqual(nonbuyer.id, purchaser.id);
  assert.equal(nonbuyer.lifetime, false);
  assert.equal(nonbuyer.club, 'No membership');
  assert.ok(nonbuyer.books.every(item => !item.owned && !item.entitled));
  await request(other, 'open', { bookId: 'book-1' }, 403);
  await request(other, 'page', pageData, 403);
  assert.equal(await other.locator('[data-open=book-1]').count(), 0);
  await record('purchase-isolated', { owned: [], buyerOwned: ['book-1'], bookOneOpen: 403,
    bookOnePage: 403, pagePayloadDisclosed: false }, other);

  const second = await device({ width: 390, height: 844 }, true);
  const phoneLogin = await signIn(second, 'Phone');
  const third = await device({ width: 820, height: 1100 }, true);
  const tabletLogin = await signIn(third, 'Tablet');
  const trio = await me(third);
  assert.equal(trio.id, account.id);
  assert.equal(book(trio, 'book-1').owned, true);
  assert.equal((await me(second)).id, account.id);
  assert.deepEqual(names(trio), ['Laptop', 'Phone', 'Tablet']);
  await nav(first, 'account');
  await first.locator('[data-device]').filter({ hasText: 'Tablet' }).waitFor();
  await first.getByText('3 of 3', { exact: true }).waitFor();
  assert.equal(await first.locator('[data-device]').count(), 3);
  await record('03-three-devices', {
    registered: names(trio), laptop: creation.status(), phone: phoneLogin.status(),
    tablet: tabletLogin.status(), ownedBookOne: true,
  }, first);

  const saved = await read(first);
  await record('05-saved', { device: 'Laptop', ...saved }, first);
  const tabletOpened = await read(third, true);
  assert.deepEqual(tabletOpened, saved);
  await record('tablet-reader', { device: 'Tablet', viewport: third.viewportSize(), ...tabletOpened }, third);
  const phoneOpened = await read(second, true);
  assert.deepEqual(phoneOpened, saved);
  await record('phone-reader', { device: 'Phone', viewport: second.viewportSize(), ...phoneOpened }, second);

  if (!local && report.commit === '77c20db5093504c593425e6260263c59e10d2fe5') {
    await reviewScreens({phone:second, tablet:third, commit:report.commit, output, nav, coloring:false});
  }

  const fourth = await device();
  const refusal = await signIn(fourth, 'Spare', { status: 403 });
  const message = await alert(fourth);
  assert.equal(message, 'This account already has 3 devices. On a registered device, open My devices and remove one before signing in here.');
  assert.deepEqual(await refusal.json(), { code: 'device_limit', error: message });
  const protectedPage = { bookId: 'book-1', chapterId: saved.chapterId, page: saved.index, revision: saved.revision };
  await request(fourth, 'me', {}, 401);
  await request(fourth, 'open', { bookId: 'book-1' }, 401);
  await request(fourth, 'page', protectedPage, 401);
  assert.deepEqual(names(await me(first)), names(trio));
  await record('04-fourth-refused', { device: 'Spare', login: refusal.status(), code: 'device_limit',
    message, sessionCheck: 401, bookOneOpen: 401, bookOnePage: 401, registered: names(trio) }, fourth);

  const logout = await signOut(first);
  const afterLogout = names(await me(second));
  assert.deepEqual(afterLogout, names(trio));
  const login = await signIn(first, 'Laptop');
  assert.deepEqual(names(await me(first)), names(trio));
  const resumed = await read(first, true);
  assert.deepEqual(resumed, saved);
  await record('06-resumed', { device: 'Laptop', logout, signedOutSession: 401, login: login.status(),
    registeredAfterLogout: afterLogout, ...resumed }, first);

  await nav(first, 'account');
  await first.locator('[data-device]').filter({ hasText: 'Tablet' }).locator('[data-remove]').click();
  const dialog = first.getByRole('dialog');
  await dialog.getByText('Remove Tablet?', { exact: true }).waitFor();
  await record('06a-remove-tablet', { device: 'Laptop', removing: 'Tablet' }, first);
  const removal = await act(first, 'remove', () => dialog.locator('[data-confirm]').click());
  await first.getByText('2 of 3', { exact: true }).waitFor();
  assert.equal(await first.locator('[data-device]').count(), 2);
  await request(third, 'me', {}, 401);
  await request(third, 'open', { bookId: 'book-1' }, 401);
  await request(third, 'page', protectedPage, 401);
  const remaining = names(await me(first));
  assert.deepEqual(remaining, ['Laptop', 'Phone']);
  await record('06b-slot-freed', { removed: 'Tablet', remove: removal.status(), registered: remaining,
    revokedSession: 401, revokedOpen: 401, revokedPage: 401 }, first);
  await fourth.reload();
  const replacement = await signIn(fourth, 'Spare');
  const updated = await me(fourth);
  assert.equal(updated.id, account.id);
  assert.equal(book(updated, 'book-1').owned, true);
  assert.deepEqual(names(updated), ['Laptop', 'Phone', 'Spare']);
  await nav(fourth, 'account');
  await fourth.locator('[data-device]').filter({ hasText: 'Spare' }).waitFor();
  await fourth.getByText('3 of 3', { exact: true }).waitFor();
  await record('07-replacement', { removed: 'Tablet', revokedSession: 401, revokedPage: 401,
    newLogin: replacement.status(), registered: names(updated) }, fourth);
  const spareOpened = await read(fourth, true);
  assert.deepEqual(spareOpened, saved);
  await record('07a-replacement-reader', { device: 'Spare', ownedBookOne: true, ...spareOpened }, fourth);

  await nav(other, 'club');
  await other.locator('[data-issue]').click();
  await other.locator('[data-code]').filter({ hasText: /TEST-KK-/ }).waitFor();
  const code = (await other.locator('[data-code]').innerText()).trim();
  assert.ok(/^TEST-KK-[A-F0-9]+$/.test(code));
  secrets.push(code);
  async function redeem(page, status) {
    const form = page.locator('form[data-redeem]');
    await form.locator('[name=code]').fill(code);
    return act(page, 'redeem', () => form.locator('button[type=submit]').click(), status);
  }
  const rejected = await redeem(other, 403);
  const failure = await rejected.json();
  assert.deepEqual(Object.keys(failure).sort(), ['code', 'error']);
  assert.equal(failure.code, 'purchase_required');
  assert.equal(await alert(other), failure.error);
  assert.deepEqual(await me(other), nonbuyer);
  await record('no-purchase-refused', { status: rejected.status(), code: failure.code,
    owned: [], lifetime: false, entitled: [], accountUnchanged: true }, other);
  await signOut(other);
  await signIn(other, 'Other family', { address: otherAddress });
  assert.deepEqual(await me(other), nonbuyer);
  await request(other, 'open', { bookId: 'book-1' }, 403);
  await request(other, 'page', pageData, 403);
  await record('no-purchase-recheck', { afterSignIn: true, lifetime: false, club: nonbuyer.club,
    entitled: [], bookOneOpen: 403, bookOnePage: 403 }, other);

  // A stale signup client cannot spend the unused code or create a partial account.
  await third.reload();
  const replayAddress = 'replay-' + run + '@example.test';
  const signup = await request(third, 'signup', { email: replayAddress, password, code }, 403);
  assert.equal(signup.code, 'purchase_required');
  await request(third, 'me', {}, 401);
  await signIn(third, 'Second buyer', { signup: true, address: replayAddress });
  await act(third, 'purchase', () => third.locator('[data-purchase]').click());
  const replayBuyer = await me(third);
  assert.notEqual(replayBuyer.id, purchaser.id);
  assert.equal(book(replayBuyer, 'book-1').owned, true);
  assert.equal(replayBuyer.lifetime, false);
  await record('signup-code-refused', { status: 403, code: signup.code, sessionCheck: 401,
    sameAddressSignupWithoutCode: true });

  // Use the very same code on the original purchaser. Both refusals left it unspent.
  await nav(first, 'club');
  const grant = await redeem(first, 200);
  await first.locator('[data-lifetime]').filter({ hasText: /lifetime/i }).first().waitFor();
  const member = await me(first);
  assert.equal(member.lifetime, true);
  assert.equal(member.club, 'Lifetime');
  assert.equal(book(member, 'book-1').owned, true);
  assert.equal(book(member, 'book-2').owned, false);
  assert.equal(book(member, 'book-2').entitled, true);
  assert.match(await first.getByText(/nothing to renew/i).innerText(), /lifetime/i);
  assert.equal(await first.getByText('No charges or subscriptions in this preview.').count(), 1);
  assert.deepEqual(await request(first, 'redeem', { code }, 200), member);
  assert.equal((await me(second)).lifetime, true);
  await signOut(first);
  await signIn(first, 'Laptop');
  assert.deepEqual(await me(first), member);
  await nav(first, 'club');
  await first.locator('[data-lifetime]').waitFor();
  await record('08-lifetime', { redeemed: grant.status(), lifetimeBefore: false, lifetimeAfter: true,
    sameCodeAfterRefusals: true, retry: 200, retryUnchanged: true, confirmedOnPhone: true,
    club: member.club, confirmedAfterSignIn: true, ownedBookOne: true, bookTwoIncluded: true,
    charge: 'none (preview)' }, first);
  await openBook(first);
  await record('lifetime-reader', { ownedBookOne: true, memberOpenedBookOne: true }, first);

  await nav(third, 'club');
  const reused = await redeem(third, 409);
  assert.equal((await reused.json()).code, 'code_used');
  assert.deepEqual(await me(third), replayBuyer);
  assert.deepEqual(await me(other), nonbuyer);
  await record('09-replay-refused', { secondAccount: 409, code: 'code_used', ownedBookOne: true,
    lifetime: false, nonbuyerStillUnchanged: true, message: await alert(third) }, third);

  await colorSheet(first);
  assert.deepEqual(errors, []);
}

try {
  if (local && expected && process.env.VERIFIED_COLORING_COMMIT === report.commit) {
    // The exhaustive Chromium test starts this second pass only on success.
    const phone = await device({width:390, height:844}, true);
    const tablet = await device({width:820, height:1100}, true);
    await signIn(phone, 'Phone', {signup:true});
    await signIn(tablet, 'Tablet');
    await reviewScreens({phone, tablet, commit:report.commit, output, nav, colorSheet, coloring:true});
    assert.deepEqual(errors, []);
  } else {
    await runProof();
  }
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
