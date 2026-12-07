# Orchestration tracker: Project 1, 30 s DMR piece (started 2026-12-06)

The orchestrator thread (Claude Opus 5.5, jgun-portfolio) owns this file. Child threads never edit it; they report back and the orchestrator updates the rows after checking the disk.
Source of truth for the goal and the hard boundaries: `docs/HANDOFF-project1-dmr-style-reset-2026-12-05.md`.
Friction log: [ORCH-dmr-30s-friction.md](ORCH-dmr-30s-friction.md). It is the raw material for a future skill and multi-agent workflow.

## Owner decisions (this orchestration)

| Date | Decision |
|---|---|
| 2026-12-07 | **Mark: option d, rendered on the Colab GPUs from his Google AI subscription, through the Colab MCP**, "a good test run for it". The Colab MCP is the corrected one, set up 12-06 03:06: the public API at `colaboratory.googleapis.com/mcp`, called via the `colab-mcp-call` wrapper. Eligible: L4, T4, A100 and G4 GPUs; V5E1/V6E1 TPUs. H100 is not eligible. The animatic seat was launched with `delegate_task` (Opus 5.5 high, ≈160k): local check frames first, then a 720-frame 960×540 render on Colab L4, with a 3-attempt bounded stop and a mandatory `delete_runtime`. |
| 2026-12-07 | **Mark: FDE = corrected tan** (base colour 0.119/0.088/0.053, Lab b\* +15). **Direction = "Mix"**, with the parts not yet named. The proposed mix (track A's opinion) is Night Shift's set, lenses and lighting plus Blueprint Orbit's exploded orbit. It goes to Mark as a single animatic before any further decisions. |
| 2026-12-07 | **Correction from the track A thread:** Blueprint Orbit's navy matches only the homepage's dark theme; Mark normally sees the cream light theme. Don't use homepage colour matching as an argument for direction 2. (Also logged, outside DMR scope: a dark-theme nav-box bug on `/home/`, added to TODO JG-044.) |
| 2026-12-07 | **Direction pick ON HOLD (Mark, in the track A thread):** "Can i see them before we render so i understand the camera moves better… I'm not experienced enough yet to picture it in my head based on just the descriptions." The next stage is a moving preview: a $0 local EEVEE/viewport playblast animatic built from the pitch blends. The FDE corrected tan is the agents' recommendation; Mark hasn't ruled on it. Track A's opinion: combine Night Shift's lens and lighting craft with Blueprint Orbit's exploded orbit, so animate 1 and 2 first. |
| 2026-12-07 | **Impeccable docs done:** Mark cut the "50+ products" line and set the hook OFF ("hooks off"). Committed locally by pathspec (see the next commit). |
| 2026-12-07 | *(superseded)* **Outside the DMR plan, waiting on Mark:** Impeccable docs in jgun-portfolio are uncommitted: `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `.impeccable/design-full.md`, and a 1-line `CLAUDE.md` pointer. Commit all five by pathspec in one docs commit once Mark confirms or removes the "50+ products in 18 months" line. The Impeccable hook on/off is still Mark's call. (Reported by the track A thread, which is now closed.) |
| 2026-12-07 | **Track B rulings:** shorter labels at 24 characters a second, with the detail moved to the note line; fix desktop legibility; commit locally (`66df4be0` on `t3/laser-etch-scrub-hud`, no push); wire into `/armament/` after the pitch pick. The orchestrator stopped Vite PID 30484 on Mark's go. Follow-up of ≈30k sent to the track B child. |
| 2026-12-07 | **Laser Etch timing corrected (frame study):** the leader draws in 4 frames, the etch starts on frame 2 at 24 characters a second, and the whole label lands in ≤18 frames (about 12 for 8 characters). One main SFX hit per label, 20–240 ms after the reveal starts, with the burn crackle under it. |
| 2026-12-07 | **Next spend:** track B (≈150–200k) and the pitch sheet (≈250k) run in parallel, both on Opus 5.5 at $0. Commit by pathspec, locally, with no push; `PRODUCT.md` stays uncommitted until Mark confirms its "50+ products" line. |
| 2026-12-06 | **Type/HUD direction: A · Laser Etch.** Labels burn in at 24 characters a second behind a white-hot edge and then cool to cream; leaders are scribed at a fixed 45°; on 390×844 the leader goes from 87° to 45°. SFX: a scribe hiss and tink, a burn crackle per character, a cooling tick and a hum tail. B and C are dropped. |
| 2026-12-06 | Scope is **lean first**, about 450k tokens: research run 2, the benchmark downloads and the HUD/type track. The orchestrator re-plans and re-quotes the frame study and pitch sheet once the shortlist lands. |
| 2026-12-06 | Gate authority: **relay everything.** Every stage transition and every spend goes to Mark. |
| 2026-12-06 | Modal: **one** comparison hero frame on L4, ≤ $0.10, allowed for the backend probe only. Beauty renders still need Mark's go. |
| 2026-12-06 | Colab MCP: the wrong server was installed and has been disconnected. Mark will send the correct setup, and the backend probe waits for it. |
| 2026-12-05/06 | Carried over: one master edit with two cuts (a film with sound, a silent scrub with the DOM HUD); ScrapeCreators credits and private-study downloads approved; Astra deferred. |

## Stage board

Status values: `queued`, `running`, `GATE (Mark)`, `done (disk-verified)`, `blocked`.

| # | Stage | Where | Seat (model / effort) | Status | Gate / next |
|---|---|---|---|---|---|
| 0 | Benchmark downloads (5 films, with audio) | background command from orchestrator → `C:\Projects\CAD\Armament\benchmarks\` | none (yt-dlp) | done (disk-verified) | run-2 picks download after Mark's gate |
| 1 | Research run 2 (7 categories + web lane, 6–8 film shortlist) | Research project thread | Sonnet 5.5 / high | done (disk-verified); run 2 + rerun 2b (Mark approved in-thread) | 8 films (2 deep, 6 skim); no 💳 line printed; gaps: exploded-orbit and procedural-env categories. Downloads of 1,2,3,7,8 started (bg). |
| 2 | HUD/type track A: references, Reference Brief, mock PNGs | jgun-portfolio thread | Opus 5.5 / high | done: Mark picked A (Laser Etch) | Brief `project/work/plans/DMR-30s-type-hud-reference-brief.md`; mocks `.scratch/dmr-30s-hud/dir-{a,b,c}.png`. Mark also ran `/impeccable init` there → `PRODUCT.md` (uncommitted, "50+ products" figure to confirm) |
| 3 | Frame study (deep 3, skim 7) | `delegate_task` child in jgun-portfolio (completion notifies the orchestrator) | Opus 5.5 high lead + `tier-worker` Haiku extraction | done (disk-verified), ~270k tokens | GATE (Mark): Laser Etch timing correction (whole label ≤18 f, leader ~4 f overlapped). Outputs: `Research/topics/mechanical-animation/2026-12-07-frame-study.md`, `benchmarks/_study/`, armament-video-director §5 (uncommitted) → Mark |
| 4 | Pitch sheet (3–4 directions × 2–3 EEVEE stills) | delegate_task (shared) | Opus 5.5 / high + `blender-shot-critic` | running | Mark picks |
| 4b | Mix animatic, 30 s (Night Shift set + Blueprint Orbit exploded orbit) | [delegate_task](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/thread:delegated-task:command%3Amcp%3A9a3a112f-47a0-46c3-8c4a-420d3e3d6ada%3Adelegate-task%3Aa9bdfb46-aaf8-4dd9-b42e-8f778ed3b55e) (shared) | Opus 5.5 high | done: `animatic-mix-v1.mp4` (30 s) rendered on Colab L4 via google-colab-cli and sent to Mark; GATE (Mark): watch and react | ~125k. `animatic.blend` (22 MB) is baked and the 12 check frames look good (orchestrator viewed them). `list_runtimes` shows `{}`. One ~4 px marking near the trigger guard is left for the final. |
| 5 | Render backend probe (Colab vs local HIP vs Modal 1 frame) | folded into 4b (the Colab test run) | — | done: Colab CLI works (EEVEE L4 0.25 s/frame); skill `colab-blender-render` | Modal comparison frame (≤$0.10, approved) not needed. Cycles on Colab still untested |
| 6 | HUD/type track B: Laser Etch in the scrub DOM HUD, 45° leaders, phone fix, SFX list | jgun-portfolio worktree (`delegate_task`, isolation worktree) | Opus 5.5 | running (worktree) | timings tuned to the measured numbers; Mark's eye |
| 7 | Look pass + blind rounds (`blender-by-parts`) | jgun-portfolio + `C:\Projects\blender-to-web` clone | Opus lead, fresh judges | queued | SCORE.md pass rule first |

## Session log (thread links, filled in as launched)

| Thread | Project | Stage | Launched | Last checked | Notes |
|---|---|---|---|---|---|
| [DMR 30s — research run 2](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/mcp:a350a39b-8f75-435c-946e-9938223b0494) (`mcp:a350a39b…`) | Research | 1 | 2026-12-06 | done | Sonnet 5.5 high; outputSchema only bound turn 1 (F-008) |
| [DMR 30s — HUD/type track A](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/mcp:e448439f-a7a4-454a-8850-857f00bb2058) (`mcp:e448439f…`) | jgun-portfolio | 2 | 2026-12-06 | done | Opus 5.5 high; Mark picked A |
| [DMR 30s — frame study](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/thread:delegated-task:command%3Amcp%3A92f9f050-31da-4de9-9f17-ced7c749f3a7%3Adelegate-task%3A5f1413ab-ad40-449d-9705-0fdd6f35a827) (delegate_task) | jgun-portfolio | 3 | 2026-12-07 | done | Opus 5.5 high; F-007 fix confirmed (F-011) |
| [DMR 30s — pitch sheet](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/thread:delegated-task:command%3Amcp%3Ab2de9eba-aef9-4632-94ec-621b007af2aa%3Adelegate-task%3A68ddfc23-b672-4a76-a6f4-a7e4d4313107) (delegate_task, shared) | jgun-portfolio | 4 | 2026-12-07 | running | Opus 5.5 high, ≈250k, local EEVEE; output `.scratch/dmr-30s-pitch/pitch-sheet.png` |
| [DMR 30s — HUD track B](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/thread:delegated-task:command%3Amcp%3Ab2de9eba-aef9-4632-94ec-621b007af2aa%3Adelegate-task%3A53d66db6-14dd-421b-81a5-5364eeecc3d3) (delegate_task, worktree) | jgun-portfolio | 6 | 2026-12-07 | done | ~175k. Worktree `C:\Users\Markimus\.t3\worktrees\jgun-portfolio\t3-5d8380b6-d1721d0169b5ae42`, branch `t3/laser-etch-scrub-hud`, 4 untracked files (standalone component, not mounted). Phone leader 45.0° (was 86.7°); labels land on f18. tsc and build pass; npm test has 1 unrelated cadGate timeout (it passes alone). Dev server PID 30484 left running. |
| background `b2wiey1nr` (orchestrator) | — | 0 | 2026-12-06 | done | yt-dlp 1080p+audio, 5 films; 2 retried (F-004) |

## Skill and tool map: who loads what, and when

The aim is context-conscious loading: each seat reads only the skill for its current step, by path, at the moment that step starts. It never loads skills up front.

| Seat | Load at start | Load when the step arrives | Avoid / note |
|---|---|---|---|
| Orchestrator (this thread) | the handoff, this tracker | `orchestration` skill (`~/.agents/skills/orchestration/SKILL.md`) only when routing to a non-Claude provider; `wrap` at session end | No `general-purpose` spawns. Verify child claims with mtimes and greps before marking anything done. |
| Research run 2 | the Research repo's `AGENTS.md`, the `last30days` skill | the web lane uses WebSearch or web-fetch. `defuddle` (skills-master/local) for clean page text. `notebooklm` only if Mark asks. | `firecrawl` spends credits that are NOT approved. The 2026-12-05 report is input: read only its "Who sets the bar" and "Frame-study checklist" sections. |
| Benchmark downloads | none | `yt-dlp` (uv tool), `ffmpeg` | `extract_benchmark.ps1` hard-codes 720p with no audio (see friction F-002), so plain yt-dlp is used instead. |
| HUD/type track A | `motion-webgl-inspiration` (skills-master/local) | `impeccable` once the brief is approved. `spatial-hotspot-a11y` and `webgl-telemetry-verifier` only in track B. `visual-capture` agent for PNGs. | No new tests or gates ([[feedback-minimal-testing]]). Send PNGs; don't describe them. |
| Frame study | `armament-video-director` §4–5, the report's frame-study checklist | `tier-worker` (Haiku) for ffmpeg contact sheets, `silencedetect` and PIL sampling. Opus reads the stills. | Numbers come from PIL or ffmpeg, never from vision eyeballing on dark frames. Footage never leaves `C:\Projects\CAD\Armament\benchmarks\`. |
| Pitch sheet | `scenario-blender-lighting-rendering`, `.agents/skills/r3f-cad-cinematography` | `blender-rig-builder` for scene variants, `blender-shot-critic` before showing Mark, `html_preview` for the one-sheet | Blender 5.3 local (`C:\Program Files\Blender Foundation\Blender 5.3`). Set the camera with `rotation_euler`, because TRACK_TO doesn't resolve in `--background`. |
| Backend probe | `modal` skill, `modal-scrub-packager` agent | the Colab MCP once Mark sends the setup | Modal limited to 1 frame ≤ $0.10. Proxy unset and `PYTHONUTF8=1` ([[modal-blocked-in-background-sessions]]). |
| Look pass + blind | `blender-by-parts` (blender-to-web repo) | `tools/blind_sheet.py --theirs` with fresh-context judges | Write the pass rule before round 1. |

## Verification log (disk checks before any row turns done)

| Date | Stage | Check | Result |
|---|---|---|---|
| 2026-12-06 | 1 | report exists, 15 URL hits, 💳 grep | `Research/topics/mechanical-animation/2026-12-06-reference-shortlist-run2.md`; sources `run2*`/`run2b*` 04:29–05:23 local; report states no 💳 line (lines 111, 139). Mark's "you have my approval to rerun" confirmed in the child thread (10:18 UTC). |
| 2026-12-06 | 2 | ls + PIL size; orchestrator viewed all 3 PNGs | 3 × 2240×1250 PNGs + 11.7 KB brief, 03:29 local; `git status`: no `src/` change. Mocks render cleanly; the underlying v8 still reads mauve/pink, not FDE (render-look issue, not HUD). |
| 2026-12-07 | 6b | `git log` in the worktree, grep for `DMR_ETCH_COPY`, orchestrator viewed the new desktop PNG | `b5abc6f1` on top of `66df4be0` with a clean tree. Short labels burn at 24 characters a second and land at f17 / f13.25 / f12. A desktop scrim sits behind the label (subtle over the light finish; note line legible). `-v1` PNGs kept. ~28k tokens. The mid-reveal stills and mp4s still show the old labels. |
| 2026-12-07 | 4 | listing, PIL size; orchestrator viewed the sheet | `.scratch/dmr-30s-pitch/pitch-sheet.png` is 3300×1928, written 20:57 local; 9 stills in d1–d3; v8 untouched. Directions: Night Shift / Blueprint Orbit / The Bench. FDE fix: base colour 0.116/0.080/0.080 → 0.119/0.088/0.053, Lab b\* +3 → +15. New engravings found (magwell calibre mark, stock maker plate, undersized receiver patch) and covered via `common.py cover_from_view`; v8 needs the same. ~275k with the critic. The new untracked `DESIGN.md` and `.impeccable/` aren't from any seat (Mark's impeccable run?), so they're left alone. |
| 2026-12-07 | 6 | worktree `git status`, captures listing, PID check; orchestrator viewed the desktop and phone landed PNGs | 4 untracked files; 8 captures in `.scratch/dmr-30s-hud/track-b/` (6 PNG + 2 mp4). PID 30484 is node.exe and still alive. On desktop the label sits over the magazine and receiver (a legibility issue for polish). The background still reads mauve (a render issue). |
| 2026-12-07 | 3 | report mtime, `_study/` dirs, skills-master `git diff --stat`, version grep, jgun `git status` | Report 25 KB, written 12-06 19:28 local. `_study/{audio,data,scripts,sheets}`. SKILL.md is v2.2.0, +66/−5, and the §5 "Calibrated by the 2026-12-07 frame study" note plus the §6 line are present (uncommitted). jgun-portfolio untracked set unchanged. |
| 2026-12-06 | 0b | ffprobe the shortlist downloads | 5/5 have video + audio: `G4J_HRKI7rI` 164 s, `TLN_BLlLm5A` 160 s (yt title "Arena Breakout: Official Trailer Release", NOT confirmed as "Winner Takes All", so the frame study checks it first), `CGDsE_1nlrc` 68 s, `Kx6rIqOQNXM` 100 s, TikTok `7633029422420938005` 16 s at 1024p. Library now 10 films. |
| 2026-12-06 | 0 | ffprobe each `.mkv` in `C:\Projects\CAD\Armament\benchmarks\*\` | 5/5 have 1080p video + audio: `-4pQ_Vo3opk` 164 s, `_eQLFVpOYm4` 142 s, `V2RDitgCaD0` 174 s, `DXKToGo7VEg` 351 s, `wMIBUIN30yU` 671 s. Info JSON + English SRT alongside. |
