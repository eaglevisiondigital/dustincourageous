# Round 7 handoff 4 · Club Membership & Settings

Repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`. The Club base was draft PR #2 source `handoff/02-club-merge-readiness` at `0ba9e43d8a450eb2eb6652d320f94db7c23bed47`. The code and runner fix is `60a566c431228c0d1d306751ca1bcc09b5bc77f1` on `round7/r7-4`.

## Round 6 state and reproduction

The separate task transcript `6b0c7259` was unavailable here. The Round 6 bundle records R6-6 passing 14 SQL suites and then failing at the Auth/PostgREST invocation. The R6-6 launch record at `df61edb` links to a separate R6-2 pass. R6-2 documents that the exact `npx --yes supabase@2.118.0 status` call failed and was replaced with a temporary shim to reach the preinstalled pinned executable.

I ran the existing HTTP runner on the PR #2 source revision. The first subprocess exited before any HTTP assertion or post-HTTP catalog comparison.

```text
subprocess.CalledProcessError: Command '['npx', '--yes', 'supabase@2.118.0', 'status', '--workdir', '/workspace/work/r7-4/supabase/recovery/local', '--output', 'json']' returned non-zero exit status 1.
```

The underlying invocation in this workspace initially reported `npm error enoent Invalid response body while trying to fetch https://registry.npmjs.org/supabase: ENOENT: no such file or directory, mkdir '/home/agent/.npm/_cacache'`. With a writable npm cache, the CLI itself reported `EROFS: read-only file system, mkdir '/home/agent/.supabase'`. The new runner uses `supabase status` on PATH, the same official pinned executable as the startup step in CI. Local execution uses a writable scratch `SUPABASE_HOME` for the CLI's state. The local API check still requires the exact disposable loopback API.

## Family Settings display

Before the change, `FamilySettings.tsx` queried active `membership_plans` and offered a generic `premium` preview card with pricing marked pending. The Store draft at `d44f29f` hardcoded the three options in `scripts/store-functions/store-preview/store.mjs` and formatted them in `scripts/store-preview/store.mjs`.

The Family Settings section now renders the shared catalog source `shared/club-membership-tiers.json`. Its SHA-256 is `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. The shared file is applied to the Store line by the Store owner. The active household plan and entitlements still come from the subscription and its actual access grants.

| Store option | Family Settings monthly display |
| --- | --- |
| Child | $9.99 / month |
| Family | $19.99 / month |
| Ministry or homeschool | $49.00 / month |

Chromium opened the actual local app with a synthetic signed-in parent response fixture and used the parent Membership & Settings tab. Both viewport checks asserted all three exact labels and prices, the closed enrollment notice, the exact selling entity and the absence of enrollment controls. The screenshots show the panel as rendered at each viewport.

- [Desktop, 1440 × 1000](membership-tiers-desktop.jpg)
- [Phone, 390 × 844](membership-tiers-phone.jpg)
- [Executed browser assertions](browser.log)

## Club app verification

The app typechecked and built. The complete Club suite on `60a566c` passed, including household settings and the Family Hub template checks.

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
```

[Executed Club checks](club-checks.log)
