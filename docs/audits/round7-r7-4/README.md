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

The Family Settings section now renders the shared catalog source `shared/club-membership-tiers.json`. Its SHA-256 is `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`. The Store owner applied the same file at `9aa30f46883c246e3e45f574a2faff54dadef01c`. I verified the digest from the GitHub ref and executed an import of the Store catalog to compare its names, cents and recurrence with the rendered Family Settings cards. The active household plan and entitlements still come from the subscription and its actual access grants.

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

## End-to-end restore

GitHub Actions recovery job 141470398391 checked out merge ref `be90cd8`, which contains draft PR #2 head `ed055d728c6b6dfd663da86e07d19f35f9f581ad` and this handoff's runner fix. It started the isolated platform, ran all 14 SQL suites and three concurrency checks, ran the Auth/PostgREST runner through the previously failing status lookup, verified the catalog after HTTP fixtures, and stopped the isolated stack.

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

- [Executed recovery output](hosted-recovery.log)
- [GitHub Actions recovery job](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46302513517/job/141470398391)

A second execution on the R7-4 worktree used the official 2.118.0 release and the same pinned images. The managed environment's Docker client initially injected a proxy into service health checks. Auth and Storage probed through the proxy and returned `wget: server returned error: HTTP/1.1 403 Forbidden`. The CLI stopped that first local stack while it was running the concurrency tests. For the successful repeat, a scratch `DOCKER_CONFIG` omitted proxy injection and scratch `SUPABASE_HOME` held local CLI state. The CLI automatically fetched the same pinned images from Supabase's official GHCR location after the ECR registry returned HTTP 403.

The repeat passed all 14 SQL suites, three concurrency checks, 94 Auth/PostgREST checks and the post-HTTP catalog comparison. The isolated containers were stopped.

[Executed local recovery output](local-recovery.log)
