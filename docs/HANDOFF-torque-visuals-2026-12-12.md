# Torque wrench visual adjustments · 12 December 2026

## Next action

Ask Mark **“What visual adjustment would you like next on /torque-wrench/?”** Wait for his answer before making changes. The observations below are context, not a queue of fixes.

## Workspace and approval

Use `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` on `main`. The base was `eb753cab0a`. This handoff is the only committed change from this session. **The current scene lives in this checkout.** A clean checkout of the handoff commit will lack the visual changes. Preserve the 19 modified files, six untracked files and ignored `.scratch/` material. Check `git status --short` before resuming.

The visuals are a local work in progress. Mark has not given final visual approval or authorized a push or deployment. DeepSeek Flash on high effort reviewed the scroll and rendering work. Keep the existing toolchain in place.

## Done locally

- Removed the legacy opening and closing hero, its scroll bindings and the obsolete top navigation row. The StudioMark link goes home. The accessible heading, chapter controls and footer remain.
- Prepared the sheet and transition shaders earlier, including the transparent and portal-light variants. In `warmComposerPrograms.ts`, the offscreen target matches the composer's shader selection. Prepare once both the sheet and ring are ready, regardless of arrival order.
- Added two interruptible camera orbits. `shatterOrbit.ts` uses Lenis on the existing GSAP ticker. `scrollPacing.ts` maps story progress to document distance. `bulletTime.ts` controls camera and subject timing. The mechanical sequence is unchanged.
- Used `C:\Projects\Misc\portal-ref.png` to guide the curled paper edge, blue seam, branching light and dark rock in `privateSheetRuntime.ts` and `privatePitMaterial.ts`.
- Added stationary workshop lights and suspended dust for depth in `BackgroundWorld.tsx` and `workshop.ts`. The workshop stays visible as the desk, sheet and nearby CAD fade. Keep some moving light pools visible during breakthrough. In `InspectionDirector.ts` the ring camera now sweeps continuously through the midpoint at .481.

Scene files above are under `src/scene/torque-wrench/`.

## In progress and how to replay

The next creative choice belongs to Mark. There is no technical blocker. After he selects a change, check [the local route](http://localhost:5199/torque-wrench/). If offline, run `npm run dev -- --port 5199 --strictPort` from the workspace. Use localhost.

| Shot | Forward crossing in story progress | Duration | Local comparison in `.scratch/wrench-perf/` |
| --- | --- | --- | --- |
| Drawing breakthrough | .430 to .452 | 2.4 s | `work0.445.jpg`, `work0.457.jpg` |
| Ring close-up | .4768 to .485 | 1.75 s | `studio0.478215.jpg` at Mark's annotation, `studio0.481.jpg`, `studio0.484.jpg`, `studio-narrow.jpg` |

For playback, scroll back before the start, then cross it with a forward wheel or touch gesture. Seeking straight into a shot skips the automatic orbit. For stills, map progress with `torqueScrollFraction(p)`. Check Escape, reverse input, clicks and chapter seeks release control. Reduced motion bypasses automatic playback.

## Verification and known limits

- Final local `npm run check` with `VITEST_MAX_WORKERS=3` passed after the presentation changes. Biome, TypeScript, 1,581 tests in 136 files and the Station 2 contract passed. See `.scratch/wrench-perf/handoff-check.log`. Earlier unrestricted runs timed out in cadGate and v16Materials.
- Profiling implicated WebGL program queries. Before the final workshop pass, the worst first-pass breakthrough frame improved from 1,534 ms to 116 ms locally. The first ring pass still had a 500 ms outlier. Compare cold and repeat runs separately. Sustained 60 fps and real phone behavior remain unverified.
- A later 1280 × 642 Chromium wheel test recorded 67 frames in 1.72 seconds and reached the mapped ring endpoint. The 390 × 844 test used emulation. Timing and framing still need Mark's visual judgment.
- Wait for `window.__torqueWorld.snapshot().ready` and `sheet.baked`, plus `ring.ready` for the close-up or `inspection.ready` for the shaft. Keep snapshot calls outside measured frames.

## Records and suggested skills

- Local measurements and review notes live in `project/work/evidence/torque-orbit-2026-12-12.md`. ICM topic `context-jgun-portfolio` has the performance, replay and visual handoff notes dated December 12.
- Project facts and work IDs live in `AGENTS.md` and `project/README.md`. Read `TODO.md`, `project/context/architecture/animation-spec.md` §5–5.4 and `project/context/owner-specs/evolving-portfolio-and-visual-review-2026-10-31.md` for project context.
- Cross-project tasks live in the Research repository's `projects.json`, rendered into `NOW.md`. Research findings live under `Research/topics/`. This handoff leaves the tracker unchanged.
- Read the local `r3f-cad-cinematography` skill before camera, HUD or timing work. Use `r3f-scroll-performance-guard` for scroll changes, `webgl-telemetry-verifier` for runtime checks and `motion-webgl-inspiration` for visual reference work.

## Tooling manifest

| Phase | Tools and versions | Purpose | Owner staging |
| --- | --- | --- | --- |
| Resume | Git 2.56.0.windows.1, ICM 0.11.5 | Local checkout and recall | Use this checkout |
| Preview | Node 26.13.1, npm 11.20.0, Vite 7.3.6 | Serve the local route | Existing install |
| Visual pass | Three.js 0.185.1, React Three Fiber 9.7.0, Lenis 1.3.26, GSAP 3.15.0 | Render and scroll | No upgrades staged |
| Verification | Playwright 1.56.1, Biome 2.6.6, TypeScript 5.9.3, Vitest 4.1.11 | Replay and checks | Use three test workers |
| Not used | Blender, Modal, asset conversion, publishing tools | Outside this visual pass | Nothing to stage |

## Ready-to-paste prompt

```text
Work in C:\Users\Markimus\.buzz\REPOS\jgun-portfolio on main. Read C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\HANDOFF-torque-visuals-2026-12-12.md.

Ask me “What visual adjustment would you like next on /torque-wrench/?” Wait for my answer before editing. Preserve the uncommitted work and .scratch/. No push or deployment is authorized.
```
