# Round 8 Club draft and Book One checkpoint

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Starting state

Read the Round 7 task extract for `6b0c7ee5` supplied in the Round 8 brief, the [R8-1 GitHub foundation](https://github.com/eaglevisiondigital/dustincourageous/blob/b06b33d46fb909a821040c2ab3d352b2a6a248af/docs/launch/2026-11-29-round8-r7-foundation.md), and the GitHub branch contents. An independent copy of the earlier task transcript was unavailable.

Draft PR #2 was at `ed055d728c6b6dfd663da86e07d19f35f9f581ad`. The overflow fix from R6-5 landed there as `ad2a8c1`, with companion activity shield treatment `d58e6e8`. R7-3's branch record already contained a 390px count of 38 observations and zero document overflow. The David brief exists at [docs/audits/round6-r6-2/DAVID_TEST.md](../round6-r6-2/DAVID_TEST.md), last changed by `0ba9e43d8a450eb2eb6652d320f94db7c23bed47`. The Round 8 read-back command was `git show ed055d7:docs/audits/round6-r6-2/DAVID_TEST.md`. It provides PR #2’s matching Netlify Deploy Preview or the exact local PR checkout, adult sign-in, Sally and Kid View, the five approved kid surfaces, both navy games, Family Hub and PIN re-entry, and one-line pass/note reporting. A direct shell request to the hosted alias returned `curl: (56) CONNECT tunnel failed, response 403`. The brief asks David to match the deploy SHA in his signed-in session and provides a checkout fallback.

The reconciled R7-4 head was `6f2f59e7a175cd71dc9fea37f6a0782b1fa96283`. Both Family Settings and recovery fixes are present from `60a566c431228c0d1d306751ca1bcc09b5bc77f1` there and `bf67ec2f371fb2ef013643e1f8f218b215fe13db` on PR #2. The recovery runner uses the same pinned CLI already installed for `supabase start` rather than invoking npm again for the status lookup. Git diff confirmed identical Family Settings, shared catalog, recovery and test sources at the two heads.

The checkpoint inherited from `93a572489ca6173c8c4ae00c0f7eddeda729be5d` contained the confirmation fields and stock flag, empty Q2 slots and the gift-box and merchant slip rules.

## Draft verification

Node 24.22.3 ran the CI build job equivalents locally on `ed055d7`. Its existing [GitHub Actions run](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46302513517) was also reported completed and successful by GitHub. The local build equivalent ran independently in this round.

```text
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
✓ built in 458ms
Edge Function syntax check exited 0
```

The [test output](test.log) and [build output](build.log) include Vite’s chunk-size advisory. The Chromium harness used the built-in fixture from R6-5 for a synthetic household, child, progress and sessions. It exercised the normal browser navigation, both games on navy and tier cards. [Harness](capture.mjs) · [Executed browser output](browser.log)

```text
desktop: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-320: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-390: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
phone-430: 38 measured, 0 document overflow, 0 uncaught browser errors, 0 console errors
```

[320px Home](screenshots/phone-320-kid-home.jpg) · [390px Home](screenshots/phone-390-kid-home.jpg) · [430px Home](screenshots/phone-430-kid-home.jpg) · [Desktop Scramble](screenshots/desktop-game-scramble.jpg) · [390px Scramble](screenshots/phone-390-game-scramble.jpg) · [Desktop Puzzle](screenshots/desktop-game-puzzle.jpg) · [390px Puzzle](screenshots/phone-390-game-puzzle.jpg)

Official `@netlify/config@25.7.0` resolved both Club configs. It ran both production guards and got `[0,1]` for the ignore and build command statuses. Both preview contexts resolve `club-app/dist` and the SPA rewrite. Main’s production resolution publishes the repo root with `node scripts/social-preview.cjs`. The Netlify API confirmed `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8` on the live marketing deploy. [Executed resolver output](netlify.log) · [Production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe)

## Membership display

The Store runtime catalog from `9aa30f46883c246e3e45f574a2faff54dadef01c` matched all three entries in the Club’s `shared/club-membership-tiers.json` by deep equality. The SHA-256 of the shared source on each line is `8dabea2fe220203d9d2bc42b9aa1eea6bca44781746a83055c2bf6ab494d0841`.

```text
PASS Store runtime catalog equals Family Settings source for all 3 tiers
[{"sku":"CLUB-CHILD","option":"Child","cents":999,"interval":"month"},{"sku":"CLUB-FAMILY","option":"Family","cents":1999,"interval":"month"},{"sku":"CLUB-MINISTRY","option":"Ministry or homeschool","cents":4900,"interval":"month"}]
desktop PASS Family Settings | Child | $9.99 / month
desktop PASS Family Settings | Family | $19.99 / month
desktop PASS Family Settings | Ministry or homeschool | $49.00 / month
phone-390 PASS Family Settings | Child | $9.99 / month
phone-390 PASS Family Settings | Family | $19.99 / month
phone-390 PASS Family Settings | Ministry or homeschool | $49.00 / month
```

Each viewport asserted the closed paid enrollment message, the seller Dustin Courageous LLC, DBA Dustin Courageous, and the absence of enrollment controls in the paid tier card. [Desktop Family Settings](screenshots/desktop-membership-tiers.jpg) · [390px Family Settings](screenshots/phone-390-membership-tiers.jpg)

## Isolated Club restore

Round 8 reran the Club restore from the reconciled `6f2f59e` checkout using Supabase CLI 2.118.0 on PATH. The default CLI state path produced `EROFS: read-only file system, mkdir '/home/agent/.supabase'`. Setting `SUPABASE_HOME` to a writable scratch directory resolved it, with a scratch `DOCKER_CONFIG` to avoid proxy injection into container health probes. The default public ECR registry returned `Error response from daemon: Get "https://public.ecr.aws/v2/": Forbidden`; the CLI fetched the same pinned images from the official GHCR mirror. No further runner code change was needed.

Executed `python3 supabase/recovery/generate.py` and `git diff --exit-code -- supabase/recovery/bootstrap.sql`, then `supabase start --workdir supabase/recovery/local --exclude studio,postgres-meta,realtime,imgproxy,mailpit,edge-runtime,logflare,vector,supavisor`. The generator printed `Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5`. The bootstrap had no diff.

The next commands ran in sequence against the disposable stack:

```sh
python3 supabase/recovery/run.py --supabase --port 55432
python3 supabase/tests/client_http_regression.py
python3 supabase/recovery/run.py --supabase --port 55432 --verify-only
supabase stop --workdir supabase/recovery/local --no-backup
```

```text
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
{"project_id_filter":"dc-recovery-isolated","backup":false,"message":"Stopped supabase local development setup."}
```

[Executed Round 8 restore assertions](restore.log) · [GitHub recovery job on PR #2](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46302513517/job/141470398391)

## Book One checkpoint

The [armed checkpoint](../../launch/2026-11-29-round7-book-one-checkpoint.md) was committed at `18da2eeabbb06a7bf66c889a607ac0a4bf996699`. It has named fields for the confirmation source, timestamp received, physical count and evidence filing location. December 3 at 11:59 p.m. Central is the flag deadline. An unconfirmed or shortfall flag gates inventory claims and fulfillment promises. Checkout activation follows the separate merchant and gateway sequence. `STORE_GIFT_BOX_SHIPPING_PER_BOX_CENTS` stays unset and holds the gift-box shipping quote. The book rate never applies to the gift box. If merchant and VAR setup slips past Wednesday, December 2, the week's other work ships and live payment activation carries forward.

## PR #2 hold

The candidate remains an open draft at `ed055d7`. David’s signed-in desktop and phone test, followed by David’s explicit merge word, are the only PR #2 approval steps.
