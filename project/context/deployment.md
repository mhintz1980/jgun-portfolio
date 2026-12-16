# Deployment — studiomark.dev Runbook (JG-019)

## December 15, 2026 homepage drop-reel release

Cloudflare Pages production `c60a0df0-9674-482c-b74e-a68d09dabd4d` serves the homepage dive changes
from `47bf3415`, built on branch `t3/c4f22942` and fast-forwarded into `main` with Mark's approval
the same day. Rollback target is `16c4aca7-0671-4c54-8f04-ad6301b9dfca`.

- **What shipped (Mark's rulings, 2026-12-15).** Project 01 lands on `proto/merged/tw/drop-reel.mp4`.
  The clip is cut from `showreel-v3.mp4` 15.3–21.6 s, between the burned-in titles, and plays forward
  then reversed (12.6 s, 4.1 MB). It fills the screen with fit contain on the reel's navy `#0d1825`.
  Project 03's existing reel also fills the screen (cover crop, anchored left). The dive screens drop
  the sheet border, the title block and the slide caption with its arrows. The climb-out box sits
  bottom-right on desktop. On phones it sits bottom-left, with Enable sound stacked above it and
  tappable there.
- **Deploy path.** `scripts/deploy-studiomark.ps1 -SkipSync` ran typecheck, 137 files / 1,598 tests,
  the build, the homepage overlay and the launch gate (3,079 files, 187.97 MB, all ≤ 24 MiB). Upload
  added 11 files.
- **Live verification.** On `jgun-portfolio.pages.dev`, `studiomark.dev` (which redirects to www)
  and the deployment URL, `home/main.js` and `home/tw/drop-reel.mp4` are byte-identical to the
  commit, and `/home/` carries `--reticle-ink` and the new `pjV` markup.
- **Owner acceptance.** Mark accepted the changes the same day ("All your changes are good").
- **Not claimed.** Astra review of the visual changes, and real-iPhone Safari playback of the in-DOM
  `<video id="pjV">`.

## December 13, 2026 debris-field release

Cloudflare Pages production `16c4aca7-0671-4c54-8f04-ad6301b9dfca` serves the 360° debris field and
the enlarged breakthrough shockwave from `main` at `8b78d9c2` (code `f2d89369`). Rollback target is
`4da833b1-af69-44dc-bbe4-27404be19db8`.

- **What shipped.** The Nov `feat/torque-debris-field` work extracted onto main: 214-fragment rupture
  (band 110–320, target 156) in a 360° authored dome with near-miss, sightline and vanguard strata,
  and the triple-ring shockwave on stock and desk. Owner asked for a bigger wave; the front starts at
  0.45 m and keeps travelling across the walnut desk. Metrology bench, portal lightning and the
  showreel lane stayed out.
- **Deploy path.** `scripts/deploy-studiomark.ps1 -SkipSync` — now the only sanctioned path. It ran
  typecheck, 137 files / 1,598 tests (`--maxWorkers=1`), the build, the `proto/merged` homepage
  overlay with its fail-closed reticle check, and the launch gate (3,078 files, 183.87 MB, 53
  required, zero M249, zero armament 3D, all ≤ 24 MiB). Upload added 3 files; 3,074 already present.
- **Live verification.** `/home/` is byte-identical to the reticle page (21,458 B, `--reticle-ink`
  present) and `home/main.js` matches `proto/merged/main.js`; `/torque-wrench/` serves the new
  bundle and the `Scene` chunk contains `uShockCenter` / `evaluateSurfaceShockwave`;
  `/drawing/jgun-sheet-v2.evidence.json` still returns `cacheVersion: 9`, `status: "verified"`.
  This is the first release where the homepage overlay was applied by the standard script rather
  than by hand, so the 2026-12-12 regression cannot repeat through the documented path.
- **Not claimed.** Owner visual acceptance of the debris field and the wave size; portal lightning
  (port ~1–1.5 h, or crack-web tuning ~30 min); sustained 60 fps and real-phone behaviour.

## December 12, 2026 torque-wrench release

Cloudflare Pages production `4da833b1-af69-44dc-bbe4-27404be19db8` serves both the torque-wrench
work and the reticle homepage from `main` (`464bb17b`; code `d45c8091`). It supersedes
`062d15aa-b64a-456d-982a-21caca586f91`, which shipped the torque work correctly but replaced the
live homepage with the older Vite one (see the regression note below). Rollback target is
`c8f1c55a-61b1-43ed-8606-450697837c01` (source `7ac6f8f`, six days old).

- **Regression and fix (2026-12-12).** The public homepage is `proto/merged/` overlaid on the
  build by `scripts/deploy-home-proto.sh`; `npm run build` alone emits the older Vite homepage from
  `home/index.html`. The first deploy (`062d15aa`) used `scripts/deploy-studiomark.ps1`, which did
  not apply the overlay, so `/home/` fell back to the older homepage with no reticle for roughly
  twenty minutes. The corrected deployment restores the exact previous homepage (byte-identical
  `home/index.html`, 21,458 B, and `home/main.js`) while keeping the v9 torque build. The standard
  deploy script now applies the overlay itself and fails closed if the reticle theme token is
  missing from `dist/home/index.html`.
- **Owner approval.** After reviewing the local build on the `:5173` dev server, Mark said
  "Looks good" and authorised the deploy ("go ahead and deploy it"). That closes his review of the
  2026-12-12 visual pass and the three owner rulings as shipped here. It is not a claim of final
  visual acceptance beyond what he reviewed.
- **What shipped.** The drawing precompute rebuilt at cache version 9, the 2026-12-12 inspection
  evidence-panel window, the part-number purge on every readable surface (including the baked
  sheet), and the end-card deletion. `DRAWING_CACHE_VERSION` stays 9 and the shipped container now
  matches it, so the fast path is active again.
- **Checks before upload.** Typecheck, the full suite (137 files / 1,597 tests with
  `--maxWorkers=1`), the production build, the homepage overlay, and the launch gate (3,078 files,
  183.86 MB, 53 required present, zero M249, zero armament 3D, all ≤ 24 MiB). The corrected upload
  added no new bytes (3,077 already present).
- **Live verification.** Apex `studiomark.dev` 301s to `www`; `/home/` is byte-identical to the
  previous reticle homepage (`--reticle-ink` present, `home/main.js` matches `proto/merged`);
  `/torque-wrench/` returns 200 with `assets/torque-wrench-CGgbD1wZ.js`;
  `/drawing/jgun-sheet-v2.evidence.json` returns `cacheVersion: 9`, `status: "verified"`; the live
  container is byte-identical to the committed asset (SHA-256
  `54e9af31ae5513c484be0ad67c9fcd927718a70723543268ddbb8d927c2d7355`); `/quiet-machine/` 200.
- **Not claimed.** Sustained 60 fps, real-phone behaviour, the narrow/phone Inspection cascade
  framing (JG-040 follow-up), and any acceptance of deferred HUD/navigation work.

## December 4, 2026 homepage release

Cloudflare Pages production `7888d033-9d35-4d63-bb47-f9cffd470ca4` is serving
[studiomark.dev/home](https://studiomark.dev/home/). Wrangler confirmed it was
the latest production deployment on December 5. The previous production
deployment `d1a8edae-3dab-45d5-8c7c-eae31b9c22f2` is the rollback target.

- The upload used the preserved production source `d2a820dd` and the homepage
  files from local `e8b17cda` (includes `7ea9136a`). Only `home/index.html` and
  `home/main.js` differed from the previous production stage across 3,077
  files. The release includes hero text inversion under the reticle in both
  themes, the gear render at the gear-train section and the updated footer.
  GitHub `main` stayed at `cce56b21`.
- The public interim Chapter 3 `home/arm/drop-reel.mp4` matched the previous
  stage, SHA-256 `ee62bd811041ff99799a605ad7fcf3c437db8b6ef338d4bd4b51d44be58e5331`.
  Mark is editing the final video. The staged upload passed the launch
  validator and the 53 required file checks. The isolated repo check passed
  1,575 unit tests, lint, TypeScript and Station 2. Live desktop and 390 px
  reduced-motion smoke checks passed, including the reticle handoff and footer.
  Frame-time samples varied between repeats. Stable 60 fps remains unverified.
- Local evidence under `.scratch/home-reticle-theme-2026-12-01/` includes
  `deploy-2026-12-04/manifest.json`, `deploy-2026-12-04/live-hashes.json`,
  `deploy-2026-12-04/wrangler-deploy.log` and `perf/`.

## Historical release notes

> **2026-11-14:** the owner-supplied HTML homepage export was
> live as **`31e75c81-5175-46ed-ae64-75e38b7a1b6d`**, from clean production source
> **`d2a820dd81666e231488ac053601fbc8e5d9f97b`**. The same homepage correction is
> on main as **`3e014a7f`**. Production was built from the previous published source
> plus the homepage correction, preserving the other live project page sources.
> Full main QA (1,567 tests), isolated production checks, 175 public file/route
> checks and four live browser viewport cases PASS; independent review ACCEPT.
> [Export source, correction and release evidence](../work/evidence/JG-043-homepage-arc-carousel/export-correction-2026-11-14.md).
> Earlier banners below are historical; the 2026-11-13 interpretation was rejected.

> **Current production, 2026-11-13:** the owner-authorized saved Claude Design
> homepage port is live as **`98c50e06-40c6-48ab-8fde-c100d3c81a80`**, from clean
> source **`4113aac5631f6eba23ec5e9d2f14608ab2ebd974`**, pushed on
> `torque-wrench/rebuild`. Pages direct upload still uses production metadata branch
> `main`. Isolated typecheck/build/asset gate, 84 homepage tests, 42 Node checks,
> 30/30 local browser cases, five viewport layout checks, 49 public HTTP/file
> identity checks and 3/3 live homepage browser smoke cases PASS; independent
> GLM-5.3 review ACCEPT. Rollback is `b9337cb0`.
> [Source, limitations and live publication evidence](../work/evidence/JG-043-homepage-arc-carousel/canvas-release-2026-11-13.md).
> Final owner visual acceptance remains separate. Older production banners below
> are historical release records.

> **Current production, verified 2026-11-07:** Mark approved the exact JG-042 WIP
> candidate and authorized deployment. Production **`00413abd-482f-4a8b-8365-6ab2da8fbe5a`**
> serves clean source **`8d8f045b2a87ca42c431c3dcf6b2bac8368edb1a`** from
> `torque-wrench/rebuild`, via direct upload with production branch metadata `main`.
> Isolated typecheck, 1,564 unit tests, 42 Node checks, 9/9 local and 9/9 live
> publication smoke, 126/126 HTTP checks and browser root navigation PASS.
> No speedup/full performance or final visual acceptance claimed; deferred
> experiments and historical failures remain open. Rollback is `e796fe69`.
> [Release evidence](../work/evidence/JG-042-portfolio-performance/release-2026-11-06/README.md).
>
> **Previous production, 2026-11-04:** Mark approved JG-040 Stage 3 and authorized release.
> Deployment **`e796fe69`** serves clean source commit **`f83f4ba`**; root-to-`/home/`, the
> other public pages and private armament remain intact. Isolated typecheck, 1,507 unit
> tests, 36 Node verifier tests, build/asset gate, 68/68 live HUD checks and 9/9 publication
> smoke PASS, zero browser errors. [Release evidence and rollback](../work/evidence/JG-040-hud-d-inline/stage3-2026-11-04/release-2026-11-04.md).
> Prior release records below retain historical results; broader cinematic gates remain deferred.

Durable deployment context for the JGUN portfolio. Task record:
[`../work/evidence/JG-019-deployment-and-hosting-verification.md`](../work/evidence/JG-019-deployment-and-hosting-verification.md).

## Current release policy and state — 2026-11-03

**Published:** [JG-039 homepage release](../work/evidence/JG-039-homepage/release-2026-11-03.md)
records clean commit `876f11fc`, Cloudflare Pages deployment `2b33b2f4`, the
public `/home/` landing route, matching local/live HTML hashes, and 9/9 live
publication smoke cases PASS. The prior `6ea9c78a` two-page deployment is rollback
history. The earlier preflight below is also history.

Read the [owner's evolving-site policy](owner-specs/evolving-portfolio-and-visual-review-2026-10-31.md).
Publish useful unfinished pages with a discreet work-in-progress label, then update
them incrementally. Final HUD/cinematic acceptance is separate from publication.
Use production build/asset/route checks and focused desktop/narrow runtime smoke
checks; do not repeat the full cinematic roster merely to publish a small update.
Keep failed/deferred design assertions and unfinished reviews recorded honestly.

The current script builds `/home/`, `/torque-wrench/`, `/quiet-machine/` and the private
`/armament/` page (direct-link only, `noindex`, never in public navigation — registry:
`src/shared/pages.ts`); `/` redirects to `/home/`. It uploads the entire `dist/`, including
all public pages, to
Cloudflare Pages project `jgun-portfolio` with production branch `main`, regardless
of the local Git branch. Verify the account/project and intended page versions
before upload. A Git push is distinct from this deployment. Confirmed through
Wrangler on 2026-10-31: the project has no Git provider integration and serves
`jgun-portfolio.pages.dev` plus `www.studiomark.dev`.

Live preflight on 2026-10-31: the apex redirects to `www.studiomark.dev`; both
new page URLs return the branded Cloudflare 404, as does the Pages torque-wrench
URL. `wrangler whoami` reports an expired login that cannot refresh. No deployment
has been made by this preflight. Reauthenticate with `npx wrangler login`, then
verify project/domain bindings. These observations are dated, not permanent state.

## Hosting decision — Cloudflare Pages, direct upload

Selected 2026-08-27 (JG-019). Build locally, upload `dist/` with
`scripts/deploy-studiomark.ps1` (wrangler direct upload).

Why this model, in order of deciding weight:

1. **Locally verified bundle.** The original August decision depended on
   untracked hero GLBs. That premise is historical: the current launch GLBs,
   including `Default.glb`, are tracked. Direct upload remains the repository's
   implemented deployment path. Use `-SkipSync` for a normal release so a stale
   external CAD copy cannot overwrite the intended tracked assets. Asset refresh
   is a separate intentional operation. Do not add a Git integration on the
   assumption that one already exists.
2. **Custom cache/security headers.** GitHub Pages ignores `_headers`;
   Cloudflare Pages applies [`../../public/_headers`](../../public/_headers)
   (immutable `max-age=31536000` for hashed `/assets/*`, 24 h for named
   CAD/decoder/OG assets, `nosniff` + referrer + permissions policy globally).
3. **GitHub Pages was additionally blocked**: the repo is private (Pages on
   private repos requires a paid plan) and the harness PAT cannot enable the
   Pages API (`403 Resource not accessible by personal access token`, tested
   2026-08-27).
4. Free unmetered static bandwidth, per-deploy URLs, instant rollback.

Asset URLs in the app are absolute root paths (`/models/Default.glb`,
`/draco/`, `/models/role-map.json` — audited in JG-019), so the site must be
served at a domain root: `studiomark.dev` (apex) via Cloudflare Pages custom
domain. **Do not deploy to a subpath host** (e.g. `<user>.github.io/<repo>/`)
without rebasing every asset URL.

## Account and domain setup

1. **Cloudflare account** (free): <https://dash.cloudflare.com/sign-up>.
2. **Login the CLI** from the repo root:
   ```powershell
   npx wrangler login
   ```
   (opens a browser flow; the token stays local to the machine).
3. Verify the existing `jgun-portfolio` Pages project and its production branch;
   the documented project URL is `https://jgun-portfolio.pages.dev`. Do not create
   a duplicate project when reconnecting an expired account session.
4. Inspect the existing custom-domain associations and redirects before any DNS
   change. Current official Pages documentation requires Cloudflare nameservers
   for an apex custom domain; an externally managed subdomain can use a CNAME to
   the Pages hostname after associating it with the Pages project. The old August
   Porkbun parking/ALIAS recipe is superseded; do not replay it on the live domain.

Official references checked 2026-10-31:
[Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) ·
[Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Deploy (repeatable)

```powershell
scripts/deploy-studiomark.ps1 -SkipSync
```

The script runs typecheck, unit tests, production build and the launch-dist gate,
then uploads `dist/`. With no `-SkipSync`, it first copies external CAD assets;
do not omit that flag for a normal release of the intended tracked models.
`-DryRun -SkipSync` builds/verifies without uploading. Neither mode runs the full
cinematic proof roster. The gate verifies the public documents, required assets,
and exclusion of M249. Do not upload a missing/broken page or asset bundle.

## Policies

- **404:** `public/404.html` (branded error sheet, `noindex`, auto-return link).
  Cloudflare Pages serves it with a real 404 status on unmatched routes.
  Note: `vite preview` locally SPA-falls-back unknown paths to `index.html`,
  so 404 behavior must be checked on the deployed host, not the local preview.
- **Caching:** see [`../../public/_headers`](../../public/_headers). Hashed
  Vite chunks are immutable; named assets (`/models/*`, `/draco/*`, OG image,
  favicon) get 24 h so content updates land within a day.
- **Analytics:** intentionally none — no third-party scripts, no cookies, no
  tracking. Cloudflare Pages provides anonymous, cookieless request counts in
  the dashboard, which is sufficient. If richer analytics are ever wanted,
  choose a no-cookie tool and record the decision here.
- **Robots:** `public/robots.txt` allows all; the 404 sheet is `noindex`.

## Post-deploy verification checklist

Run against `https://studiomark.dev` (and once against
`https://jgun-portfolio.pages.dev` and the returned per-deployment URL):

1. HTTPS serves with a valid certificate; `http://` redirects to `https://`.
2. `curl -sI https://studiomark.dev/` → 200, `cache-control: no-cache` (or
   CF default HTML policy), canonical `<link>` present in the HTML.
3. `curl -sI https://studiomark.dev/models/Default.glb` → 200 and
   the `_headers` cache policy is applied
   (`curl -sI .../assets/<any-hash>.js` → `max-age=31536000, immutable`).
4. `curl -s -o /dev/null -w "%{http_code}" https://studiomark.dev/og-image.png`
   → 200; paste the URL into a card validator (or a fresh DM) for the social
   preview.
5. Unknown path (e.g. `/nope`) → 404 status with the branded sheet.
6. Open `/torque-wrench/` and `/quiet-machine/` directly at desktop and narrow
   widths; confirm the work-in-progress label, scene readiness, essential controls
   and cross-page navigation, with no fatal browser errors or required-asset 404s.
   Verify the existing reduced-motion poster fallback. Use current route telemetry
   for runtime claims, not the legacy main-page LCD coordinates. Confirm `/`
   forwards to `/home/` and record the deployment identity.

The reusable focused browser check is:

```powershell
node scripts/smoke-studiomark.mjs --url=https://studiomark.dev --out=output/playwright/studiomark-publication
```

It checks publication usability, not full cinematic/alias acceptance. Torque's
unfinished reduced-motion path currently uses DOM story and labeled poster slots;
do not assume completed offline artwork. If iterating on this smoke harness,
`--case=reduced-torque-wrench` selects just that case without rerunning the others.

## Regenerating the social preview image

Edit `scripts/og-image-source.html` (1200×630, system mono fonts, no network
dependencies), serve it locally, screenshot the viewport at exactly 1200×630
into `public/og-image.png` (png, css scale), rebuild, redeploy. Current card
was rendered 2026-08-27 via the playwright MCP browser (68.5 KB).
