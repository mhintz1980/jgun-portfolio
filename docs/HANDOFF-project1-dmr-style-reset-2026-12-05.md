# Handoff: Project 1 — 7.62 DMR, style reset before beauty render (2026-12-05)

Supersedes the "next action" of `docs/HANDOFF-project1-dmr-scrub-walkthrough-2026-12-03.md`. Its hard boundaries still apply (repeated at the bottom). Revised the same day after Mark's reply, adding the goal below, research run 2 and the wider study scope.

## Goal (Mark, 2026-12-05, verbatim intent)

A **studio-quality video of about 30 seconds** that shows video-creation ability and armament-design skill together. The firearm is only the subject of the armament page. What the page sells is **Mark's ability to deliver high-quality work**: "In a world full of single purpose tools, I'm a swiss army knife." Every choice gets judged on whether it shows range and finish, not on gun accuracy alone.

What Mark wants to see, regardless of software:

- **Lens:** focal-length choices, depth of field and rack focus, motion blur.
- **Type:** animated text, leaders and spec callouts with real effects (typewriter, laser etch and the like), with **sound** to match.
- **Editing:** cuts between angles and the transitions joining them.
- **Close-ups:** macro shots of interesting details.
- **Motion:** components moving realistically during disassembly; exploded views carried by camera orbits and zooms.
- **Environment:** a set or environment built procedurally (geometry and shader nodes), not a gray floor.

### Decided (Mark, 2026-12-06): one master edit, two cuts

A 30 s film with synced typewriter or etch sound is a different thing from the silent scroll-scrub with a DOM HUD that the 2026-12-03 plan builds, because a scrubbed video cannot carry synced sound. Mark approved making both from one master edit and the same renders:
- **(a) The film:** 30 s with sound and baked-in type, played on the page and usable as a reel.
- **(b) The scrub cut:** reuses the shots, silent, with the live DOM HUD.

Every direction on the pitch sheet must work in both cuts. Constraints to plan around:
- **R2 file cap:** every `dist/` file must be ≤ 24 MiB. A 30 s 1080p film with audio fits only if the whole file stays under about 6 Mbps. Either encode it to that budget or host the film outside `dist/`, which is Mark's call.
- **Frame count:** 30 s is 720–900 frames, against 360 for v8. At the report's estimate of about $5.30 per finished minute, that is roughly $2.50–3 per full pass. **Budget $5–15 with re-renders**, which fits inside the $30/month Modal ceiling. Modal stays **off** until Mark says go.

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

**Decision (Lead, 2026-12-05, revised): widen the reference set with a paid research run, then frame-study a tiered shortlist. Download once and use the footage twice: first for measurement, then as the blind-judge reference.**

0. **Unblocked (done 2026-12-05):**
   - **yt-dlp upgraded to 2026.12.06.** It is a **uv tool**, so `winget` can't see it. Upgrade it with `uv tool upgrade yt-dlp`. A 1080p simulate on `-4pQ_Vo3opk` passed.
     - It warns that no JS runtime was found. This doesn't block anything. If formats go missing, add `--js-runtimes node` or install deno.
   - **Mark approved downloads for private local study** of the benchmark videos and of any films research run 2 shortlists.
   - **Mark has not approved Modal rendering.**
1. **Research run 2: credits approved by Mark.** Run it before the frame study, or in parallel with the Rittman downloads, which can start right away.
   - Run it with the `last30days` skill from `C:\Projects\Research`. Save under `topics/mechanical-animation/` with a new date suffix.
   - **Turn the spend back on.** `sources/last30days-run.sh` exports `SCRAPECREATORS_API_KEY=disabled-no-spend`, `LAST30DAYS_REDDIT_SC_MIN_ITEMS=0` and `LAST30DAYS_YT_SC_MIN_ITEMS=0`, which override any real key. Copy the script, drop those exports, and take `youtube_comments`, `instagram`, `tiktok` and `pinterest` out of `EXCLUDE_SOURCES`, since that is where motion design is posted.
   - **Check the key first.** Run `doctor --cached --json` and confirm ScrapeCreators shows as configured (`has_scrapecreators`). "Configured" in the first report is not proof of a key. If it is missing, tell Mark; don't route around it.
   - **Spend cap.** Run at default depth first, then report the engine's 💳 credits line. **Ask Mark before any `--deep` or repeat run.** No price has been verified, so don't quote one.
   - **Make the research software-agnostic**, since tools don't matter, only results. Send one query per category:
     1. Product and CGI commercial cinematography (lens, depth of field, motion blur)
     2. Firearm and mechanical 3D breakdown animation
     3. Exploded views driven by orbit and zoom moves
     4. Kinetic type and HUD callouts with sound design (typewriter, laser etch, scramble or decode)
     5. Macro detail shots on hard-surface products
     6. Transitions between angles in product films
     7. Procedural environments in Blender (geometry and shader nodes)
   - **Recency is not the point** for a reference shortlist. Use a longer `--days` window, plus a plain web-search lane for Vimeo, Behance and ArtStation product films and motion-design studio reels, which last30days probably doesn't reach.
   - **Output:** a shortlist of **6–8 reference films** (URL, why it earns a place, which categories it covers) grouped by category, plus the techniques and tools behind each, with Blender equivalents where they exist.
   - **Retry what failed last time:** blender.org returned 403, so read the 5.3 release notes (motion blur, light linking, color management) through another route, such as the browser or a GitHub mirror.
2. **Frame study, tiered (no Modal cost).**
   - **Downloads:** run `armament-video-director/scripts/extract_benchmark.ps1 -KeepVideo` into `C:\Projects\CAD\Armament\benchmarks\`. That folder is outside every repo; never put it in `public/` or the `.scratch/` folder of a deployable tree.
     - **Keep the audio:** use format `bv*[height<=1080]+ba`. Without audio the sound rows can't be measured.
   - **Deep pass (3–4 films):** Rittman *Total Round Control* (`-4pQ_Vo3opk`) plus the 2–3 strongest picks from run 2.
   - **Contact-sheet skim (the rest):** Rittman *AK-47* (`_eQLFVpOYm4`) and *Glock* (`V2RDitgCaD0`), 3DGunner *M249* (`DXKToGo7VEg`) for teaching order only, and the remaining run 2 picks.
   - **Measure the report's frame-study checklist, plus these rows Mark added:**
     - [ ] Text effects: typewriter, laser-etch or decode reveal; characters per second; and how the reveal is timed against its SFX
     - [ ] Sound: SFX onset times against picture events, via ffmpeg `silencedetect`/onset detection on the audio track, or caption timing at minimum; music beds and level changes
     - [ ] Transition style per cut between angles (match cut, whip pan, light wipe, focus pull, hard cut) and its frame count
     - [ ] Macro close-ups: focal length estimate, how shallow the focus is, how long they hold, which details get chosen
     - [ ] Disassembly realism: order, ease-in/ease-out, small settles or overshoot, whether parts rotate as they come free
     - [ ] Exploded views: orbit degrees and zoom while exploding, part stagger in frames
     - [ ] Environment: what the set is (procedural floor, haze, practical lights, background depth) and its value against the hero
   - Script the pixel sampling (black level, material values, shell opacity) with PIL. Read cut lists and moves from contact sheets and stills: about 12–15 stills per deep film, one contact sheet per skimmed film.
   - **Token estimate:** about 40–60k per deep film and about 10k per skim, so roughly **250–350k** for 4 deep and 4 skimmed. Quote the figure before starting.
   - Write the **measured** numbers into `armament-video-director` §5, replacing the placeholders.
3. **Pitch step (restored from v1).**
   - Show for each direction how it plays in both cuts (the film and the scrub).
   - 3–4 distinct directions for a **30 s** DMR piece, each with 2–3 EEVEE hero stills from the v8 scene plus a one-line beat list (shots, type effect, transition style, environment). Each direction must show range across lens, type, editing and environment, not just a new light setup.
   - Light them to the `scenario-blender-lighting-rendering` gates: world strength 0, near-black floor, value study and a compositor finish.
   - Frame them to the `r3f-cad-cinematography` camera laws.
   - Show Mark **one sheet**. He picks.
4. **Look pass, then blind rounds.** Use `blender-by-parts`: write the pass rule in a SCORE.md first. Fresh judges compare our draft frames with the local reference films (`tools/blind_sheet.py --theirs`). Judges name light, lens, the big moment and effects.
5. **Type, HUD and sound track (in parallel, no render needed):**
   - Run `motion-webgl-inspiration`: 3–5 live references, then a Reference Brief.
   - Run `impeccable` for the callout styling in `TorqueInspectionOverlay`.
   - Fix the near-vertical leaders on 390×844.
   - If Mark picks the film cut, design the baked-in type effects and the SFX list from the measured timings.
   - Sourcing SFX or music, licensed or generated, is a separate ask to Mark. Nothing is installed or bought without his go.
6. **Render backend: compare before quoting.** Mark's Google subscription gives a **Google Colab MCP** with Google cloud GPUs and TPUs, dozens of hours a month at no extra cost. It may beat Modal, so check it first:
   - Is the MCP available to the session? Run `mcporter list`, or look for it among the session's tools. If it is missing, tell Mark; don't set it up around him.
   - Which GPUs are offered, and does Blender 5.3 Cycles run headless on them? TPUs can't run Cycles, so they only fit tasks like encoding or analysis.
   - What are the session time limits? Can our packed-code, frame-number-only renders run in chunks that resume?
   - Is the output deterministic against Modal L4? Use the report's two-container hash test.
   - Render one hero frame on each backend and compare time and pixels, then recommend one.
   - Rendering still needs Mark's go, whichever backend wins.
7. Then the render quote (R7: 720–900 frames; Modal budget $5–15, Colab quota hours), the beauty render, the edit and sound mix, Stage 4 integration, and Stage 5. In Stage 5, fold the `blender-by-parts` look-pass and blind-judge method into `armament-video-director`.

Clone `https://github.com/mhintz1980/blender-to-web.git` to `C:\Projects\blender-to-web` when step 4 starts. A scratch clone of it from this session is not durable.

## Hard boundaries (unchanged)

- Rules R1–R9 are owner-approved. Modal (L4/L40S) is allowed in principle, but **quote the cost before any paid beauty frames** (R7). **As of 2026-12-05 Mark said: no Modal rendering yet.** Wait for his go.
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

Goal: a studio-quality ~30 s DMR piece for /armament/ that sells Mark's ability to deliver ("a swiss army knife in a world of single-purpose tools"). It has to show video craft and armament design together: lens and depth of field, motion blur, animated type and leaders with sound, cuts and transitions, macro close-ups, realistic disassembly, exploded orbits, and a procedural environment. The firearm is the subject, not the product. Mark judged v8 "well done but the style is lacking".

Already done: yt-dlp upgraded (it is a uv tool: `uv tool upgrade yt-dlp`). Mark approved private-study downloads and ScrapeCreators credits for research run 2. Modal is NOT approved.

Exact next action:
1. Run research run 2 (handoff step 1). Drop the no-spend overrides in last30days-run.sh, check the key with `doctor --cached --json`, run at default depth, report the 💳 credits line, and ask before going deeper. Start the Rittman downloads with audio (handoff step 2) at the same time.
2. Quote the frame-study token estimate (~250–350k), then run the tiered frame study with the added checklist rows. Save measured numbers into armament-video-director §5.
3. Pitch 3–4 directions for the 30 s piece, each with 2–3 EEVEE stills and a beat list, on one sheet. Format is decided: one master edit, two cuts (a film with sound and baked-in type, plus a silent scrub cut with the DOM HUD). R2's 24 MiB cap limits the film to about 6 Mbps, or it is hosted outside dist/.
4. Before any render quote, compare the Google Colab MCP (Mark's subscription: Google GPUs/TPUs, dozens of hours a month) against Modal (handoff step 6).

Do not render beauty frames or call Astra until Mark says so.

Hard boundaries: R1–R9 (quote Modal cost before beauty frames); pattern-only labels (no brands, logos, dimensions or part numbers); no 3D files in public/ or dist/armament/, and every dist/ file ≤ 24 MiB; benchmark footage stays local and is never redistributed; leave the foreign uncommitted files untouched (.skills.json, docs/HANDOFF-worktree-consolidation-2026-12-01.md, proto/merged/*, .scratch/ch03-*); no git add -A, git push or deploy without Mark's go.
```
