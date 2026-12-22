# Round 6 Club merge readiness

Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`.

## Candidate and Round 5 record

The bundle quotes the R5-2 finish state as OPEN with unverified tests. The separate Codex task transcript `6b0c6acc` was unavailable here. The repository does establish that `origin/round5/r5-2` and PR #2 were both at `4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a`, and the commit introduced [the Round 5 brief](../round5-r5-2/DAVID_TEST.md). That brief pinned its local walkthrough to `dc98b4c`, its parent. A fresh runtime-scoped diff confirmed that the Round 5 commit changed only documentation and evidence. The [updated brief](DAVID_TEST.md) tracks the actual draft PR head, provides its fallback checkout command, and gives David the one-line pass/note format for each required surface.

[Draft PR #2](https://github.com/eaglevisiondigital/dustincourageous/pull/2) was open, unmerged, draft, and mergeable on lookup. Its source was `handoff/02-club-merge-readiness` at `4d19f1a`. Its base was `build/adventure-club-app` at `29301138b40644a9f38973048834c656b497b1a9`. The local merge calculation produced the candidate tree exactly:

```text
$ git merge-tree --write-tree origin/build/adventure-club-app 4d19f1a
f23cf72194b64eb15d30f3ae5cec28f38a5938f2
$ git rev-parse '4d19f1a^{tree}'
f23cf72194b64eb15d30f3ae5cec28f38a5938f2
```

## Branch contents and rulings

| Item | State on PR #2 |
| --- | --- |
| Club preparation and production guard | Verified ancestors `64c60d3`, `65f54bb`, `1901cf9`. |
| Family, Kid View and activity template work | Verified ancestors `6e545aa`, `d64e75c`, `0681f46`, `fa91223`, `ad6bdd3`. |
| Navy practice games | Verified ancestors `c7d712c` (both navy panels), `810f9d6` (game containment) and `dddf913` (shield contrast). Visual records `af13f9b`, `f39e9ce`, `1dda33d` are ancestors. The side-branch SHA `4e6c73a` is outside the ancestry. [R6-1](https://github.com/eaglevisiondigital/dustincourageous/blob/9ccef0f41898746529d8bd76cd14c3d3200e587a/docs/audits/round6-r6-1/README.md) captured both opened game panels on navy at 1440 and 390px and closed TLC 1–4. |
| Returns policy | The Store Preview application commit `37aa25f` is outside Club ancestry. R6-1 found four standalone Store Preview inventory locations absent from the Club tree and the equivalent implementation `08ce75f` present on PR #3. The authenticated Family Store and marketing policy are separate routes. |
| Round 4 and Round 5 readiness | Verified ancestors `dc98b4c` and `4d19f1a`. |
| Separate template uniformity fixes | The Round 5 shared shell fixes `c992e44` and `a1a330c` are outside PR #2 ancestry. R6-5 reproduced the 390px overflow on this head: `38 measured, 16 document overflow, 0 uncaught browser errors, 0 console errors`. Template patches `471d3ff` and `d99e09c` remain on [the separate R6-5 branch](https://github.com/eaglevisiondigital/dustincourageous/tree/round6/r6-5). The PR #2 phone test should record this known issue. |

Each listed ancestry result used `git merge-base --is-ancestor <sha> 4d19f1a` and returned 0 for included SHAs and 1 for excluded SHAs.

## Checks

I ran the CI build job equivalents from the exact `4d19f1a` checkout with Node `v24.22.3`. The workspace cache path was the sole install substitution. [Full build, test, and Edge syntax output](build.log).

```text
added 37 packages in 3s
> tsc --noEmit && vite build
vite v8.3.0 building client environment for production...
✓ 173 modules transformed.
ℹ tests 348
ℹ pass 348
ℹ fail 0
ℹ skipped 0
Edge Function syntax check passed (exit 0)
```

The recovery substitute ran in the fixed disposable `dc-recovery-isolated` project on ports 55431 and 55432. Supabase CLI `2.118.0` came from the pinned official release archive. The first attempt hit the mirrored registry’s HTTP 403, then inherited Docker proxy configuration caused the local Auth/Storage health checks to report unhealthy. After fetching the same pinned official GHCR images and applying a temporary Docker client config without proxy injection, isolated restore and all SQL, concurrency and catalog checks passed. The HTTP runner’s `npx` status lookup then failed before the HTTP checks. The final rerun bound that exact `npx --yes supabase@2.118.0 status` call to the installed pinned CLI. These substitutions used scratch config and kept the repository inputs and test code unchanged.

[Local recovery output](recovery.log) contains the exact test results and suite names. Recovery and teardown both exited 0.

```text
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
```

The earlier exact-candidate [GitHub Actions run 46294293648](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294293648) completed both jobs. The checked-out merge ref was `871108b880ba3172c205f02e3bb8ecda7ec7d3a1`. I fetched the ref and verified its tree matches `4d19f1a`. The output below uses the hosted job logs, separate from this round’s local execution.

[Hosted recovery](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294293648/job/141444645146):

```text
HEAD is now at 871108b Merge 4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a into 29301138b40644a9f38973048834c656b497b1a9
Generated 121 tables, 25 views, 219 functions; SHA256 5f6b856a914919fff2d7462edda0f21f6f1453a0ac374541b4ef4336eeb986b5
PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification
PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown
Catalog, security invariants and paused schedule verification passed
Stopped supabase local development setup.
```

[Hosted build](https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46294293648/job/141444645406):

```text
HEAD is now at 871108b Merge 4d19f1a7bc8cc38b32769c490a2d8aad0eb91d5a into 29301138b40644a9f38973048834c656b497b1a9
✓ built in 385ms
ℹ tests 348
ℹ pass 348
ℹ fail 0
```

## Netlify production guard and David’s routes

The [Netlify project](https://app.netlify.com/projects/dustincourageous) and [current production deploy](https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe) report deploy `6aa23a457443fc00089deafe` as current and ready, with `context=production`, `branch=main`, `commit_ref=57b37be469569b909095172de0cd5bc392a755b8`. Marketing main publishes `.` via `node scripts/social-preview.cjs`. The Club candidate’s root and `club-app` Netlify configs match `1901cf9`.

Fresh [official resolver output](netlify.log) from `@netlify/config@25.7.0` confirms that both Club config entry points resolve `club-app/dist`; `deploy-preview` and `branch-deploy` enable the Club build and the 200 SPA rewrite to `/index.html`. Both production configurations resolve `ignore="exit 0"` and `command="exit 1"` with actual Bash exit statuses `[0,1]`. Normal production builds skip, and a hook that bypasses the ignore command fails before building Club assets. No configuration change, deploy, or merge was performed in this handoff.

Netlify deploy `6b0992346e6d9ac6ad1af8d3` confirms the [known Club preview route](https://deploy-preview-1--dustincourageous.netlify.app/) is ready for PR #1 at `e44c16d`, an older runtime. Shell requests to both PR preview aliases returned `curl: (56) CONNECT tunnel failed, response 403`. David should use the PR #2 link and verify its deployed SHA from his session, or use the exact local checkout in the [test brief](DAVID_TEST.md).

## Hold

Keep PR #2 open and draft for David’s signed-in desktop and phone test. The mobile shell finding above remains on the audited PR runtime and the R6-5 correction has separate branch evidence. The remaining approval steps are David’s test and David’s explicit merge word.
