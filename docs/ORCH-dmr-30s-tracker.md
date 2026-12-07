# Orchestration tracker: Project 1, 30 s DMR piece (started 2026-12-06)

The orchestrator thread (Claude Opus 5.5, jgun-portfolio) owns this file. Child threads never edit it; they report back and the orchestrator updates the rows after checking the disk.
Source of truth for the goal and the hard boundaries: `docs/HANDOFF-project1-dmr-style-reset-2026-12-05.md`.
Friction log: [ORCH-dmr-30s-friction.md](ORCH-dmr-30s-friction.md). It is the raw material for a future skill and multi-agent workflow.

## Owner decisions (this orchestration)

| Date | Decision |
|---|---|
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
| 4 | Pitch sheet (3–4 directions × 2–3 EEVEE stills) | jgun-portfolio thread (new) | Opus 5.5 / high + `blender-shot-critic` | queued (needs 3) | Mark picks |
| 5 | Render backend probe (Colab vs local HIP vs Modal 1 frame) | TBD after Colab setup | Sonnet 5.5 | blocked (Colab setup) | Mark opens notebook; quote |
| 6 | HUD/type track B: Laser Etch in the scrub DOM HUD, 45° leaders, phone fix, SFX list | jgun-portfolio worktree (`delegate_task`, isolation worktree) | Opus 5.5 | queued: Mark ruled "after the frame study" (≈150–200k) | timings tuned to the measured numbers; Mark's eye |
| 7 | Look pass + blind rounds (`blender-by-parts`) | jgun-portfolio + `C:\Projects\blender-to-web` clone | Opus lead, fresh judges | queued | SCORE.md pass rule first |

## Session log (thread links, filled in as launched)

| Thread | Project | Stage | Launched | Last checked | Notes |
|---|---|---|---|---|---|
| [DMR 30s — research run 2](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/mcp:a350a39b-8f75-435c-946e-9938223b0494) (`mcp:a350a39b…`) | Research | 1 | 2026-12-06 | done | Sonnet 5.5 high; outputSchema only bound turn 1 (F-008) |
| [DMR 30s — HUD/type track A](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/mcp:e448439f-a7a4-454a-8850-857f00bb2058) (`mcp:e448439f…`) | jgun-portfolio | 2 | 2026-12-06 | done | Opus 5.5 high; Mark picked A |
| [DMR 30s — frame study](t3-thread://v2/cc699e6a-4251-486e-aec6-4bd92bccee75/thread:delegated-task:command%3Amcp%3A92f9f050-31da-4de9-9f17-ced7c749f3a7%3Adelegate-task%3A5f1413ab-ad40-449d-9705-0fdd6f35a827) (delegate_task) | jgun-portfolio | 3 | 2026-12-07 | running | Opus 5.5 high; first test of the F-007 fix (delegate_task notifies on completion) |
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
| 2026-12-07 | 3 | report mtime, `_study/` dirs, skills-master `git diff --stat`, version grep, jgun `git status` | Report 25 KB, written 12-06 19:28 local. `_study/{audio,data,scripts,sheets}`. SKILL.md is v2.2.0, +66/−5, and the §5 "Calibrated by the 2026-12-07 frame study" note plus the §6 line are present (uncommitted). jgun-portfolio untracked set unchanged. |
| 2026-12-06 | 0b | ffprobe the shortlist downloads | 5/5 have video + audio: `G4J_HRKI7rI` 164 s, `TLN_BLlLm5A` 160 s (yt title "Arena Breakout: Official Trailer Release", NOT confirmed as "Winner Takes All", so the frame study checks it first), `CGDsE_1nlrc` 68 s, `Kx6rIqOQNXM` 100 s, TikTok `7633029422420938005` 16 s at 1024p. Library now 10 films. |
| 2026-12-06 | 0 | ffprobe each `.mkv` in `C:\Projects\CAD\Armament\benchmarks\*\` | 5/5 have 1080p video + audio: `-4pQ_Vo3opk` 164 s, `_eQLFVpOYm4` 142 s, `V2RDitgCaD0` 174 s, `DXKToGo7VEg` 351 s, `wMIBUIN30yU` 671 s. Info JSON + English SRT alongside. |
