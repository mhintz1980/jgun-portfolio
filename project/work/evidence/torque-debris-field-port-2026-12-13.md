# Torque-wrench debris field + shockwave, ported onto current main

December 13, 2026. Local branch `feat/debris-field-port` from `main` at `5058b283`. Not deployed; no
owner visual acceptance claimed.

The original work lived on `feat/torque-debris-field` (Nov 11–12), which is 133 commits behind `main`
and also carries the JG-041 showreel lane and a rejected metrology bench. Only the debris/shockwave
work was extracted.

## Taken

- `src/scene/torque-wrench/shardDome.ts` (+ test) — 360° authored shard field: golden-angle azimuth
  spread blended with the natural outward direction, three strata (near-miss shell 3.5–11 cm in
  front of the lens, mid-field sightline debris, outer vanguard past the camera orbit), deterministic
  hashing, raised apex bands (`SHARD_CENTER_APEX` 0.27–0.40, `SHARD_EDGE_APEX` 0.09–0.18).
- `src/scene/drawing/sheet/breakthroughGeometry.ts` — fragment band 25–128 → **110–320**, target
  32 → 156, seed inset 0.0006 → 0.00035, radial max 0.8 → 1.15, lift max 1.0 → 1.35, spin max
  6 → 12, delay max 0.1 → 0.08, and the non-collapsing span adaptation in `placeSeeds`. Measured on
  the tracked v9 container: **214 fragments**.
- `src/scene/torque-wrench/privateSheetRuntime.ts` — `SHOCKWAVE_GLSL` (triple concentric ring with
  azimuth modulation, wake, radial envelope, stock ripple), `uShockCenter` at the torn contour
  centre, `uWaveTime` from the opening clock, pressure ripple in the sheet vertex shader, ring glow
  in the paper/shard fragment shader, and the shard drive model (`shock` + `surge` + post-orbit
  `post`) that replaces the old sin-pi suspension and its fall.
- `scripts/verify-page-cinematography.mjs` — `expectedAt` now integrates the same drive model, so
  the shatter gate keeps proving the rendered shards against the bake inputs.
- `src/scene/torque-wrench/privateSheetRuntime.test.ts` — the final-state assertion follows the new
  drive (`z > 0.35` rather than falling below −0.12).

## Owner tuning: bigger blast wave

After seeing the port, Mark asked for a bigger shockwave. The ring front now starts at 0.45 m at the
orbit start (was 0.34 m), the rings are thicker (`w1` 0.034 + 0.026·prog), ring/wake weights are
higher (2.2 / 1.25 / 0.75, wake 0.45), the stock ripple is 20 mm, and the wave continues across the
walnut desk (`+0.9` on the desk shader) after it leaves the paper. The desk vertex shader keeps its
own geometry: the paper-displacement strip now matches the ripple line so the desk never inherits the
sheet flex.

## Deliberately excluded

The metrology bench and props (`MetrologyWorkbenchProps.ts`, 985 lines) that the same branch carried
— the owner had ruled them below portfolio quality. Portal lightning (`portalLightning.ts`), the
split shatter playback/atmosphere modules and the browser playback harness are separate features and
were not merged. The retired `DrawingLinework` page changes are irrelevant: main's sheet runs on the
private runtime. No showreel/JG-041 commit was taken.

## Verification

- `VITEST_MAX_WORKERS=3 npm run check`: Biome, `tsc --noEmit`, **137 files / 1,598 tests**, Station 2
  contract — exit 0.
- `shardDome.test.ts` (5 tests) loads the tracked profile, rebuilds the geometry and asserts >120
  fragments, the near-miss band, and that more than 65% of shards race past the camera radius after
  the orbit.
- Browser probe (`node .scratch/verify-debris-port.mjs`, 1440×900, installed Chrome/ANGLE D3D11):
  tier full, `basePrecomputed: 1`, sheet baked, no page errors; the opening curve is unchanged
  (progress .445 → fracture .68, matching the branch's own recorded samples), and the renderer keeps
  ~290 calls / 1.8 M triangles through the rupture. The shader compiles with no `THREE.WebGLProgram`
  error.
- Stills: `.scratch/debris-port-shots/{breakthrough,orbit,post}.png`.

## Open

Not deployed and not owner-reviewed. The shockwave is a thin glow rather than a dominant ring at the
progress values main now uses (fracture is already .49 at the orbit start, as the source branch
recorded); whether that reads strongly enough is a visual judgement, not a test result. Portal
lightning and the metrology environment remain unported.
