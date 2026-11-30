Working repository `eaglevisiondigital/dustincourageous`, remote `https://github.com/eaglevisiondigital/dustincourageous.git`, branch `r20-4`.

# R20-4 Club merge and acceptance hold

**STEP ONE, THE ENGINEER WALKTHROUGH PASS.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. The merge stays HELD until BOTH steps stand complete, and this round executes neither David's acceptance nor the merge.

## Round 19 close and Step One evidence

`git show fbf897ad2059dfae6d65bd1c9ec70886c818145e:docs/audits/round19-r19-4/README.md` returned “**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.” It specifies “The walkthrough and authenticated placements used the documented exact-checkout fixture. The exact package and Netlify guards were re-verified in R19-4.” Its Step Two reads “**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.**” The separate Round 19 task-final wording is **NOT ESTABLISHED**. The committed close and its evidence provide the Step One basis below. [R19-4 committed close][r19-4]

R20-4 recovered the committed close in parallel with R20-1. R20-1 independently recovered the same R19-4 close, the same candidate and package identifiers, the fixture scope, and Step Two OPEN. No conflict was found. [R20-1 foundation][foundation]

| Item | Quoted R19-4 evidence on `ade4bb8` |
| --- | --- |
| Exact-checkout transport | “PASS exact local fallback HTTP 200; Club root element present in the entry document.” |
| Adult fixture sign-in, Sally and Kid View lock | “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| Adventure Home | “Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit.” |
| Bible Basecamp | “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” “Memory, Devotionals, Who I Am and Prayer reached their limits.” |
| My Books | “PASS seven Book Adventure steps.” “A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths.” |
| Activities Center | “Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened.” |
| Scripture Scramble | “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Picture Puzzle | “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| Trophy Room | “Selected-child Trophy Room reached each measured document limit.” |
| Family Hub | “Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement.” “PASS Club checkout is disabled Checkout coming soon.” |
| Club authenticated placements | “Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled.” |
| Family Settings and public signup | “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” |
| Full checks | “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0”, “ℹ skipped 0”, “✓ built in 1.00s” and “Edge Function syntax exit 0”. |
| Restore re-run | “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown”. `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0`, `STOP=0`. |
| Preserve-production verification | “Normal production builds skip and build hooks that bypass the ignore guard stop before building Club assets. Deploy-preview and branch-deploy retain the Club build and 200 SPA rewrite.” |

The walkthrough quotes are from R19-4's read-back of the R18-4 closing record, with the exact fixture evidence committed by R16-3. R19-5 also independently executed `npm test` on the exact Club head as part of the Round 19 verification and recorded “ℹ pass 348”, “ℹ fail 0” and “ℹ skipped 0”. The `348 Club` line is attributed to that owning R19-5 test transcript as well as the earlier exact-head run that R19-4 carried. The R19-5 fixture spot check separately recorded 42 measurements per 390px and 1440px viewport with zero document overflow. [R18-4 closure][r18-4] [Exact fixture browser log][club-browser] [Full checks and restore transcripts][r16-3] [R19-5 unit output][r19-5-unit]

R19-4 quoted “There is no outstanding engineer-side Club walkthrough gate before DAVID-TEST-READY in the committed R16 closing record.” The commit, package, workflow conclusions and production guards still match. The record gives no additional walkthrough gate for R20-2 before David's acceptance. [Desktop Family fixture][family-screen] [Phone tier fixture][tier-screen] [Desktop navy game fixture][game-screen]

## GitHub PRs, heads and checks

`git ls-remote origin refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head refs/heads/r19-4 refs/heads/main` exited 0 and returned:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
fbf897ad2059dfae6d65bd1c9ec70886c818145e	refs/heads/r19-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

`gh pr view 2 --repo eaglevisiondigital/dustincourageous --json baseRefName,headRefName,headRefOid,isDraft,state,mergedAt,statusCheckRollup` exited 1 with `Post "https://api.github.com/graphql": Forbidden`. GitHub connector `get_pr_info` provided the metadata. The connector calls returned these exact field values:

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","merged_at":null}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","merged_at":null}
```

Both PRs are OPEN, DRAFT and unmerged. The PR heads do not differ from the committed Round 18 or Round 19 close or R20-1's opening read-back. The Club base also matches. The CLI failure is diagnosed as an API transport restriction, closed for this read-back through the GitHub connector. [PR #2][club-pr] [PR #3][store-pr]

GitHub connector `get_commit_combined_status`, `fetch_commit_workflow_runs` and `fetch_workflow_run_jobs` returned:

| Ref | Combined status response excerpt | PR-triggered Actions response excerpts |
| --- | --- | --- |
| PR #2 | `{"statuses":[]}` | `{"id":46481667495,"name":"Adventure Club CI","status":"completed","conclusion":"success"}` with `{"id":142070347869,"name":"build","status":"completed","conclusion":"success"}` and `{"id":142070347139,"name":"recovery","status":"completed","conclusion":"success"}`. |
| PR #3 | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://deploy-preview-3--dustincourageous.netlify.app/store-preview/"}` | `{"id":46482324659,"name":"Store Preview Evidence","status":"completed","conclusion":"success"}` with `{"id":142072656264,"name":"synthetic-checkout","status":"completed","conclusion":"success"}`. |
| `build/adventure-club-app` | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83"}` | `{"workflow_runs":[]}`. |

The Club base deploy check applies to `2930113`. PR #2's own head has successful Actions checks and its Netlify commit status list is empty. [Club Actions run][club-ci] [Store Actions run][store-ci] [Club base deploy status][club-base-status]

## David-test package and fallback transport

`git show origin/pr-2:docs/audits/round6-r6-2/DAVID_TEST.md` read the full package with heading “David’s Adventure Club test” and opening “Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.” The package requires exact SHA verification before hosted sign-in and provides the exact checkout fallback, the adult and Kid View flow, eight surface checks, the three prices, and the two returns-policy checks. Its reporting section reads “Give the merge word separately after you’ve reviewed the notes.” [Package at exact candidate][package]

```text
$ git log -1 --format=%H origin/pr-2 -- docs/audits/round6-r6-2/DAVID_TEST.md
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
$ git rev-parse origin/pr-2:docs/audits/round6-r6-2/DAVID_TEST.md
c5fd14265a9f372db9c57f25caffaba25b2ef92a
$ git show origin/pr-2:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum
ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -
```

The last change, blob and file hash all match R19-4. `git diff --exit-code origin/pr-2 HEAD -- netlify.toml club-app/netlify.toml docs/audits/round6-r6-2/DAVID_TEST.md` exited 0 with empty output before this documentation commit. Package presence and read-back pass. This round's GitHub response again gives no Netlify commit status for PR #2.

`curl -sS -o /dev/null --max-time 12 -w 'PR #2 preview GET: HTTP %{http_code}\n' https://deploy-preview-2--dustincourageous.netlify.app/` exited 56:

```text
curl: (56) CONNECT tunnel failed, response 403
PR #2 preview GET: HTTP 000
```

**DIAGNOSED-AND-OWNED, DAVID.** The execution-workspace proxy denied the hosted connection at the tunnel. The result establishes the access limit for this environment. In his signed-in browser David uses the hosted preview only when it opens and its exact SHA is verifiable. The exact-checkout package is the available route when that prerequisite cannot be confirmed. [R19-4 access diagnosis][r19-4] [Package at exact candidate][package]

`git archive ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 club-app` supplied the checkout into a scratch directory. Its locked `npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0` exited 0 with `added 37 packages in 1s`. A local `node --input-type=module` script used Vite's `createServer({server:{host:'127.0.0.1',port:0}})` and asserted `response.status === 200` and `id="root"` in the entry response. It exited 0 after closing the server:

```text
Vite 8.3.0 loopback exact-checkout entry
PASS exact local fallback HTTP 200; Club root element present in the entry document.
```

This exercise covered the fallback entry transport. David's authenticated pass remains open. [Fresh transport output](transport.log)

## Fresh Netlify preserve-production verification

`npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r20-4-resolver-cache --prefix /workspace/work/r20-4-resolver @netlify/config@25.7.0` exited 0 with `added 86 packages in 5s`. The repository verifier loaded the exact GitHub heads and evaluated both production guards under Bash:

```sh
node docs/audits/round17-r17-4/verify-netlify.mjs /workspace/work/r20-4-resolver/node_modules/@netlify/config/lib/main.js ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 57b37be469569b909095172de0cd5bc392a755b8
```

```text
{"directory":"club-auto","context":"production","configPath":"club-app/netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"club-root-fallback","context":"production","configPath":"netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"marketing","context":"production","configPath":"netlify.toml","publish":".","command":"node scripts/social-preview.cjs"}
PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.
```

The resolver exited 0. Both Club configuration paths stop ordinary production builds with the ignore guard and fail the production command before building Club assets when the ignore guard is bypassed. Deploy-preview and branch-deploy each resolve `club-app/dist` with the 200 SPA rewrite. [Verifier](../round17-r17-4/verify-netlify.mjs) [Full resolver output](netlify.log)

Netlify connector `get_projects` for `dustincourageous` returned `{"name":"dustincourageous","currentDeploy":{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}}`. Netlify `get_deploy_for_site` for that deploy returned `{"id":"6aa23a457443fc00089deafe","state":"ready","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","branch":"main","published_at":"2026-09-10T05:04:17.495Z","context":"production","available_functions":[]}`. The published marketing deployment matches Round 19. [Current production deploy][production]

## Closing record

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`. The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. The walkthrough and authenticated placements evidence is the documented exact-checkout fixture. R20-4 re-verified the package, local entry transport, GitHub checks and production guards. [Owning walkthrough record][r19-4] [Package][package] [Fresh resolver output](netlify.log)

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself and runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge then executes only on David's separate merge approval word, given after his acceptance stands complete. [Package][package]

**HOLD.** The merge stays HELD until the engineer walkthrough pass stands complete AND David's signed-in acceptance stands complete AND David gives his separate merge word. Both PRs remain open drafts at their verified heads. No merge, ready-for-review transition or production publication occurred in this handoff. [PR #2][club-pr] [PR #3][store-pr] [Production deploy][production]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/r20-1/docs/launch/2026-11-30-round20-foundation.md
[r19-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/fbf897ad2059dfae6d65bd1c9ec70886c818145e/docs/audits/round19-r19-4/README.md
[r18-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/3507f05800e108b9bfdf0252f3c2a9e5ada05/docs/audits/round18-r18-4/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/tree/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club
[club-browser]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/browser.log
[r19-5-unit]: https://github.com/eaglevisiondigital/dustincourageous/blob/42060ec77c690fad94ac727251ef7b265e2ca3c9/docs/audits/round19-r19-5/club-unit.log
[family-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/screenshots/desktop-family-overview.jpg
[tier-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/screenshots/phone-390-membership-tiers.jpg
[game-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/screenshots/desktop-game-scramble.jpg
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[club-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[store-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659
[club-base-status]: https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
