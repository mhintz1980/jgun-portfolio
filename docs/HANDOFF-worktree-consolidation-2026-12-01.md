# Worktree consolidation handoff — 2026-12-01

Workspace `C:/Users/Markimus/.buzz/REPOS/jgun-portfolio` on `main`.
Local HEAD is `9cf1256d`, four commits ahead of GitHub `main` at `cce56b21`.

## Done

- Published only the GitHub tag `backup/showreel-v3-2026-12-01` at `b3218ae0`.
  The Showreel branch tip on GitHub is still `306b2880`.
- Cleared all 44 false modified flags by refreshing their index entries after
  matching every file to its recorded Git blob.
- Archived six drafts to `.archive/main-checkout-2026-12-01/` and all 13 local
  silent-machine skill files to
  `.archive/worktrees-2026-12-01/silent-machine-animation-d78d80/`.
  Every file passed a SHA-256 check after moving.
- Removed the verified duplicates and generated Python bytecode. The bytecode
  cache now has a local Git exclude rule. The local `.skills.json` remains.
- Removed the silent-machine checkout with plain Git and preserved its branch.
  Removed the empty, unregistered 60 fps folder. The permanent count is 15
  worktrees, 52 local branches, and seven stashes.
- Committed only the [consolidation log](worktree-consolidation-log-2026-11-25.md)
  as `9cf1256d`. The backup-tag pre-push gate and a separate check of the
  committed tree passed lint, typecheck, all 1,567 tests, and Station 2.
  The temporary verification checkout was removed.
- Verified that the [homepage](https://studiomark.dev/home/) returns HTTP 200
  and that the live interim video matches the recorded source byte for byte.

## Next action

Get Mark's decision on using plain Git to remove Kilo's detached
`powerful-astronaut` checkout. Recheck ownership, cleanliness and containment
immediately before any approved removal. It was clean and at `cce56b21` in the
audit. Both installed Kilo paths can use forced Git removal, so it remains
registered. The approved item specified the owning Kilo command.

## Remaining work and approval boundaries

- Old Chapter 03 checkout `homepage-scrubbing-videos-ffaf5d` remains open with
  883 MiB of ignored scratch. Archive and verify that material before removal,
  once Mark clears that item. The interim reel remains the live version.
- Mark still has to decide whether to port the art round or music bed v2,
  whether the older redesign is superseded, and whether Kilo `bumpy-battery`
  is separately protected. Leave the bitmap experiment on its pushed branch.
- Keep the production snapshot and its untracked `stage/` directory. Keep
  Family B parked until Gate 3. At that point resolve metrology on the
  integration branch, verify the combined result, and close the nested
  worktrees before the torque rebuild parent. Review the B4 retirement separately.
  The existing integration record still shows four test failures and 27
  simulated merge conflicts against main.
- Leave main unpushed and retain every branch and stash. Paid renders, new
  merges, and deployment require separate owner decisions.
- This handoff and `.skills.json` are local untracked files. The approved commit
  covered the consolidation log.

## Tooling manifest

| Phase | Tools and purpose | Owner staging notes |
| --- | --- | --- |
| Cleanup and validation | Git for Windows 2.56.0.windows.1 for scoped refs and worktree removal. PowerShell 7.6.10 and Python 3.13.10 for guarded changes and hash verification. | Retain these versions for a continuation unless an upgrade is needed. |
| QA | Node 26.13.1, npm 11.20.0, Biome 2.6.6, TypeScript 5.9.3, and Vitest 4.1.11. | Run the repository gate again if code is integrated at Gate 3. |
| Kilo ownership | Kilo Code VS Code extension 7.4.15 inspected locally. Its removal commands were not used. | Check whether a later version exposes a targeted removal without force before choosing that route. |
| Production and creative tools | Live read-only HTTP check. Wrangler, Blender, Remotion rendering, and Higgsfield generation were not used. | No tool changes staged for the next phase. |

Suggested skill for the next handoff is the repo-local `handoff` skill.

## Ready-to-paste prompt

```text
Workspace: C:/Users/Markimus/.buzz/REPOS/jgun-portfolio on main.
Read C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/docs/HANDOFF-worktree-consolidation-2026-12-01.md.
Next action: get Mark's decision on plain Git removal of Kilo's detached powerful-astronaut checkout. Recheck ownership, cleanliness and containment before any approved removal. Old Chapter 03 checkout archival and removal need separate approval.
Keep main unpushed and the interim Chapter 03 reel live. Preserve branches, stashes, the production snapshot and bumpy-battery. Keep Family B parked until Gate 3.
```
