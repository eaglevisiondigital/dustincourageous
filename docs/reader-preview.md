# Adventure Club reader preview

This branch prepares a standalone, synthetic Netlify Deploy Preview at its root. Keep the draft unmerged for DT’s firsthand review. The production build, customer accounts, Square and the live Club database stay separate. Each new preview deploy starts fresh, including registrations, purchases and redemptions.

## Try it

1. Select **Create a test account**. Use a unique address ending in `@example.test`, a new password of at least ten characters and a device name. Use test data only.
2. Choose **Try a Book One purchase**. This records a fixed simulated digital purchase with no charge. Open Book One, choose **Field trip day** from Contents, advance to page 2 and wait for **Saved**.
3. Sign in with the same address in two other browser profiles. Reopen the book to see the saved position. A fourth distinct browser profile is refused. Under **Account → My devices**, remove a registration and retry. Clearing site cookies counts as a new profile. Signing out keeps the slot.
4. The second cover stays locked for this purchaser. The API checks authorization on every open, page and position, even before looking up an unreleased edition. The proof script requests both a Book Two open and a page.
5. On a second test account with no purchase, open **Club → Create a test code**. Try redeeming it. Expect `403 purchase_required` and verify after signing back in that both books remain locked. Redeem that same code on the Book One purchaser's account. Check Lifetime on another signed-in profile. Retrying on that account keeps the same grant. Another purchaser receives `409 code_used`.
6. **Coloring** offers the four digital originals. Tap inside a shape or use the arrow keys and Space. White erases. Colors are local to the profile and account. [Compare the full sheets against PR #13](evidence/reader-spills/README.md) or [inspect the original diagonal-edge checks](evidence/reader-coloring/results.json).

## Three-device proof

The [hosted Chromium run](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/50071487458/job/154367867267) used the Netlify preview of PR #13 at `77c20db`. The six captures below use one test buyer with a simulated Book One purchase. Each browser profile counts as one device. The same walkthrough also runs on the isolated stacked build, with the served revision checked at both ends.

1. [Laptop, Phone and Tablet filled all three slots](evidence/reader-devices/03-three-devices.png). Signing out kept the device registered.
2. [Spare saw the refusal](evidence/reader-devices/04-fourth-refused.png). Login returned `403 device_limit`. Session, book open and page requests returned 401.
3. On Laptop, open **Account → My devices**. Choose **Remove** next to Tablet and [confirm Remove](evidence/reader-devices/06a-remove-tablet.png). [Two slots remained in use](evidence/reader-devices/06b-slot-freed.png). Tablet immediately lost session, open and page access.
4. [Spare signed in successfully](evidence/reader-devices/07-replacement.png) and [resumed Field trip day, page 2 of 3](evidence/reader-devices/07a-replacement-reader.png).

The buyer saw this exact message on Spare.

> This account already has 3 devices. On a registered device, open My devices and remove one before signing in here.

## What this exercises

The reader adapts the reader-only path from [Partner Platform PR 208](https://github.com/eaglevisiondigital/championlife/blob/a75ca6f4f66b1f98ebfa4c362de164ce057e1aa2/assets/js/partner-book-study.js) with its chapter selector, chapter boundaries, per-chapter position, queued saves and retry. It replaces manuscript paragraphs with protected image rendering. The sharing and workbook features are excluded. The hero, activity artwork and digital sheets come from the [approved Club branch](https://github.com/eaglevisiondigital/dustincourageous/tree/e3eae4809fcd38f3c2d93047b9bf5b14068c307f/club-app/public). Covers, shield and eight marketing samples are from the existing Dustin website.

The reader currently shows eight selections. The complete interior remains pending. The source record points to a private package in another conversation. Confirm the newer corrected source checksum before importing. No final interior, private manifest, customer data, or batch 1 codes are in the checkout. The tests use synthetic WebP fixtures to exercise the 40-image shape and a second book, and a synthetic batch of 1,000 unique digests. Nothing in that test certifies the original artwork or codes.

The reader preview and its coloring fix branch build this dedicated static directory. The server uses a deploy-scoped store for disposable test identities. Slots use immutable conditional claims. Sessions and long-lived device registrations use separate random HttpOnly cookies. Browser profiles are the device boundary. Access controls cannot prevent screenshots or deliberate copying of rendered pixels. Pages are delivered inline, individually, with private no-store headers. There is no book download, permanent page URL or offline copy.

The monthly SKU and prices come from `shared/club-membership-tiers.json`. Each title's monthly eligibility and the free-tier launch flag are in `shared/reader-catalog.json`. Both listed titles currently include all three paid tiers because no exclusions were specified. A current year commitment includes every title. Lifetime is treated as full Club access. Release availability remains independent. Server-side fulfillment input is keyed by account ID under `private/grants/`, with a `purchases` array of digital book IDs and an optional `membership` object with `sku`, `active`, `until` (Unix milliseconds), and `commitment` (`month` or `year`). Physical purchases grant no digital rights. These are preview policies, with no live billing, receipt synchronization or production identity linkage.

Lifetime requires a digital title in the signed-in account's stored `purchases` array. The sample purchase writes to `test/grants/<accountId>`. Private previews use only `private/grants/<accountId>`. A membership alone does not qualify. The server checks eligibility before reserving a code or writing a receipt. Signup with a code is rejected before account creation.

## Verification

Run `npm ci`, `npm test`, `npm run reader:build` and `npm run reader:serve`. For the browser proof install Playwright 1.56.1 without saving it, then run the command below with Chromium installed. The hosted run also sets `READER_COMMIT` to require the exact preview revision before and after testing.

```sh
READER_PREVIEW_URL=http://127.0.0.1:8273 READER_CHROMIUM=/usr/bin/chromium npm run reader:proof
```

[Coloring test method and hosted rerun](../scripts/reader-coloring/README.md)
### Private preview import

Use a fresh, access-controlled staging store. Keep all manifests, artwork, hashes and credentials outside the repository and public build. The offline function in `scripts/reader-server/import.mjs` has no HTTP route or service credentials.

```js
await importReader({
  store,
  editions: [{ directory, manifestSha256 }],
  codeHashes
})
```

The adapter supplies strongly consistent `get`, `set` and `setJSON` with atomic `onlyIfNew` writes. Supply the trusted SHA-256 of each approved `manifest.json` independently. Each private directory holds that file and its numbered WebPs.

- The manifest includes `approved: true`, `bookId`, `revision`, `sourceSha256` and ordered `chapters`. Each chapter supplies a unique `id`, `title` and ordered `pages`. Each page supplies `file`, `sourcePage`, `sha256` and reviewed `alt`. Use alphanumeric identifiers with hyphens or underscores and lowercase hexadecimal hashes.
- Book One uses `book-1` and the [recorded v04 master](https://github.com/eaglevisiondigital/dustincourageous/blob/e3eae4809fcd38f3c2d93047b9bf5b14068c307f/docs/book1/DIGITAL_EDITION_V04_SOURCE_PREPARATION.md). The front cover is `0001.webp` with `sourcePage: null`. Files `0002.webp` through `0040.webp` map to interior pages 1–39. The importer checks the declared source digest against that record and verifies each WebP against the reviewed manifest. It never uploads the print PDF.
- To include Book Two, add its `book-2` directory and manifest checksum to the same import in a fresh preview. The same cover and interior numbering applies to its own page count.
- Omit `codeHashes` if unavailable. Otherwise supply exactly 1,000 unique lowercase SHA-256 digests of UTF-8 `code.trim().toUpperCase()` from the trusted batch custodian. Keep plaintext codes out of the importer. Use synthetic data for rehearsal. Redemption state belongs to this preview only.

The importer reads back every distinct stored image before creating `private/active` once. Failed staging leaves any partial blobs inaccessible through the reader. Retrying checks them again. Private mode rejects sample sessions, test purchases and demo code issuance. Validate locally with `node --test scripts/reader-server/import.test.mjs`.
