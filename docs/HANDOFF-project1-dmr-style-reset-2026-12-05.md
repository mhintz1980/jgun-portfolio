# Handoff: Project 1 — 7.62 DMR, style reset before beauty render (2026-12-05)

Supersedes the "next action" of `docs/HANDOFF-project1-dmr-scrub-walkthrough-2026-12-03.md`. Its hard boundaries still apply (repeated at the bottom).

## Where it stands

- **Built (scratch only, nothing committed):** `.scratch/project1-dmr-scrub/`
  - `build_playblast.py` builds the scene, with finish revisions v2–v8. **v7** is the last full EEVEE playblast and passed the critic. **v8** has preflight stills only, plus `v8/project1_dmr_exterior.blend`, the current scene.
  - Finish follows Mark's pick `refs/finish-reference-fde.png`: FDE receiver and handguard, black barrel and furniture, blued magazine. Color uses AgX with the "Medium High Contrast" look.
  - `export_manifest.py` writes `v8/walkthrough-manifest.json`. It has 4 chapters and 3 stations (muzzle, handguard, receiver), and every anchor is visible across its whole window.
  - `hud-dryrun.ts` runs the site's own `sampleWalkthroughAtProgress` + `layoutTorqueCallouts` code. It found 0 crossings, 0 dropped, 0 hidden and 0 offscreen callouts at 5 viewports. On 390×844 the leaders come out near vertical (median 87°), which Stage 4 must fix.
  - `draw_hud_overlay.py` makes a crude PIL mock (`v8/hud-overlay.png`), not the site styling.
- **Owner verdict (2026-12-05):** "done well, but the style is lacking … needs to be rockstar quality, for my portfolio." That covers **both** the render look and the HUD. No Modal money has been spent. Astra has not been called ("dont summon Astra yet").

## Why the style fell short (root cause)

1. No style skill was loaded. The run built straight from a generic 3-light studio with a gray floor and no compositing pass.
2. The `armament-video-director` "YouTube benchmark study" never happened. The Gemini export that drafted it (`C:\Users\Markimus\Downloads\gemini.google.com-Armament Video Skill Draft - Google Gemini.md`) shows every "extracted" number is a placeholder, including key 1.0 : rim 2.2 : fill 0.25. Stage 1 (`scripts/extract_benchmark.ps1`) has never been run.
3. The v1 skill included a step that v2 dropped: **pitch 3–4 distinct creative directions with 2–3 EEVEE hero stills each, and let Mark pick before building**. It also had an anti-anchor rule and a check of sibling subpages for the quality bar. The v1 benchmark list had a further reference that v2 also lost: Thomas Schwenke, "M16 and AR-15 - How firearms work!", http://www.youtube.com/watch?v=wMIBUIN30yU.

## Inputs gathered this session for the decision

| Source | What it gives |
|---|---|
| Research report: `C:\Projects\Research\topics\mechanical-animation\2026-12-05-cinema-grade-mechanical-animation-blender.md` | **Neither benchmark renders in Blender.** Rittman uses Cinema 4D + Corona/Redshift + After Effects, at 150–850 h per film. 3DGunner's M249 is footage from the *World of Guns* game, so it is a bar for **teaching order only**, not for look. The closest Blender peer is **Animagraffs**: collection opacity sliders driven from World custom properties, labels rendered as a separate pass, and QA from "consecutive frame triplets" ([workflow video](https://www.youtube.com/watch?v=OkadsUTl1Pw); captions in `sources/captions/`). Rittman's newest film, *Total Round Control* (2026-11-09, 164 s, built from manufacturer CAD), is the closest analogue to our job. Camera, lighting and slow-motion numbers have **no published source and must be measured by frame study**; the report ends with a frame-study checklist. Modal costs about **$5.30 per finished minute** on L4 (estimate). AgX Medium High Contrast stays the default until a swatch A/B against PBR Neutral and ACES 2.0. |
| `github.com/mhintz1980/blender-to-web` (Mark's repo; skills `blender-by-parts`, `blender-to-web`) | The method: **look pass first** (light and color locked on a stand-in before any detail), **fresh blind judges scoring frames against a local reference video** (`tools/blind_sheet.py --theirs refs/reference.mp4`), and a pass rule written before round 1. Lessons: judges always named *light, lens, the big moment, effects*, never the modelling, and a camera pitched down makes the background all floor. The quality bar is `docs/img/film.jpg` (an engine on a hangar set with haze and warm practical lights). |
| `scenario-blender-lighting-rendering` (`C:/Projects/skills-master/vendor/scenario-labs-skills/skills/dcc/blender/scenario-blender-lighting-rendering/SKILL.md`) | The best render-look skill in the library. Value separation checked desaturated, world strength 0 with a near-black rough floor, an 80 mm lens for boxy products, Cycles light groups rebalanced in the compositor, a light bloom/vignette finish, and measurable gates. |
| `.agents/skills/r3f-cad-cinematography/SKILL.md` (this repo) | Camera rules that carry over to Blender: elevated three-quarter view (azimuth 45–75°, elevation 18–30°), a ≥45° sweep on isolation fades, bullet-time at 0.10× with a 1.0× lead-in, foreground parallax, and HUD-safe framing (≤0.84 NDC, ≥8 px clearance). |
| `motion-webgl-inspiration` (`C:/Projects/skills-master/local/motion-webgl-inspiration/SKILL.md`) | The HUD and page layer: 3–5 live references, then a Reference Brief before code. |
| Benchmarks Mark named | **Matt Rittman** and **3DGunner**. URLs are in `armament-video-director` §4. |

## Exact next action

**Decision (Lead, 2026-12-05): do the YouTube frame study, scoped tightly, and download once for two uses: measurement, then blind-judge reference.**

0. **Mark first (blocking):**
   - (a) Upgrade yt-dlp. The installed 2026.08.19 fails with "Requested format is not available". Run `winget upgrade yt-dlp.yt-dlp` or `yt-dlp -U`. Mark installs packages himself; don't route around it.
   - (b) Give the go-ahead to download the videos for **private local study**. Rittman's descriptions bar redistribution.
1. **Stage 1 benchmark audit (about 1–1.5 h, no Modal cost).**
   - Run `armament-video-director/scripts/extract_benchmark.ps1 -KeepVideo` into `C:\Projects\CAD\Armament\benchmarks\`. That folder is outside every repo; never put it in `public/` or `.scratch/` of a deployable tree.
   - Videos: Rittman *Total Round Control* (`-4pQ_Vo3opk`), *AK-47* (`_eQLFVpOYm4`) and *Glock* (`V2RDitgCaD0`), plus 3DGunner *M249* (`DXKToGo7VEg`) for teaching order only.
   - Measure the report's frame-study checklist. Script the pixel sampling (black level, material values, shell opacity) with PIL. Read cut lists and moves from contact sheets and stills, keeping to about 12–15 stills per video.
   - Token estimate: about 150–250k for the vision reads. Quote it before starting.
   - Write the **measured** numbers into `armament-video-director` §5, replacing the placeholders.
2. **Pitch step (restored from v1).**
   - 3–4 distinct directions for the DMR, each with 2–3 EEVEE hero stills from the v8 scene.
   - Light them to the `scenario-blender-lighting-rendering` gates: world strength 0, near-black floor, value study and a compositor finish.
   - Frame them to the `r3f-cad-cinematography` camera laws.
   - Show Mark **one sheet**. He picks.
3. **Look pass, then blind rounds.** Use `blender-by-parts`: write the pass rule in a SCORE.md first. Fresh judges compare our draft frames with the local Rittman reference (`tools/blind_sheet.py --theirs`). Judges name light, lens, the big moment and effects.
4. **HUD track (in parallel, no render needed):**
   - Run `motion-webgl-inspiration`: 3–5 live references, then a Reference Brief.
   - Run `impeccable` for the callout styling in `TorqueInspectionOverlay`.
   - Fix the near-vertical leaders on 390×844.
5. Then the Modal quote (R7), beauty render, Stage 4 integration, and Stage 5. In Stage 5, fold the `blender-by-parts` look-pass and blind-judge method into `armament-video-director`.

Clone `https://github.com/mhintz1980/blender-to-web.git` to `C:\Projects\blender-to-web` when step 3 starts. A scratch clone of it from this session is not durable.

## Hard boundaries (unchanged)

- Rules R1–R9 are owner-approved. Modal (L4/L40S) is allowed, but **quote the cost before any paid beauty frames** (R7).
- On-screen labels are pattern-only. No brand names (PI-Arms, FUMA-K), logos, dimensions, GD&T or part numbers.
- R1/R2: no 3D model files in `public/` or `dist/armament/`. Every `dist/` file must be ≤ 24 MiB.
- Leave foreign uncommitted files untouched: `.skills.json`, `docs/HANDOFF-worktree-consolidation-2026-12-01.md`, `proto/merged/*` and `.scratch/ch03-*`. Never run `git add -A`, `git push` or `deploy-studiomark.ps1` without Mark's go.
- Benchmark footage stays local. Use it for frame study and blind judging only, and never redistribute or pack it.
- Astra rules on every visual effect before it counts as done. Mark has deferred that call for now.

## Ready-to-paste next-session prompt

```text
Workspace: C:\Users\Markimus\.buzz\REPOS\jgun-portfolio (branch main).

Read first:
1. AGENTS.md
2. docs/HANDOFF-project1-dmr-style-reset-2026-12-05.md (this handoff; it supersedes the 2026-12-03 handoff's next action)
3. C:\Projects\Research\topics\mechanical-animation\2026-12-05-cinema-grade-mechanical-animation-blender.md (focus on "Who sets the bar", "Workflows" and "Frame-study checklist")
4. C:\Projects\skills-master\local\armament-video-director\SKILL.md

Goal: raise Project 1 (the 7.62 DMR scroll-scrub walkthrough on /armament/) to portfolio "rockstar" quality before any Modal spend. Mark judged the v8 render and the HUD mock "well done but the style is lacking".

Exact next action: confirm with Mark that (a) yt-dlp has been upgraded and (b) he approves downloading the 4 benchmark videos for private local study. Then run the Stage 1 benchmark audit exactly as the handoff's "Exact next action" step 1 describes, and quote the token estimate first. Save measured numbers into armament-video-director §5. After that, pitch 3–4 directions with 2–3 EEVEE stills each, shown on one sheet. Do not render beauty frames or call Astra until Mark says so.

Hard boundaries: R1–R9 (quote Modal cost before beauty frames); pattern-only labels (no brands, logos, dimensions or part numbers); no 3D files in public/ or dist/armament/, and every dist/ file ≤ 24 MiB; benchmark footage stays local and is never redistributed; leave the foreign uncommitted files untouched (.skills.json, docs/HANDOFF-worktree-consolidation-2026-12-01.md, proto/merged/*, .scratch/ch03-*); no git add -A, git push or deploy without Mark's go.
```
