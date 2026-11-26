# Handoff — Ch03 interim drop reel live, `main` merged and pushed (2026-11-26b)

- **Workspace:** `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` (main checkout, branch `main`)
- **State:** `main` = `origin/main` = `cce56b21` (handoff commit `26570826` + its fix-up on top are local, unpushed). Live
  `studiomark.dev/home/` = Cloudflare Pages `d1a8edae` (base `d2a820dd`).
- **Previous handoff:** `docs/HANDOFF-ch03-m249-interim-render-2026-11-26a.md` (on `main` via the merge)
- **Spend this session:** Modal $0.36 (pilot $0.004 + full $0.354, rate-derived from container
  seconds; check the Modal bill for the exact figure). Cloudflare $0.

## Done

1. **Interim M249 cut rendered.** 280 frames of `CAM_Anim_Review` from
   `.scratch/ch03-m249-video/m249_ch03_studio_ready.blend`: frames 1-41 local Cycles HIP,
   42-280 on Modal (A10 / A10G / L4, ~3.5 s per frame vs 33 s local; frame 140 pixel-matched
   the local probe, mean diff 0.05/255). Launcher `render/launch_m249.py` + container script
   `render/render_frames_modal.py` (dry-run by default, renders only frames missing from
   `render/frames/`). Run logs `render/modal_runs/`.
2. **Cut assembled** by `render/assemble_reel.py`: teardown, redacted `[REF ONLY]` drawing beat,
   WIP hold note, "WIP · INTERIM CUT" tag; 18.2 s, no audio →
   `render/out/drop-reel-ch03-interim.mp4`.
3. **Back to back with the AR-15 spin** (Mark: "keep them both… play them back to back"):
   `proto/merged/arm/drop-reel.mp4` = spin (22 s) + 0.5 s crossfade + M249 cut = 39.7 s, 30 fps,
   8.8 MB; caption "Armament cut, then receiver teardown (WIP)". Both sources kept in
   `render/out/` (`drop-reel-armament-spin-v2.mp4`, `drop-reel-ch03-interim.mp4`).
   Commits `197a047e`, `6fa95bda` on `feat/ch03-arm-drop-video` (pushed).
4. **Deployed** `scripts/deploy-home-proto.sh --deploy` → Pages `d1a8edae`. Live check: the
   video at `www.studiomark.dev/home/arm/drop-reel.mp4` is byte-identical (sha256) to `main`;
   live `main.js` has the new caption.
5. **Merged + pushed `main`:** merge `09c256c3`, then `cce56b21` (Vitest excludes
   `**/.claude/**`: in the main checkout it collected every nested worktree's tests and failed
   the pre-push gate). `npm run check` on `main`: 133 files / 1567 tests pass.
6. **Docs:** `TODO.md` JG-044, `project/work/plans/JG-044-homepage-merged-concept.md`
   (Chapter 03), `project/work/plans/JG-044-ch04-studiomark-plan.md` (stale status header now
   P0-P5 done, Gate 2 open), `docs/ORCHESTRATION-STATUS.md` (live-site row).

All `render/...` paths are under
`C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.claude\worktrees\homepage-scrubbing-videos-ffaf5d\.scratch\ch03-m249-video\`
(gitignored, ~380 MB + frames). **Do not prune that worktree** before moving `.scratch/ch03-m249-video/`.

## In progress

Nothing running. No Modal apps left active (`ap-lljiIyN2kYjHqSUZmyL7wg` stopped, $0; the
pilot and full apps were ephemeral and finished).

## Next action (one step)

First, the **Astra ruling on the new Ch03 drop reel** (the M249 cut and the spin + crossfade
join have NOT been sent to Astra; every visual effect needs Astra's ruling before it counts as
done). Send a packet like thread F's (`.scratch/ch04/astra-packet/`): contact sheet + the MP4,
or ask Mark whether to skip it. Then get Mark's **Gate 2** ruling on the live prototype
(`studiomark.dev/home/` = `d1a8edae`), per JG-044 plan phase 6 / Ch04 plan P5. Capture desktop + phone stills (light + dark) of the live
page including the Project 03 dive with the drop reel playing (this browser dive check was
not run this session), send the PNGs, and ask: approve Gate 2, or list fixes.
If Gate 2 passes, the plan's next phase is **7 — wire `proto/merged/` into `src/home/`**
(testimonial shows "BCP" only; change the `content.test.ts` "M249" ban in the same commit as
the armament copy; `npm run check`; Gate 3 = Mark approves, then push). Phase 7 has no token
estimate beyond the plan's "about half the prototype cost again" (200-300k); state it first.

## Waiting on Mark (do not start without him)

- Revised M249 cut: Mark is modeling Fig. 6 bolt/piston/op-rod internals, Fig. 1 small
  hardware / barrel-locking lever, Fig. 10 shoulder rest / buttplate. Then re-render only the
  changed shots with the same launcher (quote first), and ask whether the AR-15 spin stays
  in the drop reel.
- Direction he said he would bring: a better music track, the film direction.
- Gate 3 items: integration-branch metrology conflicts (`integration/tw-film-2026-11-21`; do
  NOT push metrology).

## Known issues / deferred

- Main checkout working copies were CRLF (`core.autocrlf=true`); 44 Biome-flagged files were
  rewritten to LF this session (no content change in git). Others may still trip Biome; the
  fix is the byte-level CRLF→LF rewrite in `AGENTS.md` — use Python, Git-Bash `grep` does not
  see `\r`.
- `git status` in the main checkout lists 44 files as `M` while `git diff` is empty: they are
  the CRLF→LF working-copy rewrites only. Do not commit them, and do not `git checkout` them
  (that restores CRLF and the pre-push Biome check fails again).
- The new cut was rendered at 24 fps and re-timed to 30 in the joined reel (every ~5th frame
  repeats; not visible at this pace).
- Modal from Claude sessions: launch with
  `env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy -u ALL_PROXY -u all_proxy PYTHONUTF8=1 PYTHONIOENCODING=utf-8`,
  and pass a GPU list (`--gpu A10G,L4,T4`); `L4` alone sat 15 min in the queue.
- `wrangler` 4.168.0 is now a global npm install (Mark, 2026-11-26).

## Approval state and boundaries

- Mark approved this session: the Modal pilot and full run (done), playing both clips back to
  back, push + deploy of `feat/ch03-arm-drop-video`, merge into `main`, push `main` (all done).
- **Not authorized:** any further Modal/Higgsfield/cloud spend, any new deploy, any push
  (including this handoff commit on `main`), phase 7 work before Gate 2, adding `.glb` files
  to `/home/`, committing or deleting `.scratch/`.

## Suggested skills

- `verify-jg` and the `visual-capture` agent (live stills for the Gate 2 ask)
- `handoff` (`.agents/skills/handoff/SKILL.md`)
- `blender-agent-core` for the revised M249 cut

## Ready-to-paste next-session prompt

```text
Read first:
1. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/AGENTS.md
2. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/TODO.md (JG-044)
3. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/docs/HANDOFF-ch03-interim-live-2026-11-26b.md

Workspace: C:/Users/Markimus/.buzz/REPOS/jgun-portfolio (main checkout, branch main; origin/main = cce56b21; live studiomark.dev/home/ = Pages d1a8edae).

Next action: first get Astra's ruling on the new Ch03 drop reel (M249 cut + spin/crossfade join; packet like .scratch/ch04/astra-packet/: contact sheet + MP4), or ask Mark whether to skip it. Then get Mark's Gate 2 ruling on the live prototype. Capture desktop + phone stills (light + dark) of studiomark.dev/home/, including the Project 03 dive with the drop reel playing, send the PNGs, and ask: approve Gate 2, or list fixes. If he approves, quote phase 7 (wire proto/merged into src/home/, Gate 3) in tokens before starting it.

Boundaries: no Modal/Higgsfield/cloud spend, no deploy, no push, and no phase 7 work without Mark's explicit go for that action. Never add .glb files to /home/. Do not commit, delete or prune .scratch/ch03-m249-video/ in worktree .claude/worktrees/homepage-scrubbing-videos-ffaf5d.
```
