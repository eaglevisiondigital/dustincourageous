# Club reader and registered browsers

**Draft only.** The Club uses its own adult login, active household and selected child. The standalone reader preview uses disposable identities and simulated grants. None transfer to the Club.

## Access and removal

In Family Hub, choose a child, then **Digital Reading Places** and **Reader devices**. Register this browser with Family Hub unlocked. The signed-in adult can register up to three browser profiles across their account. Signing out keeps the registration. A returning browser can resume its registration after signing out. If the old login is still active, unlock Family Hub and open Reader devices to confirm the new login. A new browser needs the Family Hub unlock and an available slot. To remove a device, use a registered browser, select the device by number and added date, then confirm. Removing a registration prevents new reads and saves from that session. It leaves purchased titles and saved places intact.

The proposal stores a random browser key locally and its account-specific digest privately. Each manifest, page and save must match both the browser key and the current Auth session. The account, guardian authority, active child, reviewed release and household access are checked on the server. The Edge function accepts a page number and edition, resolves the file from the authorized manifest, then returns one image with private, no-store caching. Family browsers have no direct Storage SELECT or URL signing capability under this proposal. The editorial review path remains available. This protects account access and private links. It cannot recall displayed bytes or prevent screen capture or deliberate copying.

Clearing browser data can strand a slot. Before launch, decide how support may verify a guardian if all three browsers are lost. A browser profile is the web equivalent of one device. No hardware fingerprint or child device name is collected.

## Isolated verification

Use only an empty native recovery database with the repository seed, the isolated mode setting and no Auth sessions table. Run the following in a single local connection. The first file starts a transaction and supplies the synthetic Auth session table. The final file rolls the transaction back.

```sh
cat docs/launch-dec28/reader-test-setup.sql docs/launch-dec28/reader.sql docs/launch-dec28/reader-test.sql |
  PGOPTIONS="-c dc.recovery_mode=isolated" psql -X -v ON_ERROR_STOP=1 -h /tmp/dc-recovery-reader -p 55439 -U postgres -d reader -q
```

The native PostgreSQL 17.12 run exercised the authenticated role with two synthetic titles, the fourth-browser limit, PIN checks, removal, replacement, saved page recovery, session changes, separate purchases, revocation and direct Storage denial. An additional Chromium run used the React components and Supabase client against a loopback adapter with synthetic sessions and image bytes at 1366, 390, 375 and 320 px. Three of five concurrent registration requests obtained slots. The browser run confirmed a replacement browser resumed page 2. Run `npm test` in `club-app` for the client and page-resolution tests.

## Required before a live claim

1. Review the SQL separately. It is outside migration history and depends on the current Auth session schema. Keep the client, SQL and `reader-page` Edge function together when testing a candidate. An unmatched backend fails closed. Never run the fixture files on a hosted database.
2. Verify actual Auth session rotation, PIN expiry, cross-family denial, private Storage, CORS and browser removal over HTTP. Check both the Bookshelf and Read Together. If a deployment fails, keep the reader closed while correcting the affected layer. Do not restore client Storage access as a fallback.
3. Confirm individual digital purchase grants, year access, lapse and revocation with verified transactions. Use the reviewed private editions, original page order, accessible descriptions and human approvals. Check every page of both titles inside a buyer login. No complete editions or release approvals are in this change.
