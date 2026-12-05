# Handoff — worktree consolidation and Armament video, December 5, 2026

Workspace `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` on local `main`.
The [resume ledger](worktree-consolidation-log-2026-11-25.md#5-december-5-resume-ledger)
is the branch and worktree decision record. [TODO](../TODO.md) links to the current
pickup. This handoff supersedes the provisional December 1 handoff for the next session.

## Done

- Chapter 3's `6fa95bda` reached `main` via `09c256c3` before the current session.
  Local `main` has the November handoff records `26570826`, `d11260d6` and
  `0276baa1`, and December cleanup checkpoint `9cf1256d`. The December cleanup
  completed items 5, 6, 7, 9, 11 and 12. Item 10 remains pending.
- Homepage `7ea9136a` includes theme-specific reticle text inversion, the gear
  reveal and the footer “Need help bringing your design from concept to reality?”
  `e8b17cda` adjusts public Chapter 3 copy for the launch validator. Only the two
  homepage files were changed in the December 4 Pages release, with the interim
  reel byte-identical. Wrangler confirmed release
  `7888d033-9d35-4d63-bb47-f9cffd470ca4` as latest production on December 5.
  [Live homepage](https://studiomark.dev/home/) · [Release and rollback evidence](../project/context/deployment.md#december-4-2026-homepage-release).
- The docs checkpoint follows local source `e8b17cda`, eight commits ahead of
  GitHub `main` (`cce56b21`) before the checkpoint. Separate Armament walkthrough
  groundwork `64a55640` and documentation `fb9fc9aa` are among those eight.
  `git ls-remote` confirmed the remote tip. The December 5 checkout inventory
  found 16 registered worktrees, 53 local branches and seven stashes.
- Preserved 25 selected Chapter 3 files in
  `.archive/ch03-armament-video-2026-12-01/README.md` under the workspace. The
  selected copies include Blender scenes, generated and edited video cuts,
  storyboard and contact sheets. Originals remain in place.

## In progress and deferred

- Mark is editing the final Armament video. Keep the interim Chapter 3 reel
  live while that continues. The [November Chapter 3 handoff](HANDOFF-ch03-lineup-animatic-2026-11-28.md)
  has the v5 and v5.1 history. The [December 3 walkthrough handoff](HANDOFF-project1-dmr-scrub-walkthrough-2026-12-03.md)
  covers separate implementation work.
- The December 4 homepage comparison checkout has uncommitted navigation and
  accessibility work in `proto/merged/index.html`, `proto/merged/main.js` and
  `proto/merged/static.html`. The reticle release landed independently, so
  compare overlapping files against current `main` before any port. The three
  older homepage branches still await creative decisions. Gate 2 and phase 7
  integration into `src/home/` are open. Family B remains parked until Gate 3.
- Item 10, Kilo `powerful-astronaut`, still needs approval for a non-force
  removal method after rechecking the checkout. Preserve the old Chapter 3
  checkout, the tagged deployment snapshot and Kilo `bumpy-battery`. The ledger
  lists the other branch decisions and nested worktrees.
- The isolated homepage release check passed 1,575 tests, lint, TypeScript and
  Station 2. Desktop and narrow reduced-motion smoke checks passed. Repeated
  performance samples varied, so stable 60 fps remains unverified. Prior Family
  B conflicts and four Vitest failures remain historical open evidence.

## Next action

Re-run the read-only candidate audit using the ledger. Start by comparing the
December 4 comparison checkout’s three changed files with current `main` and
the jury plan. Present the smallest approved set you can identify as a named
list of files and commits. Identify any owner decisions still needed before
applying it. Keep the other homepage experiments and Gate 3 work parked.

## Approval boundaries

The last authorization for production covered the December 4 homepage update.
Keep GitHub `main` unpushed and preserve the public interim reel. Obtain approval
before another deployment, retiring a checkout, deleting a ref or stash, or
integrating work whose scope is still undecided. Keep `.scratch`, `.archive`,
the protected production stage and the untracked local material out of commits.
Use explicit paths if staging later and verify the resulting commit in isolation.

## Tooling manifest

| Phase | Tools and versions | Purpose and owner notes |
|---|---|---|
| Next read-only review | Git `2.56.0.windows.1` | Local ancestry, tracked and untracked status, focused diffs, and `ls-remote` for upstream tips. Use `merge-tree` for a fresh simulation when a candidate merge is in scope. `handoff` skill used for this checkpoint. |
| After an integration is approved | Node `26.13.1`, npm `11.20.0`, Playwright `1.56.1` | Run `npm run check` in an isolated checkout and choose the existing runtime verifier with the repo `verify-jg` skill. Use `perf-probe` if landing another scroll or video change. |
| If a later public update is approved | Wrangler `4.168.0`, Chrome `158.0.8127.108` on December 5, repo launch validator from `e8b17cda` used at release | Verify production route and asset scope with the runbook and `asset-and-bundle-hygiene`. Wrangler deployment listing was used for this checkpoint. A new upload, browser run, Blender, Modal and media generation were unused for the documentation checkpoint. |

## Ready-to-paste next-session prompt

```text
Read C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\HANDOFF-worktree-consolidation-2026-12-05.md and the linked resume ledger and TODO. Work in C:\Users\Markimus\.buzz\REPOS\jgun-portfolio on local main.

Resume with a read-only consolidation audit. Start by comparing the three uncommitted homepage files in C:\Projects\jgun-portfolio-home-baseline-6fa95bda with current main and the linked jury plan. Recheck what is already contained, what is backed up upstream, and which changes have owner approval. Show the first proposed integration batch by file and commit, along with any decision still needed. Stop before applying the batch.

Keep GitHub main unpushed and keep the live interim Chapter 3 reel while I edit the final Armament video. Preserve the archived media, dirty worktrees, production snapshot, branch refs and stashes. Leave Family B parked until Gate 3. Do not delete worktrees, force-remove anything or deploy without my approval.
```
