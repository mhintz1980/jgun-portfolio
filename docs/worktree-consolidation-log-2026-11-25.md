# Worktree consolidation — survey, plan and process log (2026-11-25)

Continues thread G (`docs/PROMPT-orchestration-2026-11-20.md`, status row G in
`docs/ORCHESTRATION-STATUS.md`). Survey only so far: **no git state was changed** ($0, local
git only; one `git fetch`).

## 1. Survey result

21 worktrees on one repo (`jgun-torque-wrench`, `jgun-home-redesign`, the Codex and kilo
checkouts are all worktrees of this same repo). No Claude session is running in any of them.
`origin/main` = `65a567a2` (2026-11-23).

"+N" below = what a merge would actually bring into main
(`git merge-tree --write-tree origin/main <br>` then `git diff --stat origin/main <tree>`),
not the commit count.

### Family A — homepage (`proto/merged/`), the active line

| Worktree → branch | vs main | Pushed? | Verdict |
|---|---|---|---|
| `homepage-scrubbing-videos-ffaf5d` → `feat/ch03-arm-drop-video` | 0 behind, 4 ahead, merges clean (7 files: drop-reel.mp4, main.js, 3 handoffs, plan, TODO) | origin is 2 commits behind local (`88ad60d3` vs `0856388b`) | **Furthest along. Last commit today.** Target branch. |
| `jgun-portfolio` (main checkout) → `showreel-v3` | 1 commit, clean (remotion package.json/lock/README) | yes | Merge into ch03, then put the main checkout on `main`. 8 untracked docs to keep. |
| `home-60fps-2026-11-22` → `home/60fps-2026-11-22` | 3 conflicts; leftover = 1 handoff doc, OpenMotion prompt, TODO, 9 lines of main.js | yes | Superseded by the `<video>` scrubber in main except the docs. `.scratch/` 153 MB. |
| `home-art-rounds` → `home/art-rounds-2026-11-22` (contains 60fps) | 3 conflicts; adds `music-bed-v2.mp3`, art round 1 in main.js/index.html | **no** | Mark rules: keep art round 1 / music bed v2? |
| `jg044-bitmap-ring` → `jg044/bitmap-ring` (contains 60fps) | 4 conflicts; 1° turns worker decode (+190 lines main.js), art rounds 1-3, handoff | **no** | Mark rules: 1° turns were rolled back for perf (memory 2026-11-22); park as a pushed branch or drop. |
| `homepage-prototype-gate-2-be5a82` → gate-2 (old coordinator) | 0 unique, contained in ch03 | yes | Remove after archiving **`.scratch/` 3.5 GB / 4,493 files (P3 Modal renders)** + 2 untracked docs + `.claude/skills/` (14). |
| `jg044-ch04-beats`, `jg044-ch04-console` | 0 unique, contained | no (not needed) | Remove after archiving `.scratch/` (26 MB, 12 MB). |
| `automation-recommender-setup-d232a5` | 0 unique, contained | — | Remove (only `.claude/settings.local.json` + skills ignored). |
| kilo `rocky-plough` (detached @ main), kilo `safe-mint` (detached, contained) | 0 unique | — | Kilo-owned; remove via kilo or `git worktree remove`. |

### Family B — torque-wrench / `src/scene/` (parked until Gate 3, per thread G)

| Worktree → branch | vs main | Pushed? | Note |
|---|---|---|---|
| `integration-tw-film` → `integration/tw-film-2026-11-21` | 27 conflicts | **no** | Already contains rebuild + higgsfield (+ armament-wiring) + debris-field. Metrology merge aborted (10 conflicts in `src/scene/torque-wrench`). |
| `jgun-torque-wrench` → `torque-wrench/rebuild` | contained in integration | yes | **60 untracked files** (includes the rejected "Precision Revealed" showcase — do not commit). |
| `jg-041-higgsfield-improvements-d032fb`, `armament-wiring-clipspin-15a80d` | contained in integration | yes | 1 untracked each. |
| `.scratch/worktrees/torque-debris-field` | contained in integration | yes | |
| `.scratch/worktrees/metrology-models` → `feat/metrology-models` | merges **clean with main** (77 files) | yes | Conflicts only with debris-field. |
| `.codex/worktrees/jg041-b4-retirement` → `codex/jg041-b4-retirement` | 6 conflicts, deletes ScrollRig/manifests | yes (WIP `ff3aefb3`) | Codex-owned. |
| `jgun-home-redesign` → `claude/homepage-redesign-20261111` | 6 conflicts | yes | Thread G: likely superseded by the new homepage. Mark's call. |
| `deploy-home-d2a820dd` (detached, 13 unique, **no branch**) and kilo `bumpy-battery` | — | **no** | Thread G recorded "frozen production snapshot, keep". Needs a tag before anything else touches it. |

### Also found

- 7 stashes (repo-wide; survive worktree removal). 51 local branches (23 merged into main),
  14 non-worktree branches with unique patches (oldest `archive/ccr-review-20261007`).
- `.git` packs 3.91 GiB; 2 `tmp_obj_*` garbage files.

## 2. Plan (each step needs Mark's yes; all $0, local git + push)

1. **Make everything unique exist on origin** (zero-loss precondition): push
   `feat/ch03-arm-drop-video`, `home/art-rounds-2026-11-22`, `jg044/bitmap-ring`,
   `integration/tw-film-2026-11-21`; tag `d2a820dd` as `snapshot/deploy-home-2026-11-14` and push the tag.
2. **Archive ignored/untracked files** from the 5 removable worktrees into
   `.archive/worktrees-2026-11-25/<name>/` (move, same drive — 3.7 GB, mostly gate-2 P3 renders).
3. **Remove 7 worktrees**: gate-2, ch04-beats, ch04-console, automation-recommender, home-60fps,
   kilo rocky-plough, kilo safe-mint. Branches stay. → 21 → 14.
4. **Fold into the active line**: merge `showreel-v3` into `feat/ch03-arm-drop-video`; copy the
   60fps handoff + OpenMotion prompt docs across. Run `npm run check`.
5. **Ch03 → main**: when Mark is happy with the interim state, fast-forward main to ch03 and push
   (pre-push hook runs the full check). Main checkout switches to `main`.
6. **Rulings from Mark** decide the rest of family A: art round 1 / music bed v2 → cherry-pick into
   ch03 or drop; bitmap-ring 1° turns → keep as pushed parked branch, remove worktree. Either way
   both worktrees go → 14 → 12.
7. **Family B (Gate 3, not now)**: finish metrology into `integration/tw-film`, then remove the
   rebuild / higgsfield / armament-wiring / debris-field / metrology worktrees (→ 12 → 7). Merge to
   main once when `proto/merged` is wired into `src/home/`.
8. **Later sweep**: delete the 23 merged branches; Mark decides homepage-redesign, the deploy
   snapshot, the stashes, and the 14 orphan branches.

## 2b. Executed 2026-11-25 (Mark: "Yes, run 1–3")

- **Step 1 (push/tag):**
  - Pushed `feat/ch03-arm-drop-video` (`21cbe853`, pre-push `npm run check` passed).
  - Pushed `integration/tw-film-2026-11-21` (no `check` script, so the gate skipped).
  - Tagged `d2a820dd` as `snapshot/deploy-home-2026-11-14` and pushed the tag. That checkout has
    no `.githooks/pre-push`, so no gate ran.
  - **Blocked by the pre-push gate, still local only:**
    - `home/art-rounds-2026-11-22`: no `node_modules` in that worktree.
    - `jg044/bitmap-ring`: `npm run check` failed.
  - Neither worktree was removed, so nothing is at risk; they're just not backed up off-machine.
  - **Follow-up (Mark: "Push with --no-verify"):** both pushed with `--no-verify` as backup-only
    pushes, and local matches origin (`7aefea8a`, `3884a2b4`). Every branch with unique work is now
    on origin.
- **Step 2 (archive):** moved 5,187 files (3.7 GB) to `.archive/worktrees-2026-11-25/<worktree>/`:
  - gate-2: `.scratch/` 3.5 GB, 2 untracked docs, `.claude/skills`, `settings.local.json`
  - ch04-beats and ch04-console: `.scratch/`
  - home-60fps: `.scratch/`
  - automation-recommender: `.claude/` items
  - The kilo checkouts had nothing to archive.
- **Step 3 (remove):** removed 7 worktrees with plain `git worktree remove` (no `--force`), going
  from 21 to 14. All branches kept.
  - `home-60fps-2026-11-22` was unregistered, but an empty folder stays: another process has it
    open. Delete it after a reboot or once that terminal or editor closes.
- **Seen during the run:** another session is still committing on `feat/ch03-arm-drop-video` (local
  `0a37d7fa` at 17:56, one commit past what was pushed). It is the live line; leave it alone.

## 3. Process log (raw material for the consolidation skill)

Order that worked, with the command and what it told me:

1. **Find prior state first.** `git log --all --since=<date> | grep -iE 'consolidat|merge|worktree'`
   found thread G and its status row in seconds. Memory files gave the latest wrap. Lesson: a
   previous consolidation pass usually left rulings ("keep deploy snapshot", "family B waits for
   Gate 3"). Re-verify, don't re-decide.
2. **Inventory**: `git worktree list --porcelain` → (path, HEAD, branch|detached). Includes other
   tools' checkouts (kilo pool, Codex) and sibling dirs that are really worktrees of the same repo.
3. **Per worktree**: last commit date, `rev-list --left-right --count origin/main...HEAD`,
   tracked dirt, untracked count, upstream. Plus `list_sessions` to see if any session is running
   there (none were).
4. **Commit counts lie** on branches far behind main. `git cherry` (patch-id) is better but still
   overstates (rebased/re-done work). **The metric that matters**: simulate the merge —
   `git merge-tree --write-tree origin/main <br>` → conflicts + `git diff --stat origin/main <tree>`.
   Example: `home/60fps` had 8 "unique" commits but adds 4 files / 67 lines.
5. **Containment**: `git merge-base --is-ancestor A B` for every pair → a branch fully inside
   another is removable regardless of its own count. Builds the family tree (60fps ⊂ art-rounds,
   bitmap-ring; rebuild/higgsfield/debris ⊂ integration).
6. **Dirt check must include ignored files**: `status --porcelain` hides `.scratch/` (paid renders,
   3.5 GB in one worktree) and `.env.local`. Use `git -C <wt> status --ignored --porcelain`, filter
   out build output (`node_modules`, `dist`, caches), size what remains with `du`.
7. **Unpushed check**: no upstream, or local ≠ origin (ch03 was 2 ahead despite having an
   upstream). Detached HEADs with unique commits are the highest risk — no ref protects them from gc.
8. **Repo-wide leftovers**: `git stash list` (stashes outlive worktrees), orphan branches with
   no worktree but unique patches.
9. **Group into families by the files they touch** (here `proto/merged/` vs `src/scene/`), pick the
   furthest-along branch per family (0 behind main, newest, clean merge), and plan reduction within a
   family before any merge to main.
10. **Order of operations for zero loss**: push/tag → archive ignored+untracked → remove worktree
    (branch kept) → merge → delete branch only after it is in main.

11. **Push from the branch's own worktree** so its pre-push gate runs against its own tree.
    Expect parked WIP branches to fail the gate (no `node_modules`, or a red `check`). The skill
    needs a fallback that doesn't skip hooks: leave the branch local while its worktree stays, or
    ask the owner about `--no-verify` for backup-only pushes.
12. **Hookless checkouts**: `core.hooksPath=.githooks` is relative, so an old checkout without
    the file pushes with no gate. Note it rather than rely on it.
13. **Re-read the target branch before you act.** The active branch moved twice during the run
    (another session). Never merge into or reset a branch someone is committing on; check
    `git log -1 --format=%ci` right before.
14. **Archive = `mv` on the same drive** into the ignored `.archive/worktrees-<date>/<name>/`,
    which is instant even for GBs. After that, `git worktree remove` without `--force` works,
    because ignored `node_modules` don't block it. That makes it a free safety check: if it
    refuses, something was missed.
15. **Windows lock**: removal can unregister a worktree and still leave an empty, locked folder.
    It's harmless; report it and don't fight it.
16. The app's `clean_up_worktrees` only covers sessions idle for 30+ days, so it was useless for
    worktrees a few days old. Raw `git worktree remove` was the right tool.

Skill design notes:
- Steps 2–8 are pure read-only and scriptable into one report (table per worktree with: family,
  merge-tree conflicts/files, contained-in, pushed, ignored-size, session running).
- Ownership matters: don't remove `.codex/`, kilo or app-managed `.claude/worktrees/` checkouts with
  raw git if the owning tool tracks them; check its cleanup command first.
- Design rulings (is this approach superseded?) are the owner's, not git's — surface them as a
  short list, separate from the mechanical steps.
- Output for Mark: cost on line one, one numbered approval list, paste prompt at the end.

## 4. December 1 audit and approved cleanup

Mark approved items 5, 6, 7, 9, 10, 11 and 12 from the read-only audit. Keep
the interim Chapter 03 reel live and leave `main` unpushed. The other
worktree removals, merges and creative decisions still require approval.

- **Showreel backup:** GitHub tag `backup/showreel-v3-2026-12-01` now points
  to `b3218ae0`, the previously local-only Remotion dependency commit.
  The normal pre-push gate passed lint, typecheck, all 1,567 unit tests,
  and the Station 2 check. GitHub `main` stayed at `cce56b21` and the
  Showreel branch stayed at `306b2880`.
- **Main checkout:** All 44 paths flagged as modified matched their indexed
  blobs byte for byte. A targeted index refresh cleared the stale size and
  timestamp data without staging changes. Six draft files moved into the
  ignored `.archive/main-checkout-2026-12-01/`, with original relative
  paths and matching SHA-256 hashes. Removed the duplicate refactoring
  assessment and codebase-memory ignore backup, and removed two generated
  Python cache files. The cache rule lives in the local Git exclude file.
  `.skills.json` remains local.
- **Silent-machine checkout:** Its tip `d11260d6` is in local `main`.
  Archived all 13 local skill files under
  `.archive/worktrees-2026-12-01/silent-machine-animation-d78d80/`,
  verified SHA-256 hashes, and removed the checkout with plain
  `git worktree remove`. Its branch is retained.
- **60 fps folder:** Rechecked that the leftover
  `.claude/worktrees/home-60fps-2026-11-22` folder was empty and unregistered,
  then removed it.
- **Kilo `powerful-astronaut`:** Still registered. The installed Agent
  Manager removal can fall back to `git worktree remove --force`, and
  the native worktree API uses force for registered checkouts. Neither
  route fits the handoff's no-force rule. A plain Git removal would need
  separate approval because the approved action specified Kilo cleanup.

Permanent checkout count moved from 16 to 15. The 52 local branches and
seven stashes remain. The old Chapter 03 checkout still holds its 883 MiB
scratch archive source. Family B remains parked until Gate 3. The tagged
production snapshot and Kilo `bumpy-battery` remain in place.

## 5. December 5 resume ledger

The December 5 read-only check found 16 registered worktrees, 53 local branches
and seven stashes. GitHub `main` was `cce56b21`. Local `main` at the start of the
documentation checkpoint was `e8b17cda`, eight commits ahead. Local-only files
in the main checkout include `.skills.json` and the provisional December 1 handoff.
Use the [December 5 handoff](HANDOFF-worktree-consolidation-2026-12-05.md) to resume.

### In `main` or preserved

| Work | Verified disposition |
|---|---|
| Chapter 3 interim reel | `feat/ch03-arm-drop-video` tip `6fa95bda` is in both local and GitHub `main` via `09c256c3`. The December 4 rollout preserved the published reel byte for byte. |
| November Chapter 3 records | `26570826`, `d11260d6` and `0276baa1` are in local `main`. The retired silent-machine checkout's tip is `d11260d6`. Its source ref and archived local skills remain available. |
| Previously approved cleanup | `9cf1256d` records items 5, 6, 7, 9, 11 and 12 as completed. Item 10 remains open with the method decision below. |
| Showreel dependency work | GitHub backup tag `backup/showreel-v3-2026-12-01` points to `b3218ae0`. Treat it as a backup. A change to `main` needs its own scope and review. |
| Homepage correction | `7ea9136a` and `e8b17cda` landed in local `main`. The homepage-only Cloudflare update is live. [Production and verification record](../project/context/deployment.md#december-4-2026-homepage-release). |
| Armament walkthrough groundwork | `64a55640` and `fb9fc9aa` are in local `main`. The December 4 upload preserved the existing public Armament pages. [Separate walkthrough handoff](HANDOFF-project1-dmr-scrub-walkthrough-2026-12-03.md). |
| Chapter 3 production assets | Mark asked to keep the Blender scenes, video cuts, storyboard and contact sheets. The local `.archive/ch03-armament-video-2026-12-01/README.md` indexes 25 SHA-256-verified copies (three scenes, six videos and 16 images, 174.2 MiB). Mark is editing the final video. |

### Remaining work and decisions

| Worktree or branch | State and next decision |
|---|---|
| `C:/Projects/jgun-portfolio-home-baseline-6fa95bda` → `homepage-phase-1-2026-12-04` | Committed tip `6fa95bda` is contained in `main`. The checkout has edits to `proto/merged/index.html` and `proto/merged/main.js`, and untracked `proto/merged/static.html`. Compare those files against the live fixes in `main` and the [December 3 jury plan](<C:/vaults/markimus-SecondBrain/04-Projects/Portfolio-Site/2026-12-03-homepage-jury-improvement-plan.md>). Preserve the checkout while that work is reviewed. |
| `home/art-rounds-2026-11-22` at `7aefea8a` | Tip is on GitHub. Mark still needs to decide whether to carry over any art or music. The earlier trial against `main` had four conflicts. |
| `jg044/bitmap-ring` at `3884a2b4` | Tip is on GitHub. The branch mixes art passes and an earlier 1° turn experiment that was rolled back for performance. The earlier trial had five conflicts. Review scope with Mark before bringing over work. |
| `claude/homepage-redesign-20261111` at `1b600c6c` | Tip is on GitHub. Earlier React design work awaits a ruling on any details worth carrying forward. The earlier trial had six conflicts. |
| `homepage-scrubbing-videos-ffaf5d` → `feat/ch03-arm-drop-video` | Code is contained and the selected media archive exists. The original checkout still holds the broader scratch set (about 883 MiB at the audit), local skills and logs. Keep it while Mark is editing. Any retirement requires a fresh inventory and owner approval. |
| Kilo `powerful-astronaut` at `cce56b21` | Item 10 remains open. Its commit is contained. The installed Kilo removal can force-delete a checkout. Keep it registered until Mark authorizes a non-force method and ownership and contents have been rechecked. |
| Detached production and Kilo checkouts | `deploy-home-d2a820dd` is the protected production snapshot, with a staged build and GitHub tag `snapshot/deploy-home-2026-11-14` pointing to `d2a820dd`. `bumpy-battery` at `4b3a6147` is contained in `main` and stays protected pending an owner decision. |
| `integration/tw-film-2026-11-21` at `fd7c7beb` | The GitHub tip contains `jg-041/armament-wiring` (`70b4a1a2`), `jg-041/higgsfield-improvements` (`0e3037cb`), `feat/torque-debris-field` (`95491f47`) and `torque-wrench/rebuild` (`5f49050d`). The branch is outside `main`. Keep Family B parked until Gate 3. The previous integration-to-main trial had 27 conflicts. |
| `feat/metrology-models` at `3c3ced05` and `codex/jg041-b4-retirement` at `ff3aefb3` | Both tips are on GitHub and outside `main`. Metrology is also outside `fd7c7beb`; its prior trial into that branch had 10 conflicts and the historical integration run recorded four Vitest failures. Carry those results forward as historical until rechecked. The retirement branch removes routes and code and needs its own approval. |
| Torque parent, nested worktrees, other refs and stashes | Preserve `jgun-torque-wrench`, its two nested worktrees and their ignored output. Inspect both children before any future parent retirement. Keep all branch refs and seven stashes in this pass, including work without registered checkouts. |

The December 4 incremental release leaves the [JG-044 Gate 2 and phase 7 work](../project/work/plans/JG-044-homepage-merged-concept.md) open. Confirm candidate ownership and approvals, compare worktree changes and branch diffs against current `main`, and record the paths in the first proposed batch. Treat earlier conflict counts as history and rerun merge simulations only for selected candidates. Continue with the approved scope after review.
