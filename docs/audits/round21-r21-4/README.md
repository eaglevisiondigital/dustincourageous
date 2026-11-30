# R21-4 Club walkthrough and merge hold

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY.** The Club candidate on the PR #2 line stands walked end to end by the engineer (the Club test package executed in full on the final candidate head, every step PASS with its evidence, the Club authenticated placements passing, the Club restore standing, Family Settings showing the three ruled paid tiers at their ruled prices, the full checks passing on the final head, the Netlify preserve-production configuration verified), so the candidate stands DAVID-TEST-READY with nothing engineer-side standing in front of David's own pass. The engineer's evidence is for the exact-checkout synthetic fixture.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.** David signs in himself, runs his own test pass on the PR #2 candidate as the package directs, and accepts it. The merge requires David's separate explicit merge approval word after his acceptance is complete. Both steps and that separate word are required to release the merge hold. David owns the test and acceptance, then the separate approval.

## Step One basis from Round 20

The R21-1 foundation establishes R20-4's committed close at `docs/launch/2026-11-30-round21-foundation.md`. The separately issued Round 20 task-final wording is **NOT ESTABLISHED**. The owning GitHub record exists at `docs/audits/round20-r20-4/README.md` on commit `563e5d5a193549fd6c90710d8eb9998ebc9fe1ba`. `git show` on that commit and path returned the closing line:

> **STEP ONE, THE ENGINEER WALKTHROUGH PASS — ENGINEER, DAVID-TEST-READY** on `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.

It also returned “The walkthrough and authenticated placements evidence is the documented exact-checkout fixture. R20-4 re-verified the package, local entry transport, GitHub checks and production guards.” The per-item evidence below quotes the R20-4 committed close, which identifies the R19-4, R18-4 and R16-3 source records it carried. [R21-1 foundation][foundation] [R20-4 close][r20-4] [R19-4 close][r19-4] [R16-3 fixture][r16-3]

| Package item | Quoted closing evidence |
| --- | --- |
| Exact checkout entry | “PASS exact local fallback HTTP 200; Club root element present in the entry document.” |
| Adult fixture sign-in and Kid View | “PASS synthetic adult sign-in; Walker Family loaded”, “PASS Sally View Adventure, then Lock Kid View” and “PASS locked Kid View and synthetic PIN unlock restored Family Hub.” |
| 1. Adventure Home | “Sally, QA Comet and QA Nova each displayed personalized headings on the shared template and reached each document scroll limit.” |
| 2. Bible Basecamp | “For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.” “Memory, Devotionals, Who I Am and Prayer reached their limits.” |
| 3. My Books | “PASS seven Book Adventure steps.” “A separate synthetic two-page digital reader opened, decoded, advanced, saved each position, displayed its page text and closed at all four widths.” |
| 4. Activities Center | “Scripture Scramble, Puzzle, Courage Missions, Coloring and the digital coloring studio opened.” |
| 5. Scripture Scramble | “PASS Scripture Scramble tile, hint and verse; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| 6. Picture Puzzle | “PASS Picture Puzzle 40 pieces; selected 2 pieces to swap; theme linear-gradient(130deg, rgb(14, 49, 95), rgb(8, 26, 57)).” |
| 7. Trophy Room | “Selected-child Trophy Room reached each measured document limit.” |
| 8. Family Hub | “Overview, child detail, Family, Groups, Events, Store, Settings, checkout return and the exact locked policy checked in each authenticated placement.” |
| Authenticated placements | “Local signed-in fixture confirmed exact returns copy in populated cart, canceled checkout return and Orders & fulfillment. `Checkout coming soon` was disabled.” |
| Family Settings and public signup | “Child $9.99 / month”, “Family $19.99 / month”, “Ministry or homeschool $49.00 / month” and “Paid enrollment is not open yet. Offered by Dustin Courageous LLC, DBA Dustin Courageous.” [Phone tier fixture][tier-screen] |
| Full checks | “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0”, “ℹ skipped 0”, “✓ built in 1.00s” and “Edge Function syntax exit 0”. The earlier R19-5 transcript was the source named by R20-4. The independently executed R20-5 exact-PR transcript also returned “ℹ tests 348”, “ℹ pass 348”, “ℹ fail 0” and “ℹ skipped 0”, establishing the Round 20 interim count. [R20-5 unit transcript][r20-5-unit] |
| Restore | “PASS: isolated restoration, 14 SQL suites, PIN/checkout/handoff concurrency and post-test catalog verification” and “PASS: 94 Auth/PostgREST checks; synthetic data remains only in disposable container for teardown”. `RESTORE=0`, `AUTH_POSTGREST=0`, `VERIFY=0`, `STOP=0`. This is the exact-head restore carried into R20-4. The successful hosted recovery job was read again this round. |
| Preserve-production check | “PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.” Both production config paths returned `"guardExit":[0,1]`. [R20-4 output][r20-4-netlify] |

R20-5's exact-head fixture also recorded `42 measured; zero document overflow, uncaught browser errors or console errors` on each of 320px, 390px, 430px and desktop. Its 390px entitled reader returned `PASS two-page synthetic reader opened and saved both pages`. R20-4 gives no additional engineer walkthrough remainder. No new engineer walkthrough remainder surfaced in this handoff. [R20-5 close][r20-5] [Phone Club fixture][phone-screen] [Desktop Club fixture][desktop-screen]

## Branch A, NOT YET RUN

R21-1 and R21-4 agree that the accessible record establishes Branch A. The intake quotes the after-close event as “at 16:24 CST on 2026-11-30, David was given the exact Club signed-in acceptance steps for the PR #2 candidate.” The committed R20-4 close says “**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — DAVID, OPEN.**” GitHub connector `fetch_pr_comments` on PR #2 returned `{"comments":[]}` and `list_pull_request_reviews` returned `{"reviews":[]}`. The Step Two statuses are based on those records and the R21-1 arrival finding. Any private activity outside the accessible record remains unestablished. [R21-1 foundation][foundation] [R20-4 close][r20-4] [PR #2][club-pr]

- **Signed-in test and acceptance — OPEN, DAVID.** Use the exact candidate and its test package, then record the signed-in walkthrough results and acceptance.
- **Separate merge approval — OPEN, DAVID.** Give the explicit merge word separately after acceptance stands complete.

## GitHub heads and checks

`git ls-remote origin refs/heads/build/adventure-club-app refs/pull/2/head refs/pull/3/head refs/heads/r20-4 refs/heads/main` exited 0:

```text
29301138b40644a9f38973048834c656b497b1a9	refs/heads/build/adventure-club-app
57b37be469569b909095172de0cd5bc392a755b8	refs/heads/main
563e5d5a193549fd6c90710d8eb9998ebc9fe1ba	refs/heads/r20-4
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2	refs/pull/2/head
e880e9da5fc385eea378bc6c108d10d1fad89d20	refs/pull/3/head
```

`gh pr view 2 --repo eaglevisiondigital/dustincourageous --json number,state,isDraft,headRefName,headRefOid,baseRefName,mergedAt,statusCheckRollup,url` exited 1 with `Post "https://api.github.com/graphql": Forbidden`. The GitHub connector supplied the metadata and checks through `get_pr_info`, `get_commit_combined_status`, `fetch_commit_workflow_runs` and `fetch_workflow_run_jobs`. The connector result closed the CLI transport issue for this read-back.

```json
{"number":2,"state":"open","draft":true,"merged":false,"head":"handoff/02-club-merge-readiness","head_sha":"ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2","base":"build/adventure-club-app","base_sha":"29301138b40644a9f38973048834c656b497b1a9","merged_at":null}
{"number":3,"state":"open","draft":true,"merged":false,"head":"work/dustin-store-preview","head_sha":"e880e9da5fc385eea378bc6c108d10d1fad89d20","base":"main","base_sha":"57b37be469569b909095172de0cd5bc392a755b8","merged_at":null}
```

| Exact ref | Commit status output | Actions workflow and job output |
| --- | --- | --- |
| PR #2 | `{"statuses":[]}`. A Netlify commit status for this candidate is absent from the response. | `{"id":46481667495,"name":"Adventure Club CI","status":"completed","conclusion":"success"}`, `{"id":142070347869,"name":"build","status":"completed","conclusion":"success"}` and `{"id":142070347139,"name":"recovery","status":"completed","conclusion":"success"}`. Recovery returned `"conclusion":"success"` for Restore and verify database security, Verify Auth and PostgREST client compatibility, Verify schema unchanged after HTTP fixtures, and Stop isolated Supabase platform. [Club Actions][club-ci] |
| PR #3 | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://deploy-preview-3--dustincourageous.netlify.app/store-preview/"}` | `{"id":46482324659,"name":"Store Preview Evidence","status":"completed","conclusion":"success"}` and `{"id":142072656264,"name":"synthetic-checkout","status":"completed","conclusion":"success"}`. [Store Actions][store-ci] |
| `build/adventure-club-app` | `{"context":"netlify/dustincourageous/deploy-preview","state":"success","target_url":"https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83"}` | `{"workflow_runs":[]}`. [Club base status][club-base-status] |

Both PRs remain OPEN, DRAFT and unmerged. Their heads and the Club base match the opening and the Round 19 close. The R20-4 branch was omitted from the intake sweep and is present on GitHub. [PR #2][club-pr] [PR #3][store-pr] [R21-1 foundation][foundation]

## Current David-test package

`git show origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md` read the complete “David’s Adventure Club test”. It begins “Use the Walker Family QA household and Sally’s profile with your existing adult account. Test on desktop and a phone and use the games in practice mode.” It requires a verified head SHA before hosted sign-in and carries the exact-checkout fallback, the adult and Kid View flow, the eight surface checks, the three ruled prices, and both returns-policy placements. Its final instruction is “Give the merge word separately after you’ve reviewed the notes.” [Exact PR #2 package][package]

```text
$ git log -1 --format=%H origin/pr/2 -- docs/audits/round6-r6-2/DAVID_TEST.md
0ac70289d27ecbb013d2ef2df1eb68b4bfcc85e3
$ git rev-parse origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md
c5fd14265a9f372db9c57f25caffaba25b2ef92a
$ git show origin/pr/2:docs/audits/round6-r6-2/DAVID_TEST.md | sha256sum
ca45430595337d301280be0d871410b6fe1eb5a52cdbf14d18d3a6160fb44e7b  -
```

The path, last-change SHA, blob and SHA-256 match R20-4 exactly. `git diff --exit-code origin/pr/2 HEAD -- netlify.toml club-app/netlify.toml docs/audits/round6-r6-2/DAVID_TEST.md` exited 0 with no output.

`curl -sS -o /dev/null --max-time 12 -w 'PR #2 preview GET: HTTP %{http_code}\n' https://deploy-preview-2--dustincourageous.netlify.app/` exited 56:

```text
curl: (56) CONNECT tunnel failed, response 403
PR #2 preview GET: HTTP 000
```

**DIAGNOSED-AND-OWNED — DAVID, hosted acceptance transport.** The workspace proxy denied the tunnel. David can use the hosted preview if his signed-in browser can open it and confirm the exact SHA. If either check fails, his next action is to use “Run the exact candidate locally if needed” in the package. The hosted deploy SHA remains **NOT ESTABLISHED** in this workspace. The exact candidate's fallback entry was re-verified by extracting `git archive ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 club-app`, running `npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0` in that directory, and starting Vite via `createServer({server:{host:'127.0.0.1',port:0}})`. Locked install exited 0 with `added 37 packages in 3s`. A GET asserted HTTP 200 and `id="root"` in the response. The script closed its listener and exited 0:

```text
Vite 8.3.0 loopback exact-checkout entry
PASS exact local fallback HTTP 200; Club root element present in the entry document.
```

## Current preserve-production check

`npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --cache /workspace/work/r21-4-resolver-cache --prefix /workspace/work/r21-4-resolver @netlify/config@25.7.0` exited 0 with `added 86 packages in 7s`. The pinned resolver verified both discovery paths against the exact current PR #2 and main, and ran both guards under Bash:

```sh
node docs/audits/round17-r17-4/verify-netlify.mjs /workspace/work/r21-4-resolver/node_modules/@netlify/config/lib/main.js ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2 57b37be469569b909095172de0cd5bc392a755b8
```

```text
{"directory":"club-auto","context":"production","configPath":"club-app/netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"club-root-fallback","context":"production","configPath":"netlify.toml","publish":"club-app/dist","command":"exit 1","spa":true,"ignore":"exit 0","guardExit":[0,1]}
{"directory":"marketing","context":"production","configPath":"netlify.toml","publish":".","command":"node scripts/social-preview.cjs"}
PASS both Club production discovery paths preserve the marketing deploy; preview/branch retain Club SPA; main publishes marketing root.
```

The resolver exited 0. Both normal-production ignore guards skip the Club build. A production build hook that bypasses ignore fails on the command before producing Club assets. Deploy-preview and branch-deploy retain the Club build with the 200 SPA rewrite in both discovery paths. [Full resolver output](netlify.log)

Netlify connector `netlify_project_get_projects` for `dustincourageous` returned `{"name":"dustincourageous","currentDeploy":{"state":"current","currentDeploy":{"id":"6aa23a457443fc00089deafe","state":"ready"}}}`. `netlify_deploy_get_deploy_for_site` returned:

```json
{"id":"6aa23a457443fc00089deafe","state":"ready","commit_ref":"57b37be469569b909095172de0cd5bc392a755b8","branch":"main","published_at":"2026-09-10T05:04:17.495Z","context":"production","available_functions":[]}
```

Production remains the same marketing deploy from `main`. [Production deploy][production]

## Fresh local Club checks on the exact candidate

`git worktree add --detach /workspace/work/r21-4-checks ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` returned `HEAD is now at ade4bb8 Label marketing links as release updates [skip netlify]`. `git status --short` returned no output before the checks. The checkout used the locked dependencies previously installed from the same candidate archive.

- `npm test` exited 0 with `ℹ tests 348`, `ℹ pass 348`, `ℹ fail 0`, `ℹ cancelled 0` and `ℹ skipped 0`. [Unit output](club-unit-summary.log)
- `npm run build` exited 0 with `✓ built in 994ms`. Vite reported the chunk-size advisory in the output. [Build output](club-build.log)
- `./node_modules/.bin/tsc --ignoreConfig --noEmit --noCheck --noResolve --skipLibCheck --target es2022 --module esnext ../supabase/functions/*/index.ts` exited 0. The wrapper printed `Edge Function syntax exit 0`. [Syntax output](club-edge.log)

These checks re-verify the build and its regressions. The prior fixture and successful exact-head Actions recovery supply the walkthrough and restore evidence.

## Closing disposition

**STEP ONE, THE ENGINEER WALKTHROUGH PASS — DAVID-TEST-READY, ENGINEER.** The committed exact-candidate fixture, authenticated placements, restore, ruled Family Settings tiers, successful exact-head checks, package and production guards establish the engineer pass. David's test starts from PR #2 at `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2`.

**STEP TWO, DAVID'S SIGNED-IN ACCEPTANCE — BRANCH A, NOT YET RUN in the established record, DAVID.** The signed-in test and acceptance are OPEN. David's separate merge word is OPEN.

**HOLD.** The merge remains held until the engineer walkthrough pass and David's signed-in acceptance are complete and David gives his separate merge word. The current record contains no merge authorization. Both PRs remain draft and unmerged. Netlify still serves the previously published marketing site from `main`. [PR #2][club-pr] [PR #3][store-pr] [Production deploy][production]

[foundation]: https://github.com/eaglevisiondigital/dustincourageous/blob/r21-1/docs/launch/2026-11-30-round21-foundation.md
[r20-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/README.md
[r20-4-netlify]: https://github.com/eaglevisiondigital/dustincourageous/blob/563e5d5a193549fd6c90710d8eb9998ebc9fe1ba/docs/audits/round20-r20-4/netlify.log
[r19-4]: https://github.com/eaglevisiondigital/dustincourageous/blob/fbf897ad2059dfae6d65bd1c9ec70886c818145e/docs/audits/round19-r19-4/README.md
[r16-3]: https://github.com/eaglevisiondigital/dustincourageous/tree/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club
[r20-5]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/README.md
[r20-5-unit]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/club-unit-summary.log
[tier-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/screenshots/phone-390-membership-tiers.jpg
[phone-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/screenshots/phone-390-kid-home.jpg
[desktop-screen]: https://github.com/eaglevisiondigital/dustincourageous/blob/e5feb20ba1454be60648e3017f0279b147ce15a3/docs/audits/round20-r20-5/screenshots/desktop-kid-home.jpg
[package]: https://github.com/eaglevisiondigital/dustincourageous/blob/ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2/docs/audits/round6-r6-2/DAVID_TEST.md
[club-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/2
[store-pr]: https://github.com/eaglevisiondigital/dustincourageous/pull/3
[club-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46481667495
[store-ci]: https://github.com/eaglevisiondigital/dustincourageous/actions/runs/46482324659
[club-base-status]: https://app.netlify.com/projects/dustincourageous/deploys/6b09935c670f4d798c5c6c83
[production]: https://app.netlify.com/projects/dustincourageous/deploys/6aa23a457443fc00089deafe
