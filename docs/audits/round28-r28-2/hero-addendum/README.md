Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · `codex/r28-2` from verified `main 57b37be469569b909095172de0cd5bc392a755b8`.

# December 1 hero and shields addendum

**FIXED ON EVIDENCE** on the R28-2 handoff branch. The shared Kid Adventure Home template now grows with the greeting and intro. Three transparent Faith, Courage and Victory shields stay in flow at their natural proportions. The original artwork stays complete, with the navy copy overlay on desktop and art above copy on mobile. The addendum product commit is `94687ef0ca2dd4b23f1a1ff7acbd9b627c5322ab`. [Product commit](https://github.com/eaglevisiondigital/dustincourageous/commit/94687ef0ca2dd4b23f1a1ff7acbd9b627c5322ab)

## Before and after

These are hero crops from the actual built template in Chromium, using synthetic profiles and locally served artwork. The before preview at `http://127.0.0.1:45326/` uses the exact shared Club revision `5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563`. The after preview at `http://127.0.0.1:45327/` uses the product commit above.

| Viewport | Before | After |
| --- | --- | --- |
| 390 × 844 | [Mobile baseline](screenshots/before-390-avery.png) | [Mobile fix](screenshots/after-390-avery.png) |
| 1440 × 960 | [Desktop baseline](screenshots/before-1440-avery.png) | [Desktop fix](screenshots/after-1440-avery.png) |
| 1440 × 960, 80-character name | [Desktop clipped greeting and shields](screenshots/before-1440-long-name.png) | [Desktop complete greeting and shields](screenshots/after-1440-long-name.png) |

The baseline used `object-fit: cover`, which excluded 175 horizontal source pixels at 390px and 122 at 1440px. The mobile crop cut into Dustin’s face. At 1440px the baseline’s fixed 378px card cut off 273.48 CSS pixels of the valid 80-character greeting, 161.34 pixels of the intro and 287.48 pixels of the shield row. The attached image shows a right-edge cut. The exact-revision local reproduction measured vertical clipping on the long profile, artwork cropping at both widths and zero page-level horizontal overflow in the fixture. [Baseline browser output](browser-before.log)

## Verified result

| After preview | Profiles | Page and hero horizontal overflow | Greeting, intro and shields clipped | Artwork crop |
| --- | ---: | ---: | ---: | ---: |
| 390 × 844 | 3 | 0 px | 0 px | 0 source px |
| 1440 × 960 | 3 | 0 px | 0 px | 0 source px |

Each viewport run used two short names and an 80-character name, the maximum allowed by the stored profile schema. Browser output returned HTTP 200 and zero page errors for both revisions and widths. All three shield images decoded with their complete original labels in Faith, Courage and Victory order. Chromium requested the `dc-global-v1` template on the normal Adventure Home entry point. No authenticated hosted account data was used. [Candidate browser output](browser-after.log)

Both previews were built with `npm run build` and served with `npm run preview -- --host 127.0.0.1 --port <port> --strictPort`. The evidence harness runs via `NODE_PATH=<Playwright and pngjs modules> node capture-hero.cjs <screenshot directory> <baseline checkout>`. Chromium 156 and Playwright 1.65.1 returned exit 0. The candidate Vite build succeeded with its existing chunk-size warning. `npm test` printed `tests 348`, `pass 348`, `fail 0`, `skipped 0`. [Capture harness](capture-hero.cjs) · [Build and test output](build-and-tests.log)

The addendum changes only the shared Kid Adventure Home hero CSS, intrinsic dimensions on the existing illustration, and its existing regression assertions. The prior transparent shield artwork is carried forward. The current hosted Club preview `6b0ec54853d9456d896ba5ed` still resolves to shared build commit `5d6bf8c76125f2f46dae7cd15fd0b66e72a0a563` with the old composite. Netlify metadata and the matching Git tree establish the hosted revision. Direct hosted access returned Cloud proxy HTTP 403, so the displayed evidence uses local builds of both revisions. Shared Club integration awaits separate authorization. [Hosted deploy metadata](https://app.netlify.com/projects/dustincourageous/deploys/6b0ec54853d9456d896ba5ed)
