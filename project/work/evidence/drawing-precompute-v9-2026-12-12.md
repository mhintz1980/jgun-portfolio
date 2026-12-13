# Drawing precompute rebuilt at cache version 9

December 12, 2026. Local work-in-progress; no deployment. Owner visual acceptance of the visual
pass and of the three 2026-12-12 rulings remains open.

The 2026-12-12 part-number purge changed sentence content drawn onto the sheet, so
`DRAWING_CACHE_VERSION` moved 8 → 9 and the shipped container was version-rejected at load. This
rebuild regenerates `public/drawing/jgun-sheet-v2.bin.gz` from a live bake on the private
`/torque-wrench/` page with installed Chrome and real GPU.

## Why the first attempt timed out

Two causes, both in the tooling rather than the scene. The script defaulted to `http://localhost:5173`
and the site root now redirects to `/home/`, which never mounts the sheet. It also waited for
`window.__sheetStats`, which only the retired legacy `DrawingLinework` page publishes; the private
runtime publishes `torque-sheet-ready` and `window.__torqueWorld.snapshot().sheet`. A fresh-context
probe confirmed the sheet bakes fully at scroll 0 (`sheet.baked: true`, 226,783 segments) while
`__sheetStats` stayed null, so scrolling into the drafting chapter was not needed.

## Script changes (`scripts/precompute-drawing.mjs`)

- Base URL defaults to `http://localhost:5173/torque-wrench/`, with the redirect and readiness
  reason recorded in the header.
- Readiness now listens for `torque-sheet-ready` and falls back to polling the world snapshot; the
  legacy `__sheetStats` path is kept only as a compatibility fallback.
- Installed-container detection reads `stats.basePrecomputed`. The private page reports
  `stats.precomputed: 0` by design because `applyPrivateSheetContent` maps the sheet after the
  cached composition; this is recorded in the evidence `method` field.

## Measured result

Playwright, installed Chrome 158.0.8127.109, ANGLE/D3D11, AMD Ryzen 7 8745HS (Radeon 780M),
1440 × 1000 at DPR 2. Fresh-context live bake with `?drawingCache=bypass`, then fresh-context
precompute load and same-context reload.

| Field | v8 (2026-10-08) | v9 (2026-12-12) |
| --- | --- | --- |
| `cacheVersion` | 8 | 9 |
| `status` | verified | verified |
| Container bytes | 16,560,736 | 16,560,664 |
| Gzip bytes | 4,205,481 | 4,205,441 |
| Live bake to stats | 6,795 ms | 6,183 ms |
| Precompute load to stats | 4,116 ms | 3,380 ms |
| Warm reload to stats | 4,072 ms | 3,362 ms |
| Segments / fills / texts | 226,783 / 21 / 254 | 226,783 / 21 / 254 |

Geometry is byte-identical: `segs`, `fills`, `marks` and `profile` compare equal, and the key's
geometry hash (`ab313a48…`) is unchanged. Only the layout hash moved, because `layoutKey` embeds
`DRAWING_CACHE_VERSION`. Seven text rows changed, all from the purge:

- `INPUT SHAFT SUN GEAR — P001835` → `INPUT SHAFT SUN GEAR`
- `P000245 · MULTI-STAGE PLANETARY` → `MULTI-STAGE PLANETARY`
- `P000420 · ⌀2.525 H7/k6` → `⌀2.525 H7/k6`
- `P003068 · 2-SPEED` → `2-SPEED`
- `P000095` → `SQUARE DRIVE`
- `PROJECT:  HIGH-PRECISION INDUSTRIAL TORQUE GUN` → `… TORQUE WRENCH`
- note 2 `… P003069 JOURNALS IN P000245.` → `… JOURNALS IN HOUSING.`

No geometry threshold was touched. `privateDrafting.test.ts`'s guarded label sub-line assertions are
now unconditional, as the handoff required.

## Fast path verified

`node .scratch/verify-v9-fastpath.mjs` against the dev server: the evidence request returns
`cacheVersion: 9`, `status: verified`; the container request returns 200; the sheet publishes in
4,384 ms with `basePrecomputed: 1` (installed container used, no live bake) and 226,783 segments.
The 254 baked sheet text rows and the drafting-frame DOM at narrative progress .126
(`drafting-input-note`) carry no `[AKP]` + six-digit token.

## Checks

`VITEST_MAX_WORKERS=3 npm run check`: Biome, `tsc --noEmit`, 137 files / 1,597 tests, Station 2
contract — exit 0. Run once before and once after removing the test guard.

## Artifacts

- Backup of the v8 container and evidence with SHA-256:
  `.scratch/precompute-backup/v8-jgun-sheet-v2.{bin.gz,evidence.json}` and `SHA256SUMS.txt`
  (container `8d4a3d10…`, evidence `3de7c90f…`). `.scratch/pn-audit/backup-v8.*` also exists.
- Bake log: `.scratch/precompute-v9.log`. Check logs: `.scratch/check-v9.log`,
  `.scratch/check-v9-final.log`. v8↔v9 diff: `.scratch/diff-precompute-v8-v9.mjs`.
- Probes: `.scratch/verify-v9-fastpath.mjs`, `.scratch/probe-sheet-load.mjs`.

## Deployment

Deployed 2026-12-12 as Cloudflare Pages production `4da833b1-af69-44dc-bbe4-27404be19db8`
(`https://4da833b1.jgun-portfolio.pages.dev`, production branch `main`, source `464bb17b`, code
`d45c8091`) after Mark reviewed the local `:5173` build and said "Looks good" / "go ahead and deploy
it". The first upload, `062d15aa`, shipped the torque work correctly but replaced the reticle
homepage because the standard deploy script did not apply the `proto/merged` homepage overlay; the
corrected deployment restores the exact previous homepage (byte-identical `home/index.html`) and the
script now applies the overlay and fails closed without it. The upload ran through
`scripts/deploy-studiomark.ps1 -SkipSync` (typecheck, 137 files / 1,597 tests with `--maxWorkers=1`,
production build, homepage overlay, launch gate: 3,078 files, 183.86 MB, zero M249, zero armament 3D,
all ≤ 24 MiB). Live verification: `www.studiomark.dev/torque-wrench/` returns 200 with
`assets/torque-wrench-CGgbD1wZ.js`; the evidence endpoint returns `cacheVersion: 9`,
`status: "verified"`; the served container is byte-identical to the committed asset
(SHA-256 `54e9af31…`); `/home/` is byte-identical to the previous reticle homepage; `/quiet-machine/`
returns 200. Rollback target is `c8f1c55a-61b1-43ed-8606-450697837c01` (source `7ac6f8f`).

## Not claimed

Sustained 60 fps, real phone behaviour and the narrow/phone Inspection cascade framing remain
unverified, as recorded in the preceding handoff, and the deferred JG-040 HUD/navigation work is not
part of this release.
