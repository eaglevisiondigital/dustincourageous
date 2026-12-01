# Round 23 handoff R23-2

Repository `eaglevisiondigital/dustincourageous` · remote `https://github.com/eaglevisiondigital/dustincourageous.git` · branch `codex/r23-2` · prescribed fallback `main 57b37be469569b909095172de0cd5bc392a755b8`.

**NOT FIXED.** The prescribed fallback has no Club Kids Adventure Home, where every profile renders the Faith / Courage / Victory composite. The rectangle and rocky background therefore remain on the unmodified Club candidate for all three shields and every profile using that template. DT owns reconciliation of the PR target. Once a Club-bearing base is authorized, the engineer can apply the scoped patch, recheck the shared home at desktop and mobile widths, and capture the landing head's page proof.

R23-1 closed the merge as NOT EXECUTED. On the R23-2 fallback, `git ls-tree -d --name-only HEAD club-app` printed no paths. `git grep -n -F 'faith-courage-victory.webp' HEAD -- '*.html' '*.tsx' '*.ts' '*.js' '*.css' '*.json'` found no references. The same search on the exact Club candidate `ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2` returned one renderer.

```text
ade4bb83ae8ad263c2d5dc783c1b171c1ec9e2e2:club-app/src/App.tsx:913:                    <img className="dc-approved-motto" src="/assets/approved-ui/faith-courage-victory.webp" alt="Faith. Courage. Victory." />
```

That renderer is the shared Kid Adventure Home template, including the personalized Adventure Home of every selected child. The archived candidate's source asset `club-app/public/assets/approved-ui/faith-courage-victory.webp` reads `WEBP 324x122` from ImageMagick and has SHA-256 `4fbaff02c695457a12c1e8c755a85ef1d482726b49d6783c8b0eddbcc4051f3e`. The submission contained the bundle document. Its named defect capture and 28 Q1 reference images were absent, so the committed source graphic and its rendered candidate supplied the visual baseline.

## Portable candidate patch

The [binary Git patch](shield-icons.patch) applies to the Club-bearing candidate above. Its SHA-256 is `e36f1f7ed35d48d055716c85d68ada21665eea87ccd9309b26edaa219b38efb0`. `git apply --check ../shield-icons.patch` exited 0 on that candidate with no output. The patch is stored as evidence on the prescribed branch.

The replacement uses three separate lossless 108 × 122 RGBA PNGs in the original drawing order. Hand-traced antialiased masks follow the shield outlines. Letter masks isolate the original pixels of the labels and their edge strokes. The three equal slices preserve the original pixel registration and use the candidate's existing desktop and mobile width caps. Pixels of the old scene outside the masks have zero alpha and zero RGB. The ImageMagick checks returned:

```text
Opaque-art maximum RGB difference: 0
faith-courage-victory-faith.png 108x122 srgba 4.0 alpha-min=0 alpha-max=1
faith-courage-victory-courage.png 108x122 srgba 4.0 alpha-min=0 alpha-max=1
faith-courage-victory-victory.png 108x122 srgba 4.0 alpha-min=0 alpha-max=1
Removed scene sample alpha: srgba(0,0,0,0) srgba(0,0,0,0) srgba(0,0,0,0)
```

## Rendered candidate rehearsal

The built, patched Club candidate was served at the local preview `http://127.0.0.1:43224/`. Its unpatched comparator used `http://127.0.0.1:43223/`. Chromium through Playwright clicked into and locked Kid View using a locally intercepted synthetic household based on the [previous Club fixture](https://github.com/eaglevisiondigital/dustincourageous/blob/6ffeb688c446b28bf91e27d33d014b217aa427cb/docs/audits/round16-r16-3/club/club-audit.mjs). The captures show only the shield row of the page at normal scale. Visual inspection of both final images found no rectangle, rocky texture from the old asset, or fringe around the artwork.

- 1440 px desktop viewport. [Rendered shield row](screenshots/desktop-1440.png)
- 390 px mobile viewport. [Rendered shield row](screenshots/mobile-390.png)

`node ../shield-browser.mjs` on the exact candidate plus patch exited 0. The full [browser output](browser.log) gives exact page URLs, HTTP results, dimensions and geometry. Its closing checks returned:

```text
PASS 1440px: two additional synthetic child profiles reuse all three shields through the same home template.
PASS 1440px: shared Kid Adventure Home loaded in locked Kid View; labels in order; shield footprint and neighboring sections match within one CSS pixel; zero document overflow and uncaught page errors.
PASS 390px: two additional synthetic child profiles reuse all three shields through the same home template.
PASS 390px: shared Kid Adventure Home loaded in locked Kid View; labels in order; shield footprint and neighboring sections match within one CSS pixel; zero document overflow and uncaught page errors.
```

An ImageMagick RGB difference of the unpatched and patched hero captures, masking only the shield bounding rectangle with a small rounding allowance, returned:

```text
1440px hero outside shield box maximum RGB difference: 0
390px hero outside shield box maximum RGB difference: 0
```

## Build and regression record

`npm run build` in the patched Club archive exited 0, including TypeScript compilation.

```text
> tsc --noEmit && vite build
vite v8.3.0 building client environment for production...
✓ 176 modules transformed.
(!) Some chunks are larger than 500 kB after minification.
✓ built in 513ms
```

`npm test` in the complete patched Club archive exited 0.

```text
✔ only exact approved screenshot crops, not full screen pictures, are reused for artwork (2.927732ms)
✔ approved three-shield hero art keeps its landscape ratio and cannot push greeting off-screen (0.271439ms)
ℹ tests 348
ℹ pass 348
ℹ fail 0
```

**DIAGNOSED-AND-FIXED.** The initial archive omitted sibling test fixtures under `supabase/`; the first test run reported `ERR_MODULE_NOT_FOUND` for `supabase/functions/commerce-checkout/handoff.ts`. The full candidate archive restored those fixtures. The initial visual run also exposed the general hero image's square aspect ratio and a generic span's pill styling. A block wrapper and explicit image aspect-ratio reset removed both inherited styles. Two existing source checks encoded the single-image structure, so their patch now verifies the three RGBA files, order, and fixed overall ratio. The final output above verifies the corrected candidate.

The scoped patch changes the three shield files, one shield renderer in `App.tsx`, its rules in `approved-skin.css`, and the two corresponding assertions in `tests/approvedSkin.test.mjs`. No other screen markup, copy, or artifacts enter the patch. The marketing build command `node scripts/social-preview.cjs` on the prescribed branch exited 0 with `[social-preview] Approved 1200x630 artwork connected to 25 HTML pages.` Its generated file changes were restored before staging evidence.
