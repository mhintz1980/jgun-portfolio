# Handoff: DMR 30 s animatic v2 (Mark's teardown revisions), 2026-12-07

**For:** the session that builds the DMR /armament/ animation (Blender 5.3).
**Read first:** this file, then `docs/HANDOFF-project1-dmr-30s-orchestration-2026-12-07.md` (rules and context), then `.scratch/dmr-30s-animatic/animatic.py` (current build), `post.py` (whips, flash, Laser Etch labels, encode) and `anchors.json` (label anchors).
**Current state:** `.scratch/dmr-30s-animatic/animatic-mix-v1.mp4`, 30 s / 720 f @ 24 fps, 960×540 EEVEE. Mark watched it, and these are his revisions. Contact sheet: `animatic-mix-v1-contact.png`.

## Mark's revisions (his words, 2026-12-07, restated as a list)
1. **Call out the removable top rail and the gas block** in the final render. (He said "removable Picatinny"; Picatinny is a rail standard, not a brand, so the label "PICATINNY RAIL" is allowed.)
2. **Explode the internals** of the upper and lower receiver assemblies. Show at least: **mag release, bolt catch, trigger, selector switch.**
3. **Show the pin that joins the upper and lower receivers.**
4. **Teardown sequence:** the takedown pin animates out → the upper receiver pivots open on the pivot pin → the internals slide out (the four parts in item 2, plus the **bolt carrier** and **charging handle**).
5. **Separate the bolt from the carrier** and call each out with its own label.
6. **A zoom shot on the bolt carrier and bolt** as they come apart.

## What the CAD already has (checked in `animatic.blend`, 2026-12-07)
| Mark's part | Object(s) in the scene | Notes |
|---|---|---|
| Top rail | `FUMA_GRAY_V2_top_rail` (Rig rail) | Already its own rig, so it can lift off on its own. |
| Gas block | `FUMA_barrel_GAZ_BLOCK`, `…_GAZ_BLOCK_regulator` (Rig barrel) | Still inside Rig barrel; give it its own empty if it moves on its own. |
| Bolt / carrier | `FUMA-K_bolt_BOLT_HEAD`, `…_EXTRACTOR`, `FUMA_bolt_BOLT_CAME_PIN`, `FUMA-K_bolt_BOLT_BODY`, `FUMA_bolt_GAZ_PISTON_*` (all in Rig bolt) | **Verify which mesh is the "carrier"** with a 2× still before splitting. This is a gas-piston design: the likely carrier is BOLT_BODY plus the piston group, and the bolt is BOLT_HEAD, EXTRACTOR and the cam pin. Split them into two rigs. |
| Charging handle | `FUMA_charging_handle_*` (Rig charging) | Already rigged. |
| Trigger | `FUMA_firing_group_TRIGGER` (+ HAMMER, DISCONNECTOR, pins) | Still parented to raw CAD occurrences, not rigged. |
| Selector | `FUMA_lower_SELECTOR_LEVER_Left/Right`, `FUMA_lower_SELECTOR_BARREL` | **Bug:** `SELECTOR_BARREL` sits in **Rig barrel**, probably because the rig grouping matched "barrel" in the name. Move it to the selector group, or it flies off with the barrel. |
| Mag release | `FUMA_lower_MAG_RELEASE`, `FUMA_lower_MAG_CATCH` | Not rigged. |
| Bolt catch | `FUMA_lower_BOLT_CATCH` | Not rigged. |
| Upper/lower pins | `FUMA_locking_pin_PIN` ×2, `FUMA_locking_pin_BLOCK` ×4, `FUMA_lower_LOWER_RECEIVER_PIN_LOCKER` ×2 | **Confirm the geometry first.** This design may not have an AR-style front pivot plus rear takedown pin. If the two pins sit front and rear, use the front one as the pivot and pull the rear one. If neither can act as a hinge, stop and show Mark a still; don't fake a hinge. |

## Suggested beat structure (the intent; adjust freely)
The current film: D1 hangar beauty orbit → detail macros → D2 turntable/exploded orbit with 4 labels (f572–649) → reassembly. The new teardown replaces the plain exploded drift in D2 with a mechanical sequence:
1. Rail lifts off and the gas block slides forward, each with a label (callout pair).
2. Takedown pin pushes out (close shot, pin label) → the upper pivots open on the pivot pin.
3. Charging handle and carrier group slide out of the upper → **zoom**: the bolt rotates and separates from the carrier (BOLT and BOLT CARRIER labelled separately).
4. Lower internals explode outward on short staggered moves: trigger group, selector, mag release, bolt catch, each labelled.
5. Hold on the full layout, then reassemble (or cut to the hero).

**Length is an open question for Mark.** All this won't fit in the current 30 s at Laser Etch timing (whole label ≤18 f, leader ~4 f overlapped; see the frame study). Expect 40–50 s, or a separate teardown segment. Bring him the animatic and let him judge the length by watching it.

## Rules (still in force)
- **Pattern-only labels:** no brands, logos, dimensions, GD&T or part numbers. "FUMA", "M-LOK" and object names never appear on screen. Labels are generic: TOP RAIL / PICATINNY RAIL, GAS BLOCK, TAKEDOWN PIN, PIVOT PIN, BOLT, BOLT CARRIER, CHARGING HANDLE, TRIGGER, SELECTOR, MAG RELEASE, BOLT CATCH.
- Laser Etch HUD style (direction A) for every callout, with anchors added to `anchors.json`.
- Mark must **see motion before approving**, so the next deliverable is **animatic v2 (EEVEE)**, not a final. No beauty frames, no Astra, no Cycles final until he says so.
- No `git add -A`, push or deploy; commit by pathspec only with Mark's go. Never kill processes.
- Don't touch: `.skills.json`, `docs/HANDOFF-worktree-consolidation-2026-12-01.md`, `proto/merged/*`, `.scratch/ch03-*`. Only the orchestrator writes `docs/ORCH-*` (F-023).
- Before building the teardown, do a marking audit (F-022): render the newly exposed faces at 2× (internals, inside the receivers) and cover any lettering.

## Render (proven 2026-12-07)
Use the skill `C:/Projects/skills-master/local/colab-blender-render/SKILL.md`. From PowerShell:
```powershell
wsl.exe -- bash /mnt/c/Projects/skills-master/local/colab-blender-render/scripts/render.sh `
  'C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/.scratch/dmr-30s-animatic/animatic.blend' '1..1080' `
  'C:/Users/Markimus/.buzz/REPOS/jgun-portfolio/.scratch/dmr-30s-animatic/colab_out_v2'
```
EEVEE runs about 0.25 s/frame on an L4, so 720 frames take about 3 min and about 0.2 compute units. Smoke 3–4 frames first. Then run `python -I post.py <frames> <post_dir> --encode`, with new label and timing data in `post.py`. Name the output `animatic-mix-v2.mp4` (`post.py` currently hard-codes `v1`). Send Mark the MP4 itself in at most 3 short lines, costs first.

## Done when
`animatic-mix-v2.mp4` plays the teardown with every listed part called out, the bolt/carrier zoom is in, no brand or marking is visible, and Mark has watched it.

---

### Paste prompt
```
Read docs/HANDOFF-dmr-30s-animatic-v2-2026-12-07.md first, then the files it lists. Build animatic v2 of the DMR film with Mark's teardown revisions: rail + gas block callouts; takedown pin out, upper pivots on the pivot pin; charging handle + bolt carrier slide out; bolt separates from carrier with a zoom and separate labels; lower internals (trigger, selector, mag release, bolt catch) exploded and labelled. First verify the carrier/bolt meshes and the pin geometry with 2× stills and fix the SELECTOR_BARREL-in-Rig-barrel bug. Pattern-only Laser Etch labels. Render on Colab with the colab-blender-render skill, encode animatic-mix-v2.mp4, send Mark the MP4 (≤3 short lines, costs first). No finals, beauty frames or Astra; commit by pathspec only with his go.
```
