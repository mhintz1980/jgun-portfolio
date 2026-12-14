# Branch and worktree inventory — 2026-12-13

One-page breakdown of work that is **not on `main`**. Method: every local branch measured as
`git rev-list --count main..<branch>` (ahead) and `<branch>..main` (behind), last-commit date and
subject, and the top-level areas it touches versus its merge base. Worktrees read from
`git worktree list --porcelain`. Full raw table: `.scratch/branch-inventory.tsv` (machine-local).

**54 branches:** 26 are fully merged into `main` (0 ahead) and 28 carry unmerged commits.
Nothing here is deployed. Nothing was deleted; recommendations are proposals only.

## How to read this

- **ahead** = commits that exist only on that branch. A branch with 0 ahead is safe to prune.
- **behind** grows with age; the showreel lane is ~138 behind, so its diffs look enormous — that
  is drift, not scope.
- Only four groups actually matter: **homepage**, **showreel/film**, **torque-wrench**, **stale**.

## 1. Homepage (`proto/merged`) — iterations of what is now live

Live `/home/` is `proto/merged` overlaid at deploy (Pages `16c4aca7`). These branches are earlier
rounds of that same page, so most are history rather than missing work.

| Branch | Ahead | Last | What it is | Call |
| --- | --- | --- | --- | --- |
| `home/art-rounds-2026-11-22` | 11 | Nov 22 | art round 1: lit lens film, headline on first paint, clean carbine exit, gapless music bed, footer copy | **Check**: confirm which of these are actually in the live page |
| `home/60fps-2026-11-22` | 10 | Nov 22 | re-encode reticle film 12.7 MB → 2.0 MB | **Landed** — `proto/merged/reticle-film.mp4` is 2.1 MB |
| `jg044/bitmap-ring` | 15 | Nov 22 | bitmap-ring art round, 1,567 files under `proto/merged` | **Check** if the ring art is live; else port the art only |
| `home/canvas-heading-sync-2026-11-14` | 18 | Nov 14 | Work heading synced with the Claude Design canvas | Superseded by later rounds |
| `codex/homepage-export-production-20261114` | 17 | Nov 14 | publish the owner-exported page faithfully | Superseded |
| `codex/homepage-canvas-release-20261113` | 17 | Nov 13 | canvas homepage deployment record | Superseded |
| `backup/jg043-local-carousel-duplicate-2026-11-14` | 9 | Nov 14 | arc carousels + 9 stack images, duplicate backup | Archive |
| `claude/homepage-redesign-20261111` | 12 | Nov 19 | 11-11 redesign session sources (CaseStudies, ModelBench, lifecycle) | Archive; different page architecture |
| `claude/claud-design-homepage-edit-8f0c1c` | 2 | Nov 10 | Claude Design canvas edits + handoff | Archive |
| `claude/project-thread-tlq9j4` | 13 | Nov 2 | armament under-construction page, phone eyelet room | Archive |

## 2. Showreel / JG-041 armament film — a separate lane, not the site

This is the film production lane (Remotion + Blender/Modal). It is deliberately independent of the
portfolio pages and was never meant to ship to `studiomark.dev`.

| Branch | Ahead | Last | What it is | Call |
| --- | --- | --- | --- | --- |
| `t3/laser-etch-scrub-hud` | 2 | **Dec 6** | Laser Etch short labels at 24 cps + desktop label scrim | **Newest unmerged work in the repo** — review first if the film resumes |
| `jg-041/higgsfield-improvements` | 25 | Nov 20 | allow M249 + AI audio in the film, 2026-11-20 rulings | Keep (film lane) |
| `jg-041/armament-wiring` | 23 | Nov 16 | two-line carbine label, hand-off to the light table | Keep |
| `jg-041/armament-spin` | 21 | Nov 15 | carbine spin shot with camera motion blur | Keep |
| `claude/jg-041-line-slice-2` | 10 | Nov 9 | "The Line" slice 2 — machine linework, x-ray outline | Keep |
| `claude/jg-041-line-slice-2-9026ef` | 2 | Nov 12 | handoff count update | Keep |
| `showreel-v3` | 1 | Nov 22 | motion-blur/noise toolchain docs | Keep |
| `integration/tw-film-2026-11-21` | 30 | Nov 21 | merge of the film lane with the debris branch | Archive after the debris port |
| `codex/jg041-b4-retirement` | 4 | Nov 21 | housekeeping direction + retirement notes | Archive |
| `claude/advisor-opus-4e6f71` | 3 | Nov 15 | handoff wiring status | Archive |

## 3. Torque wrench — superseded by the port, plus rejected metrology

| Branch | Ahead | Last | What it is | Call |
| --- | --- | --- | --- | --- |
| `feat/torque-debris-field` | 13 | Nov 19 | the source of the debris field now on `main` | **Superseded** — keep as provenance |
| `feat/metrology-models` | 21 | Nov 17 | metrology CAD models + scripts | Hold: models may be reusable even if the bench was rejected |
| `wip/metrology-workbench` | 13 | Nov 13 | granite bench/props first pass | **Rejected by owner** ("not up to portfolio quality") — archive |
| `torque-wrench/rebuild` | 20 | Nov 19 | older integrated torque lane | Superseded by `main` |
| `claude/project-thread-kad6t1` | 16 | Oct 24 | camera-HUD verifier shot-timeout + docs | Superseded |

## 4. Stale / one-commit

| Branch | Ahead | Last | What it is | Call |
| --- | --- | --- | --- | --- |
| `docs/f1-f2-owner-ruling-reconciliation` | 1 | Oct 31 | README/TODO reconciliation | Check if still accurate, else drop |
| `codex/jg033-signature-shot` | 5 | Oct 13 | old signature-shot handoff | Archive |
| `archive/ccr-review-20261007` | 1 | Oct 7 | ring-switch authorship plan + state machine | Archive |

## Fully merged (0 ahead) — safe to prune

26 branches, including `feat/debris-field-port` (merged today), `homepage-phase-1-2026-12-04`,
`claude/homepage-concept-3-verdict-f323c0`, the `claude/homepage-prototype-*` series,
`claude/jg-041-*` review branches, `feat/ch03-arm-drop-video`, `spike/60fps-scrub-2026-11-23`,
`save/jg044-frame-scrub-2026-11-21` and `codex/homepage-*`. Full list in the inventory script output.

## Worktrees (17)

| Worktree | Branch | Note |
| --- | --- | --- |
| main checkout | `main` | clean |
| `C:/Projects/jgun-portfolio-home-baseline-6fa95bda` | `homepage-phase-1-2026-12-04` (merged) | baseline snapshot; prune candidate |
| `C:/Users/Markimus/.buzz/REPOS/jgun-home-redesign` | `claude/homepage-redesign-20261111` | independent redesign tree |
| `jgun-torque-wrench` | `torque-wrench/rebuild` | older torque tree |
| `jgun-torque-wrench/.scratch/worktrees/{metrology-models,torque-debris-field}` | feature branches | debris source now ported |
| `.claude/worktrees/*` (8) | film/homepage feature branches | see table above |
| `.claude/worktrees/deploy-home-d2a820dd` | detached | preserved homepage deploy source |
| `~/.local/share/kilo/.../powerful-astronaut` | detached | tool scratch |
| `AppData/Local/Temp/jgun-check-d99f2d74` | detached | **temp verification worktree — prune candidate** |

## Suggested next moves (none executed)

1. Review `t3/laser-etch-scrub-hud` (Dec 6) when the film lane resumes.
2. Decide on the three "check" homepage items — art rounds, bitmap ring, and whether any effect you
   remember is missing from the live page.
3. Prune the 26 merged branches and the temp worktree if you want the list to mean something again.
4. Keep the metrology model repo (`feat/metrology-models`) even though the bench was rejected; the
   CAD may be reusable for a later environment.
