# Handoff — rebuild the drawing precompute at cache version 9 · 12 December 2026

**Workspace:** `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio`, branch `main`.
**Base for this session:** `eb753cab`. **Committed this session:** `c97b9c7a` (visual pass plus
the three owner-directed fixes), then this handoff. Pushed to `origin/main`.
**Approval state:** the owner authorized commit and push. **No deployment is authorized yet.**
The owner said: finish the version-9 precompute rebuild, *then* "we can deploy". Owner visual
acceptance of the visual pass, of the evidence-panel timing, and of the part-number purge is still
open — committing and pushing are not visual acceptance.

## Next action — one step

Rebuild `public/drawing/jgun-sheet-v2.bin.gz` at cache version 9 with real Chrome/GPU
(`node scripts/precompute-drawing.mjs http://localhost:5173` against a running dev server), confirm
`"cacheVersion": 9` in `public/drawing/jgun-sheet-v2.evidence.json`, then run `npm run check`.

Nothing else needs building. The page is correct without it — it live-bakes the sheet — so this is a
performance and consistency step, not a correctness fix.

## Done this session (`c97b9c7a`)

- **Inspection evidence panel window.** It no longer appears at the start of the Inspection chapter.
  Absent for the whole cutter sequence, revealed with the shaft's first warm FEA gradient (subject
  15.0 s, 0.6 s intro ramp), retired at Stage 1 mesh 35.0 s as before. `schedule.ts` owns both edges;
  `TorqueHUD` writes opacity plus `data-shown` on discrete quantized subject-clock crossings, holds
  its last state when the overlay port has no sample (the old code forced the panel visible), and the
  CSS base keeps the box hidden so chapter entry cannot flash it. Boundaries pinned in
  `schedule.test.ts`; measured in a `.695`–`.830` browser sweep (8 cutter samples hidden, first shown
  at `.735` / 15.5 s, 11 window samples at opacity 1, retired by `.800` / 36.2 s).
- **No part or assembly numbers in viewer text** (owner: "critical"). Removed from HUD copy and the
  evidence header, chapter bodies, callout cards and their `aria-label`, captions, the shaft
  transcript, still `alt` text, beat copy, the baked sheet's Detail B note, its four leader labels and
  general note 2, plus the homepage chapter kicker, rear-extraction chain, inspection overlay labels,
  tolerance-station designation lines and the `OCCURRENCE:` readout. Catalog tokens remain the
  internal key only. `<AKP>`+6-digit guard: `src/scene/torque-wrench/viewerCopy.test.ts`.
- **End card deleted outright.** Nav row, colophon, their CSS and `PrivatePageNav.tsx` are gone; the
  shared `shell-nav-endcard` styles stay for the quiet-machine page. Consequence: the page has no
  route to The Quiet Machine or the homepage until navigation returns as HUD controls (TODO.md, JG-040).
- **Orphaned precompute no longer downloaded.** The loader reads the 4.7 KB bake evidence beside the
  container and skips the container when its published `cacheVersion` does not match, reading a clone
  and failing open on any manifest problem. Local measurement: 4,205,481 bytes before, 4,728 after.

## Why version 9 is owed

The purge changed sentence content drawn onto the sheet, so `DRAWING_CACHE_VERSION` moved 8 → 9
(`src/scene/drawing/sheet/drawingCache.ts`). The shipped container is version 8 and is now rejected:
the page live-bakes the cleaned sheet, which is correct but slower than the shipped fast path. The
loader's new evidence preflight keeps that mismatch from costing visitors the download.

## Doing the rebuild

1. Start the dev server: `npm run dev -- --port 5173 --strictPort` (the script defaults to 5173).
2. Back up the current asset first — the script invalidates the previous evidence before it writes,
   so a failed run leaves the directory in a half state:
   copy `public/drawing/jgun-sheet-v2.bin.gz` and `public/drawing/jgun-sheet-v2.evidence.json` to
   `.scratch/precompute-backup/`. A copy of both is already in `.scratch/pn-audit/backup-v8*.{gz,json}`
   from this session.
3. `node scripts/precompute-drawing.mjs http://localhost:5173`.
   It uses installed Chrome with real GPU on Windows and falls back to bundled Chromium (SwiftShader)
   if that fails — the fallback starves the main thread and is described in the script as unable to
   finish. It captures with `?drawingCache=bypass` and waits up to 120 s for `window.__sheetStats`
   to publish segments.
4. **Known snag, not yet explained.** An attempt this session against the same dev server on `:5199`
   timed out at the `measure` step (script line 50) waiting for that first sheet-stats publication.
   The asset and its evidence were left untouched. Two candidate causes to check first: the opening
   hero was removed during this visual pass, so the sheet may no longer bake at load without being
   scrolled into the drafting chapter; and the run happened while Vite was hot-rebuilding. If the page
   does not bake the sheet on load, scroll it into the drafting chapter (story progress ≈ `.05`–`.12`)
   inside `measure()` before waiting, rather than relaxing the timeout.
5. Confirm `"cacheVersion": 9` and `"status": "verified"` in the evidence JSON, and that
   `gzipBytes` is in the same 4.2 MB range as before.
6. `npm run check` with `VITEST_MAX_WORKERS=3`. Three suites read the shipped container as a fixture —
   `privateDrafting.test.ts`, `breakthroughGeometry.test.ts`, `portalGeometry.test.ts`. Regenerating on
   different hardware can change hidden-line output; if a geometry assertion moves, compare against the
   previous asset and record the difference. Do not weaken the thresholds — the baseline is measured
   reality from the real CAD.
7. Once it passes, `privateDrafting.test.ts`'s guarded label sub-line assertions become active again —
   remove the `if (sub)` guard and its comment so the full movement is asserted.
8. Verify the fast path is actually taken in a browser: the evidence request returns `cacheVersion: 9`,
   the container is then fetched, and the sheet renders without a live bake. Check the drafting frame
   for part numbers again — the rebuilt sheet must stay clean.

## Known limitations after this work

- The visual pass committed here has not been visually accepted, and the deployment itself is not
  authorized. Publication is the owner's call after the rebuild.
- Sustained 60 fps, real phone behaviour and the existing narrow/phone Inspection cascade framing
  (JG-040 follow-up, 2026-11-05) remain unverified. A first-pass hitch during the ring close-up was
  recorded earlier and is untouched by this session.
- `verify-torque-static*.mjs` and `verify-torque-drawing-integration.mjs` still look for
  `.torque-footer` / the old end card and for a `jgun-sheet-v2.bin.gz` request. They are completion
  evidence for earlier tickets and were not re-run; expect them to report the footer as missing until
  they are refreshed or retired. `npm run check` does not run them.
- The evidence preflight adds one small request (4.7 KB) before the container when the container *is*
  current. That is deliberate: it buys protection for every future cache-version bump.

## Suggested skills

`asset-and-bundle-hygiene` for the precompute/deploy boundary, `webgl-telemetry-verifier` for the
fast-path and sheet checks, `verify-jg` before writing any new verifier, and
`r3f-cad-cinematography` only if the rebuild surfaces a framing question.

## Tooling manifest

| Phase | Tools and versions | Purpose | Owner staging |
| --- | --- | --- | --- |
| Resume | Git 2.56.0.windows.1, ICM 0.11.5 | Local checkout, recall | Use this checkout |
| Rebuild | Node 26.13.1, npm 11.20.0, Vite 7.3.6, installed Chrome with real GPU | Regenerate the v9 container | Chrome must be installed; bundled Chromium cannot finish |
| Verification | Vitest 4.1.11, TypeScript 5.9.3, Biome 2.6.6, Playwright 1.56.1 | Checks and browser probes | Use three test workers |
| Deploy | Cloudflare Pages direct upload | Publication | **Not authorized** — owner decision after the rebuild |
| Not used | Blender, Modal, asset conversion | Outside this pass | Nothing to stage |

## Ready-to-paste prompt

```text
Work in C:\Users\Markimus\.buzz\REPOS\jgun-portfolio on main. Read C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\HANDOFF-torque-v9-precompute-2026-12-12.md.

Next action: rebuild public/drawing/jgun-sheet-v2.bin.gz at DRAWING_CACHE_VERSION 9 with real Chrome/GPU, following the "Doing the rebuild" steps in that handoff. Confirm "cacheVersion": 9 in public/drawing/jgun-sheet-v2.evidence.json, then run npm run check with VITEST_MAX_WORKERS=3 and report the real result. Do not weaken any geometry threshold; record differences against the previous asset instead.

Boundaries: commit and push of the rebuild are fine. Do NOT deploy — the owner said the deploy decision comes after the rebuild, and it is still unapproved. Owner visual acceptance of the visual pass and of the three 2026-12-12 rulings is open. Preserve .scratch/ and back up the current container and evidence before the script writes.
```
