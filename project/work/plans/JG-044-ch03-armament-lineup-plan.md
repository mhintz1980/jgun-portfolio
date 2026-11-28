# JG-044 Ch03 — "Armament Line-Up" drop reel: plan (draft 2026-11-26, for Mark to dial in)

Replaces the interim Project 03 drop reel (`proto/merged/arm/drop-reel.mp4`: AR-15 spin 22 s +
0.5 s crossfade + M249 WIP cut 18.2 s). One film, one studio and one light rig. No crossfade
seam. Mark's rule: **see every section as a Blender breakdown (animatic) before any render
spend.**

Status (2026-11-28): **Phase B dial-in.** Mark approved animatic v5 ("that looks good"). v5.1 is v5 plus
the end-card copy he dictated, which he has not yet reviewed. All local; spend so far $0. The live site is unchanged (Pages `d1a8edae`). On 2026-11-28 Mark said go to deploy, then retracted
it ("leave the studiomark.dev site as it was"); he is rethinking how the reel goes live.
Still open on the *current* live reel: the Astra packet (never sent) and Gate 2. Mark decides
whether this plan supersedes the Astra step.
Handoff: `docs/HANDOFF-ch03-lineup-animatic-2026-11-28.md`.

## Carried rulings (unchanged)

- The M249 act uses **Markimus CAD only**. `m249_FN.glb` stays a hidden reference. No voiceover,
  darker studio, redacted `[REF ONLY]` drawing crops. The viewer must get the
  reverse-engineering workflow: hand metrology → later 3D-scanner verification →
  SolidWorks CAD/prints, materials/heat treatment/finishes, custom OEM springs → outsourced
  prototypes.
- Labels name the pattern only. No brands or logos on screen. No `.glb` on `/home/`.
- Higgsfield never generates the guns. It provides atmosphere plates and transitions only.
  Each generated clip needs an Astra ruling. Spend happens only on Mark's go for that exact
  run.
- Every cut goes to Mark as stills plus a separately named review MP4. The live file is
  replaced only after acceptance, and deploy is its own go.

## Candidate models (inventory 2026-11-26, local Blender, $0)

Sheet: `project/work/evidence/JG-044-ch03-lineup/candidates-workbench-2026-11-26.png`

| ID | File | Silhouette | Meshes / tris | Prep notes |
|---|---|---|---|---|
| A | `C:\Projects\CAD\Armament\MK-18 Final Assy - no optics.glb` | AR-15-pattern carbine (current spin model) | 104 / 0.5 M | **no materials**, so part names must be mapped to `MAT_*`. The with-optics file has named red-dot/holo optic parts, which are brands, so use the no-optics file. Long axis on X. |
| B | `…\Armament\Assembled Precision - no logo.glb` | long precision rifle, bullpup layout | 100 / **3.6 M** | SolidWorks colour-hash materials; French feature names. Long axis on Y. Needs a decimated proxy for the animatic. |
| C | `…\ACR\ACR-ASSY.glb` | modular carbine, no stock in the model | 63 / 0.5 M | Debug colours (lime/red/blue) need a full material pass. "ACR" is a brand: label by pattern only. |
| D | `…\PI-ARMS\FUMA-K V3-GRAY dmr.glb` | 7.62 DMR | 189 / 1.1 M | Colour-hash materials; French feature names. |
| ~~E~~ | `…\PI-ARMS\pi-arms rogus.glb` | bullpup. **Dropped 2026-11-26 (Mark): outside his platforms** | 93 / **4.2 M** | The heaviest file; use a proxy. "PI-Arms" is a brand name. |
| F | `.scratch/ch03-m249-video/m249_ch03_studio_ready.blend` | belt-fed LMG (Markimus CAD) | rigged, 9 cameras | Existing studio set: 4 area lights, 8 `MAT_*`, dark floor. Interim frames are 1920×1080 at 24 fps (`render/frames/`, 280 frames). |

Silhouettes are distinct enough for a line-up: carbine, precision bullpup, modular carbine,
DMR, compact bullpup, belt-fed.

### Mark's ruling 2026-11-26 (animatic v2)

- **Scope: only platforms Mark knows.** That means 5.56/7.62 assault rifles (AR-15/MK-18, ACR,
  AK-pattern) and belt-fed guns (M240/M249, MK46/MK48). He listed his models as "MK18, AR15, ACR,
  M249 (partial)". A is the AR-15/MK-18 model: its part names include "AR15-charge handle latch".
- **E (bullpup) is out.** C (ACR) takes the S3 slot in animatic v2. The FUMA-K (D) was the other
  option, but it is already the S2 DMR shot.
- **B (Precision) is out too (Mark 2026-11-27: "Drop Bullpup").** It was also a bullpup-layout .308.
  `LINEUP = ["C", "D", "A"]`; its old slot became S4 Part Families.
- **v3 (2026-11-27): C has a stock again.** The ACR model's buttstock is missing. Mark offered
  two options: graft a stock from `Scar 16.glb`, or use the SCAR in place of the ACR. Claude grafted
  the SCAR's stock group onto the ACR:
  - folding adapter (`FN-Scar 215/801/802/810/812/444` and its screws), M4 buffer tube and M4
    collapsible stock (`ESP-M4-*`);
  - true scale, on the bore axis, with the adapter's main plate set flush to the ACR's rear face
    (1 mm overlap);
  - the adapter's forward tab sits inside the ACR receiver, and the SCAR sling cup is left out;
  - the gun is 0.90 m overall.

  Source: `.scratch/ch03-lineup/models/Scar 16.glb`, a copy of Mark's attachment. The rest of the
  SCAR is deleted at build time.
- **v4 (2026-11-27), Mark's direction:**
  - Keep the buttstock.
  - Drop the bullpup (B). Line-up is now C/D/A.
  - Drop the placeholder drawing beat.
  - Call out the part families he has modelled many of: bolts, carriers, receivers, aluminium rails and
    handguards.
- **v4 build:**
  - **One timeline table** in `build_lineup.py`, written to `build_report.json` and read back by the
    assembler:
    S0 72 · S1 156 · S2 132 · S3 132 · S4 Families 108 · S5 96 · S6 M249 280 · S7 end card 104
    (1,080 frames).
  - **Highlights** reuse the M249 sweep colour (1.0, 0.42, 0.06), with emission = alpha × 1.15.
    Callout leader lines are projected per scene by `project_callouts.py`.
  - **Takedown motion only on the AR (A):** the upper pivots on the front pin and the BCG slides out
    the rear. C and D get exterior callouts only.
  - **S4 Part Families** is Claude's addition and self-contained (cut it via its block and its
    `LENGTHS` row): BCGs, then receivers, then handguards/rails, from all three guns.
    **Mark 2026-11-27: keep S4.** C's BCG (`ACR-05/07/08` + extractor), first picked by shape, was
    **confirmed correct by Mark 2026-11-27**.
  - **M249:** text tag "RECEIVER WELDMENT" on its existing receiver beat. A full M249 re-render waits on
    Mark's exports (`.scratch/ch03-lineup/m249_export_list.md`): the bolt, barrel group and trigger
    group are missing or stand-ins.
  - **Mark's reference renders** (`C:\Projects\work-assets\portfolio\sample work\STS_BCP`) are not
    used:
    - a client brand engraving;
    - garbled engraved text and an AI watermark on two renders;
    - the handguard render is only 800×600.
- **v5 (2026-11-27): M249 act re-rendered locally in Eevee.**
  - Built by `scripts/build_m249_v5.py`, which opens the studio blend, saves it as `m249_v5.blend` first,
    and leaves the studio blend unchanged (mtime still 11-25 17:50).
  - Scene renamed `S6_M249`. The lineup S5 Eevee/AgX settings are copied in, at 1280×720. The FN reference
    collection is not rendered.
  - Mark exported `9350007 Knob, Windage`. It replaces a stand-in: a second elevation knob assembly
    (`9350015-1-1`) that sat on the windage screw.
  - Mark parked the progressive spring. The other missing parts are not coming. The stand-ins stay and are
    never highlighted.
  - **Callouts:** the authored receiver sweep plus the "RECEIVER WELDMENT" title; a new highlight on
    `9348392 Slide` (carrier analogue) at local 62–128, provisionally labelled "SLIDE · CARRIER", for Mark
    to confirm. No bolt callout and no rail callout: the handguard rails are REMODEL stand-ins.
  - **Callout frames:** `m249_report.json` holds the M249 callouts in global frames plus an offset of 696.
    `project_callouts.py` subtracts the offset; the assembler reads `frames/S6_M249/l_####.png`.
  - **Mark 2026-11-28: v5 approved ("looks good").** The "SLIDE · CARRIER" label is still for him to word.
- **Queued for the next render (Mark 2026-11-28; do not render until he says go):**
  - **S2 DMR muzzle highlight.** S2's camera ends on the muzzle device (`e2`, f360). Highlight the device as
    the camera arrives and add a "MUZZLE DEVICE" leader callout. The label is pattern-only and covers
    brake, flash hider or compensator.
    - **Why:** muzzle brakes, flash hiders and compensators were a big part of Mark's work.
    - **Parts:** `FUMA-K_barrel_FLASH_HIDER__Chanfrein13` + `FUMA-K_barrel_FLASH_HIDER_lock__Répétition
      circulaire1`. This is the same `MUZZLE` keyword set that the S2 camera target `mz` uses.
    - **Timing:** the handguard callout ends at s2+108 (f337), leaving only f339–358 (about 0.8 s). In a
      `--check` preview, find the frame where the device is fully in frame. Run `highlight(D_MUZ,
      <that frame>, e2-2, "S2_DMR", "MUZZLE DEVICE")`. If that's under about 1 s, either trim the
      handguard callout to end at s2+96 or add 12 frames to S2. Adding frames moves every later section,
      so it needs the timeline table and a full re-render.
    - **Cost:** S2 only (132 frames, local Eevee, $0) + re-run `project_callouts.py` on S2 + re-assemble.
  - **Possible extension, not yet asked:** a fourth "MUZZLE DEVICES" row in S4 Part Families. Each rifle has
    one: A `Flash hider`, C `Flash Hider A2-1`, D the two FUMA-K flash-hider parts.
- **End card copy (Mark 2026-11-28), in v5.1** (overlay only; `assemble_animatic.py`, no re-render):
  - `ARMAMENT`, with an orange rule under it
  - `MAJOR FIREARM COMPONENTS` (orange, letter-spaced)
  - `receivers · bolts · BCGs · handguards · muzzle devices`
  - `small arms kits · complete LMG package`

  Mark asked for "major firearm components … receivers, bolts, BCGs, handguards, etc." and "small arms kits, and
  complete LMG package". "muzzle devices" was added from his 2026-11-28 note; drop it if he prefers. No name or URL
  on the card (not asked). The section-table row 8 copy below is superseded.
- **C as built:**
  - In v2 there was no stock, so the rear ended just behind the grip. v3 fixes this (see above).
  - Materials come from an explicit table keyed to C's part numbers, seeded from its debug colours.
  - Barrel = `ACR-23-1`.
  - Mag drop = the two `Stanag 4179 Mag Box` parts.
  - Burn-in label: "MODULAR CARBINE (C)". No brand names.

## Decisions for Mark (these block the section list, not the plan)

1. **Ownership.** Which of A–E did you model? The feature names (French in B/D/E, German in
   A) suggest some are downloaded CAD. Options: (a) your models only; (b) third-party CAD is
   OK when shown as *rendering/animation craft* and labelled as representative models;
   (c) mixed, with a "representative model" tag.
2. **Model count.** 3–4 models before the M249 (recommended) or all 5.
3. **Length.** About 45 s (recommended; a dive-in clip, around 10 MB) or about 60 s.
4. **Frame rate.** Recommend a **24 fps master**. It matches the M249 frames, so the
   24→30 frame-repeat re-time goes away.
5. **AI near the guns.** Atmosphere and transitions only (recommended), or test one
   image-to-video move started from a render.
6. **Music.** The track you said you would bring. Until then, cut silent to a temp tempo
   (cuts on a 90 BPM grid so they re-snap to real music later).

## Proposed structure (about 45 s at 24 fps, A–E all included; trim per decision 2)

> **Superseded by animatic v2 (2026-11-26).** The section list is now: S0 cold open, S1 carbine (A),
> S2 DMR (D), S3 modular carbine (C, the ACR), S4 precision (B, still pending Mark), S5 line-up of
> B/C/D/A, S6 M249, S7 end card. E is out. Exact timings are in
> `.scratch/ch03-lineup/scripts/build_lineup.py`.

Motif: **the bore line.** Every model is framed with its bore axis on the same screen line, so
each cut is a match cut along "the line". This echoes the "The Line" showreel motif. Light
sweeps travel along that line and carry the transitions.

| # | Section | Time | Model | Camera move | Motion | In-transition | Higgsfield slot |
|---|---|---|---|---|---|---|---|
| 0 | Cold open | 0.0–3.0 s | none, then A's edge | locked-off, then a slow push | a light blade rakes along the bore line and finds a rail edge | from black | **H1** haze/dust plate behind |
| 1 | Carbine | 3.0–7.5 s | A | low 3/4 dolly, front to rear | the bolt carrier slides out the rear about 60 mm, then returns | match cut on the bore line | — |
| 2 | DMR | 7.5–11.5 s | D | macro track along the barrel to the muzzle device, rack focus | static model | light-sweep wipe | **H2** light-streak plate |
| 3 | ~~Bullpup~~ → Modular (ACR) | 11.5–15.5 s | ~~E~~ → C | top-down 90° orbit settling to a profile | the magazine drops out about 40 mm | match cut | — |
| 4 | Precision | 15.5–19.5 s | B | pure side profile, rim light only (a graphic silhouette) then the key light fades up | static | whip along the bore line | — |
| 5 | Modular | 19.5–23.5 s | C | 3/4 orbit 30° | the upper and lower split apart about 25 mm | match cut | — |
| 6 | Line-up | 23.5–27.0 s | A–E side by side on the floor | crane pull-back to a wide group shot | none; a light sweep runs across all of them | dip through the light | **H3** volumetric backdrop |
| 7 | M249 act | 27.0–43.0 s | F | reuse the `CAM_Anim_Review` shots, re-edited: hero → metrology macro → drawing crop `[REF ONLY]` → explode → receiver weldment | existing keys | match cut on the bore line into the M249 hero | — |
| 8 | End card | 43.0–45.0 s | — | locked-off | "Armament · reverse engineering · CAD · rendering" (pattern-only copy, Mark to word) | fade | — |

Section 7 re-uses the interim frames now. The re-shoot comes later, when Fig. 6 internals,
Fig. 1 hardware and Fig. 10 buttplate are modelled, by re-rendering only the changed shots.

## Phase B — Blender breakdown (what Mark reviews before any render; $0, local)

B0. **Line-up file.** Create a new `.scratch/ch03-lineup/lineup_breakdown.blend`. **Append**
(read-only) `COL_Studio_Set`, `COL_Lights` and the 8 `MAT_*` from the M249 studio file. Never
save into the M249 file.
B1. **Per-model prep:**
  - import each model into its own collection;
  - normalise the bore axis to +X at real scale;
  - map parts to `MAT_*` (part-name rules plus colour-hash buckets);
  - hide branded meshes;
  - add a viewport-only Decimate proxy on B/E;
  - check every surface for logos, with a printed list of mesh names per model.
B2. **Sections:** one camera per section, keyframed moves and partial-explode keys, and
**timeline markers bound to cameras**, so one timeline plays the whole film.
B3. **Deliverables to Mark:**
  - (a) **Animatic MP4.** An Eevee (or Workbench) playblast of the full timeline with the
    section number, name and timecode burned in. Higgsfield slots appear as grey labelled
    cards. The M249 act is spliced in from the existing frames.
  - (b) **A contact sheet per section** with start, mid and end frames.
  - (c) **One Cycles hero still per section** (local HIP, low samples) as a look check.
B4. **Dial-in loop.** Mark marks fixes per section, then re-playblast. Repeat until he
approves the animatic.

Done-when: Mark has the animatic MP4 and the sheets, and rules on each section.

## Phase C — Render (only after the animatic is approved; quote first)

- **Modal.** The last run cost $0.36 for 239 frames, about $0.0015 per frame on A10/A10G/L4.
  Sections 0–6 are about 650 new frames at 24 fps, roughly $1–2, plus headroom for the B/E
  triangle counts. Exact quote before launch. Use the same launcher pattern, which renders
  only missing frames.
- Higgsfield H1–H3: get an `/estimate` per clip first, then Mark's go. Generate 5–10 s plates
  and keep them in `.scratch` with sidecars. Astra rules on each plate.
- Assemble with an `assemble_reel.py` successor (24 fps, H.264 faststart, about 10 MB target,
  poster frame).
- Reviews: Astra on the full cut, then Mark. Swap `proto/merged/arm/drop-reel.mp4` and the
  caption only after acceptance. Deploy needs a separate go.

## Effort estimate

- Phase B, first animatic: about 150–250k tokens. Material mapping and per-model prep are most
  of it. Each dial-in round is about 20–50k.
- Phase C: render about $1–2 Modal, plus Higgsfield credits per estimate.
