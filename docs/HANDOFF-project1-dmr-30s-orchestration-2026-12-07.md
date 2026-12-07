# Handoff: Project 1 — DMR 30 s film, orchestration paused at the animatic render (2026-12-07)

Supersedes the "Exact next action" in `docs/HANDOFF-project1-dmr-style-reset-2026-12-05.md`. Its hard boundaries still apply.

## Goal
Build a studio-quality ~30 s DMR film for `/armament/` that sells Mark's range. It is one master edit with two cuts:
- (a) a 30 s film with sound and baked-in Laser Etch type;
- (b) a silent scroll-scrub with a DOM HUD.

The work was orchestrated as T3 Code child sessions:
- Live state lives in `docs/ORCH-dmr-30s-tracker.md`: decisions, stage board, thread links and skill map.
- Friction rows F-001 to F-022 live in `docs/ORCH-dmr-30s-friction.md`. They feed a later skill plus a multi-agent workflow.

## Last Request from the User
> I need to know the error that was given. how diid the agent concluded that Coulab wasn't working.

Status: Partially answered. The facts are gathered, but no reply reached Mark before the handoff. The reply also appears at the end of this session's final message; restate it if he asks again.
- **The error:** all 3 `create_runtime` calls (L4 at 15:04:59, A100 at 15:05:44, T4 at 15:06:44, each about 35 s) returned `{"content":[{"type":"text","text":"Precondition check failed."}],"isError":true}`.
- **How the agent concluded it:**
  - Before the attempts, `get_subscription` returned PRO and `list_runtime_specs` listed all 3 GPUs as eligible.
  - `list_runtimes` returned `{}` before and after.
  - The tool docs list 3 causes for FAILED_PRECONDITION: no capacity, quota used up, or too many runtimes. Zero runtimes ruled out the third.
  - All 3 GPU types failed the same way, so the agent guessed quota. **The API never said quota. It is an inference.**
  - The request shape is valid: I re-checked `runtimeSpec` = `$ref Key {accelerator, shape, variant}` in `mcporter list colab --schema`.
- **Not tried:** a CPU-runtime create probe, which would tell quota apart from GPU capacity. It needs Mark's go, since it is a 4th attempt past the brief's limit of 3.

Context needed: the child animatic thread activity (see tracker session log) and `.scratch/dmr-30s-animatic/colab.py`.

## Current state
| Stage | State |
|---|---|
| Research shortlist (8 films) | done: `C:\Projects\Research\topics\mechanical-animation\2026-12-06-reference-shortlist-run2.md` |
| Frame study / timing calibration | done: `...\mechanical-animation\2026-12-07-frame-study.md`, data `C:\Projects\CAD\Armament\benchmarks\_study\`; 5 rows open (need opencv/scipy/librosa) |
| Type/HUD direction | **A = Laser Etch** (Mark) |
| HUD track B (DOM scrub HUD) | built and committed locally on worktree branch `t3/laser-etch-scrub-hud` (`66df4be0`, `b5abc6f1`); **not wired** into `/armament/` |
| Pitch (3 directions) | done: `.scratch/dmr-30s-pitch/pitch-sheet.png`; Mark chose **Mix**, FDE **corrected tan** (0.119/0.088/0.053) |
| Animatic (stage 4b) | `.scratch/dmr-30s-animatic/animatic.blend` baked; checkframes `animatic-mix-v1-checkframes.png` look good; **`animatic-mix-v1.mp4` NOT rendered** |
| Look pass, blind rounds, beauty render, Astra | not started (Astra deferred until Mark says so) |

## Decisions (Mark)
- Lean budget (~450k).
- Gate authority: relay everything.
- One Modal comparison frame ≤ $0.10 allowed (not used).
- Direction A, Laser Etch: overlapping etch timing, shorter labels, 24 characters a second.
- Commit by pathspec, local only.
- Animatic: option D, rendered on a **cloud GPU via the Colab MCP** as a test run.
- Impeccable hook OFF. The "50+ products" claim is cut.

## Exact next steps
1. Send Mark the Colab answer above in at most 3 short lines. Ask which he wants:
   - (a) a CPU-runtime create probe, free, to tell quota from capacity;
   - (b) check his usage at colab.research.google.com;
   - (c) render locally: ≈10–12 min, $0, with Blender 5.3 `--background --factory-startup` on `animatic.blend`, then `post.py`;
   - (d) retry the Colab GPU later.
2. Once the MP4 exists, send the video itself. Mark must SEE the motion before approving.
3. Check the animatic child's edit to `docs/ORCH-dmr-30s-tracker.md` (+3/−1). Its brief forbade `docs/ORCH-*`. Log it as F-023 in the friction doc.
4. After Mark approves the animatic, run the look pass and blind rounds (`blender-by-parts` method, see memory `blender-to-web-repo`). Then apply the engraving covers to the v8 scene, including the ~4 px marking near the trigger guard.
5. Wire `LaserEtchHud` into `/armament/` from the worktree branch.
6. Commit the TODO.md JG-044 nav-box note, the evidence PNG and the ORCH doc edits **only with Mark's go**.

## Files Modified (this session's Edit/Write calls)
- C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\ORCH-dmr-30s-tracker.md
- C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\ORCH-dmr-30s-friction.md
- C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\TODO.md
- (plus this handoff file)

Uncommitted, also: `project/work/evidence/JG-044-homepage/dark-1440-nav-box-2026-12-07.png`.

## Commits
This session (post-summary): none.

Earlier in this orchestration, all local and unpushed:
- jgun-portfolio:
  - `158e5021`: ORCH docs plus the type/HUD brief.
  - `49b6b05e`: PRODUCT.md and DESIGN.md.
  - `5c2c384f`: ORCH updates.
- skills-master `8fa8dfa`: armament-video-director v2.2.0.
- worktree branch `t3/laser-etch-scrub-hud`: `66df4be0`, `b5abc6f1`.

## Handoff Numbers
- Context at handoff: 367944 tokens (367.9k) of a 1M window
- Auto-handoff threshold: 700000 (700k), from 70% of the 1M window
- Automatic handoffs in a row with no user message: 1

## Key Assumptions to Verify
- No Colab runtime is still allocated and billing — verify with: `colab-mcp-call list_runtimes '{}'` (redact any token in the output).
- `animatic.blend` is baked and renders as-is — verify with: `"C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" --background --factory-startup .scratch/dmr-30s-animatic/animatic.blend --python-expr "import bpy;s=bpy.context.scene;print(s.frame_start,s.frame_end,s.render.engine)"`
- The animatic child changed the tracker outside its brief — verify with: `git diff docs/ORCH-dmr-30s-tracker.md`
- The HUD commits exist on the worktree branch — verify with: `git log --oneline -3 t3/laser-etch-scrub-hud`
- Nothing was pushed — verify with: `git status -sb` (main should not show ahead/behind changes from a push)

## Dead Ends
- **googlecolab/colab-mcp** (browser-driven) was the wrong server. Removed; the public API at `colaboratory.googleapis.com/mcp` replaces it (F-001).
- **Colab GPU `create_runtime`** (L4, A100, T4) returned FAILED_PRECONDITION 3 of 3 times. Cause unknown: quota or capacity (F-021).
- **H100** is not eligible on this tier.
- **yt-dlp `--sub-langs "en.*"`** caused 429s and aborts. Use `"en,en-orig" --ignore-errors` (F-004).
- **`extract_benchmark.ps1`** outputs 720p with no audio, so don't use it for study footage (F-002).
- **AskUserQuestion dialogs** are lost when a session ends and come back as stale duplicates. Use plain-text gates (F-018, F-020).
- **`t3_thread_launch` children** don't wake the parent. Use `delegate_task` (F-007, F-011).
- **Blender TRACK_TO** doesn't resolve in background mode. Set `rotation_euler` explicitly.

## Hard boundaries (still in force)
- The rules in the 12-05 handoff apply.
- Pattern-only labels: no brands, logos, dimensions, GD&T or part numbers.
- No 3D files in `public/` or `dist/armament/`; every `dist/` file ≤ 24 MiB.
- Benchmark footage stays local.
- Don't touch foreign files: `.skills.json`, `docs/HANDOFF-worktree-consolidation-2026-12-01.md`, `proto/merged/*`, `.scratch/ch03-*`.
- No `git add -A`, push or deploy without Mark's go.
- No beauty frames and no Astra until Mark says so.
- Never kill processes.
- Redact tokens from `colab-mcp-call` output.

## How Mark wants replies right now
At most 3 short text lines plus media, costs first. Send images or video; don't describe them.

## Suggested skills
- `armament-video-director` (skills-master, v2.2.0)
- The `blender-to-web` method (memory)
- `handoff` at session end
- Sub-agents: `blender-rig-builder` and `blender-shot-critic`
