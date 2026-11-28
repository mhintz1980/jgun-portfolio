# Handoff: Ch03 "Armament Line-Up" animatic v5 approved, v5.1 end card added, not deployed (2026-11-28)

- **Workspace:** `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` (main checkout, branch `main`).
- **State:**
  - `origin/main` = `cce56b21`. Local `main` is three docs commits ahead: `26570826`, `d11260d6` and
    this handoff's commit. None are pushed.
  - Live `studiomark.dev/home/` = Cloudflare Pages `d1a8edae`, **unchanged**.
- **Previous handoff:** `docs/HANDOFF-ch03-interim-live-2026-11-26b.md`
- **Plan:** `project/work/plans/JG-044-ch03-armament-lineup-plan.md`, with a full ruling log for v2–v5.1.
- **Spend this session:** $0. Everything rendered locally (Blender 5.3 Eevee); no Modal, Higgsfield or
  Cloudflare.

## Done

1. **Animatic.** File: `.scratch/ch03-lineup/animatic/lineup-animatic-v5.1.mp4`.
   - 45 s, 24 fps, 1280×720, 1,080 frames, 0 missing, about 6.3 MB.
   - Mark approved **v5** ("that looks good"). v5.1 adds only the end-card copy he dictated, and he has
     not reviewed it yet.
   - Sections:

     | Section | Content |
     |---|---|
     | S0 | Cold open |
     | S1 | MK-18 carbine: rail, receivers, then the upper hinges open and the BCG slides out |
     | S2 | FUMA-K DMR: receivers, then handguard and top rail, ending on the muzzle |
     | S3 | ACR, mag drop |
     | S4 | Part Families: BCGs, receivers, handguards across all three rifles |
     | S5 | Line-up |
     | S6 | M249 act |
     | S7 | End card |

2. **Line-up rulings by Mark:**
   - Only platforms he knows. Both bullpups (B and E) are out.
   - The ACR is missing its stock, so its buttstock is grafted from `Scar 16.glb`. Mark: "keep it".
   - The placeholder drawing beat was dropped.
   - The ACR's BCG parts (`ACR-05/07/08` + extractor) were confirmed by Mark.
   - Keep the S4 Part Families beat.
   - His STS_BCP reference renders are not used (brand engraving, AI watermark, low resolution).
3. **M249 act re-rendered in Eevee (v5) from a derived blend.**
   - **Build:** `scripts/build_m249_v5.py` opens `m249_ch03_studio_ready.blend` and **saves it as
     `.scratch/ch03-lineup/m249_v5.blend` before anything else**. The studio blend's mtime is still
     11-25 17:50.
   - **Windage knob:** Mark exported `9350007 Knob, Windage` to `C:\Projects\CAD\Armament\`. It replaces
     the stand-in `9350015 - Knob Assembly-1-1`. The 11-25 remodel had put that copy of the elevation knob
     assembly on the windage axis. The new knob is parented to the hidden stand-in mesh, so it follows the
     explode, and it copies the stand-in's `hide_render` keys.
   - **Slide highlight:** a new highlight on `9348392 Slide`, labelled "SLIDE · CARRIER". That label is
     provisional and Mark still has to word it.
   - **Unchanged:** the receiver sweep and the "RECEIVER WELDMENT" title.
4. **End card (v5.1).**
   - Copy: `ARMAMENT` / `MAJOR FIREARM COMPONENTS` / `receivers · bolts · BCGs · handguards · muzzle
     devices` / `small arms kits · complete LMG package`.
   - It's an overlay only, so no re-render was needed.
   - "muzzle devices" is my addition, taken from Mark's note that muzzle devices were a big part of his
     work. Drop it if he prefers.
5. **M249 exports reviewed:** see `.scratch/ch03-lineup/m249_export_list.md`.
   - The progressive spring is parked; nobody knows where it goes.
   - The MK46 feed cover is already in the scene under another name.
   - The bolt, barrel group, trigger group, carry handle and bipod are not coming.
   - The `REMODEL_*` stand-ins stay and are never highlighted.
6. **Docs:** the plan doc, `TODO.md` JG-044 and this handoff.

## Where things are (all gitignored, under `.scratch/ch03-lineup/`)

**Scripts** (in `scripts/`):

| Script | Role |
|---|---|
| `build_lineup.py` | Builds the rifle scenes S0–S5 and the VSE timeline. Writes `build_report.json`, the single timeline source. |
| `build_m249_v5.py` | Builds the derived M249 blend. Writes `m249_report.json` (callouts in global frames, offset 696). |
| `project_callouts.py` | Projects part bounding boxes to screen per scene. Subtracts the report's `offset`. |
| `assemble_animatic.py` | Draws the overlays (PIL) and encodes the MP4 (ffmpeg). Its `--check <dir>` mode previews the overlays. |

Snapshots `*_v1..v4.py` sit alongside them.

**Blends:** `lineup_breakdown.blend` (S0–S5), `m249_v5.blend` (S6), and older `lineup_breakdown_v1..v3.blend`.

**Frames and outputs** (in `animatic/`):
- Frames: `frames/<Scene>/f_####.png` for the rifles; `frames/S6_M249/l_####.png` for the M249, in local
  frames.
- Overlay data: `callouts/<Scene>.json`.
- Contact sheets: `sheets_v5.1/`.
- Look test: `v5_look_test.png`.

**Rebuild commands** (Blender is `C:/Program Files/Blender Foundation/Blender 5.3/blender.exe`):
- Rifle scenes: render each one with `-S <scene>`, because animation only evaluates in the active scene.
- M249: `blender -b m249_v5.blend -S S6_M249 -o .../frames/S6_M249/l_#### -F PNG -a`.
- Then run `python scripts/assemble_animatic.py`.

## Next action (one step)

Ask Mark how he wants the reel to go live. He said go to deploy on 2026-11-28, then retracted it
("leave the studiomark.dev site as it was; let me rethink this"). Do not deploy, and do not touch
`proto/merged/arm/drop-reel.mp4` or `proto/merged/main.js`, until he decides.

Any live version needs **a clean assembly mode**, and none exists yet. It should drop the timecode,
section labels, the "ANIMATIC · not a final render" footer and the grey Higgsfield placeholder cards,
and keep the callouts, titles and end card. Mark picked "clean cut" before he stopped the deploy.

## Waiting on Mark (do not start without him)

- **Go to render the queued S2 muzzle-device highlight.** The spec is in the plan doc under "Queued for
  the next render". It is S2 only: 132 frames, local, $0.
- **Optional:** a fourth "MUZZLE DEVICES" row in S4. I suggested it; he hasn't answered.
- **The slide label.** Currently "SLIDE · CARRIER".
- **The windage knob's facing.** Both faces are nearly identical, so it may be flipped.
- **Music, or a tempo grid.** The cut is silent.
- **Higgsfield plates H1–H3** (cold-open haze, light-streak transition, line-up backdrop). Each needs an
  `/estimate` and his go.
- **Phase C final render** (plan: about $1–2 on Modal). Quote it first.
- **Still open from 26b:** the Astra ruling on the drop reel, Gate 2, and phase 7. All untouched.

## Known issues / risks

- **The animatic's only source is in `.scratch/`.** `.scratch/` is gitignored and treated as disposable,
  so the scripts can be lost. If Mark wants them kept, copy `scripts/*.py`, `m249_export_list.md` and
  `m249_v5_render_settings.json` into a tracked folder, for example `scripts/ch03-lineup/`. That needs
  his OK; it was not done.
- **Formats differ.** The animatic is 1280×720 at 24 fps; the live reel is 1920×1080 at 30 fps. A final
  render should target 1080p.
- **Eevee looks darker than the old Cycles frames.** It now matches the rifles, but the receiver detail
  reads darker than in the interim cut.
- **CRLF files:** the 44 CRLF→LF working-copy files in the main checkout still show as `M`. Do not commit
  or `git checkout` them (see 26b).
- **Blender 5.x API:** to edit one object's fcurves, use
  `bpy_extras.anim_utils.action_get_channelbag_for_slot(action, ad.action_slot)`.

## Approval state and boundaries

- **Mark approved this session:**
  - animatic v4 and v5, the S4 beat and the ACR BCG;
  - the end-card wording (dictated; the rendered v5.1 card is not yet reviewed, and "muzzle devices"
    still needs his OK);
  - this docs commit.
- **Retracted:** the deploy to studiomark.dev.
- **Push:** not done. The last instruction was "move on to updating docs, and committing".
- **Not authorized:**
  - any deploy;
  - any push;
  - any Modal, Higgsfield or cloud spend;
  - the queued S2 re-render;
  - phase 7;
  - adding `.glb` files to `/home/`;
  - committing, deleting or pruning `.scratch/`, including `.scratch/ch03-m249-video/` in the worktree
    `.claude/worktrees/homepage-scrubbing-videos-ffaf5d`;
  - saving into the M249 studio blend.

## Ready-to-paste next-session prompt

```text
Read first:
1. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/AGENTS.md
2. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/TODO.md (JG-044)
3. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/docs/HANDOFF-ch03-lineup-animatic-2026-11-28.md
4. C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/project/work/plans/JG-044-ch03-armament-lineup-plan.md

Workspace: C:/Users/Markimus/.buzz/REPOS/jgun-portfolio (main checkout, branch main; origin/main = cce56b21, local main 3 docs commits ahead, unpushed; live studiomark.dev/home/ = Pages d1a8edae, unchanged).
Animatic: .scratch/ch03-lineup/animatic/lineup-animatic-v5.1.mp4 (local only; v5 approved by Mark, v5.1 end card not yet reviewed by him).

Next action: ask Mark how the line-up reel should go live (he retracted the 2026-11-28 deploy to rethink it). Before any live version, add a clean assembly mode to .scratch/ch03-lineup/scripts/assemble_animatic.py (no timecode/section/footer burn-ins, no Higgsfield placeholder cards; keep callouts, titles, end card). Queued on his go: the S2 muzzle-device highlight (spec in the plan doc).

Boundaries: no deploy, no push, no Modal/Higgsfield/cloud spend, no phase 7 without Mark's explicit go for that action. Never save into the M249 studio blend. Never add .glb files to /home/. Do not commit, delete or prune .scratch/ (including .scratch/ch03-m249-video/ in worktree .claude/worktrees/homepage-scrubbing-videos-ffaf5d).
```
