# HANDOFF — DMR animatic v3: real releases, barrel teardown, simpler background (2026-12-07)

Builds on v2 (`docs/HANDOFF-dmr-30s-animatic-v2-2026-12-07.md`, `.scratch/dmr-30s-animatic/animatic_v2.py`, `post_v2.py`, `anchors_v2.json`). Mark says these are the **last changes before the final render**.

## Mark's rulings (2026-12-07)

1. **Two segments.** Segment 1 = the existing beauty/feature film. Segment 2 = the teardown. They are joined later with `ffmpeg -f concat -c copy`, so both must share resolution, fps, codec, pix_fmt and timebase. End segment 1 and start segment 2 on the same camera and frame (or a clean hold) so the join is invisible.
2. **No staged rear-pin pull.** Delete it. Show the real release instead: the upper's rear lets go of the lower's rear tower via the recoil-guide body (v2 finding: the rear locking pin only passes through the lower and back plate). Drop or rename the TAKEDOWN PIN label to match what actually releases. Use a generic name for the real mechanism.
3. **Barrel group teardown, in real order:**
   1. The barrel, muzzle device and gas block exit the upper as **one unit**. First check by geometry whether a barrel nut and the rail or handguard must come off first. Check for a barrel-nut mesh, then run a BVH or bbox overlap check along the slide path, including whether the gas block clears the handguard interior. Animate whatever comes first.
   2. The muzzle device comes off the barrel (unscrew motion) and gets a label.
   3. The gas block slides off the barrel's muzzle end and gets a label.
   - **COMPENSATOR or MUZZLE BRAKE:** decide from the mesh name and port geometry, not by guessing. Top-only ports mean a compensator; symmetric side ports mean a brake.
   - Rig the muzzle and gas block as children of the barrel rig. Use `make_rig(k, parent)`; a `muzzle` rig already exists. `classify()` sends everything in `barrel_assembly` to `barrel`, so the gas block (`FUMA_barrel_GAZ_BLOCK*`) needs its own branch, like the SELECTOR_BARREL fix.
4. **Background.** The visible upper horizontal and rear vertical light bars look like a sci-fi game. Keep the light they put out, but stop them showing in frame. Mark wants professional and high-end, with a simpler background or a blurred one. **Mark approves this himself from single stills** (not Astra).

## Phase A — deliver, then STOP at the gate

1. **Background stills, 3–4 options.**
   - First find out whether the bars are emissive meshes or fixtures in front of Area lights.
   - Hide them from the **camera ray only**. Keep the glossy and diffuse visibility on, or the metal loses its strip highlights.
   - Prove the light is kept: render the same frame with the bars visible and hidden, and report the mean luminance of the gun region for both.
   - Suggested options:
     - (a) the current set with the bars camera-hidden;
     - (b) a dark seamless sweep or cyclorama with a soft falloff;
     - (c) a near-black studio with a rim-light gradient;
     - (d) the current set with moderate DOF, focused on the active part. Shallow DOF blurs exploded parts that sit at other depths, so keep the f-stop moderate.
   - For each option, render **one hero frame and one teardown frame** at 1920×1080, in **EEVEE**, the planned final engine.
   - Run each still through the post pass **with labels**, so Mark judges the HUD contrast too.
   - Make one contact sheet of all the options.
2. **Animatic v3, segment 2 (teardown).**
   - Build the motion changes above.
   - Render a cheap EEVEE 960×540 preview on Colab with skill `colab-blender-render`.
   - Encode it to `animatic-v3-teardown.mp4` and make a contact sheet.
3. Report:
   - paths;
   - CU spent;
   - the comp/brake call with its evidence;
   - what really releases the upper;
   - whether a barrel nut or handguard removal was needed;
   - the estimated CU for the final 1080p EEVEE render of both segments (about 1–2 CU expected).

**Hard stop:** no final render, no 1080p sequence and no Cycles until Mark picks a background and approves the motion.

## Phase A result (2026-12-08)

Delivered:
- `bg-options-v3-contact.jpg` with the stills in `bg_v3/`.
- `animatic-v3-teardown.mp4`: 922 frames, f421–1342, 38.4 s.
- `animatic_v3.py` → `animatic_v3.blend`, plus `post_v3.py`, `stills_v3.py` and `anchors_v3.json`.

Findings:
- The real upper release is the recoil-guide latch pushed 16 mm forward.
- Barrel order: rail and screws, handguard cross-bolt, handguard, side keys, barrel unit, MUZZLE BRAKE (unscrews), GAS BLOCK.
- The flanks of the gas block are covered.
- Colab cost 0.15 CU.

## Phase B: Mark's picks (2026-12-08)

1. **Background C** (near-black studio with a rim-light gradient), in **both** segments.
2. **Rail timing.**
   - The rail now stays attached to the upper through the pivot. Seeing a detached rail swing with the upper looked awkward.
   - Once the upper is pivoted, the rail lifts straight off the upper and gets its PICATINNY RAIL label.
   - Mark's suggestion, used if it reads well (your judgment):
     - roll or orbit the camera so the angled receiver top reads flat and level in frame;
     - lift the rail straight up in that view;
     - move the camera back out to the original angle and continue.
   - The rail's screws leave with it, as in Phase A.
   - Re-check the downstream order. The handguard cross-bolt and the handguard come after the rail, so nothing that depends on the rail being gone may move before it.
3. **Orange tick ring on the floor.** Keep it, but recolor it a dark, subtle gray that barely registers. It should be visible only if you look for it, with no glow or bloom. Apply this in both segments.

Deliver:
- A 960×540 Colab preview of segment 2 with background C: `animatic-v3b-teardown.mp4` plus its contact sheet.
- One 1080p still each of the segment-1 hero frame and the rail-lift frame, both with background C.

Also report the length of segment 2 and the CU spent. Then **STOP**: the final 1080p render of both segments waits for Mark's go.

## Phase B result (2026-12-08)

- Delivered `animatic-v3b-teardown.mp4`: f421–1386, 966 frames, 40.25 s.
- Built by `animatic_v3b.py` (outputs `animatic_v3b.blend`, `anchors_v3b.json`), with `post_v3b.py` and `stills_v3b.py`.
- Colab cost 0.11 CU (it ran on a T4).

## Phase C: Mark's label fixes (2026-12-08)

Mark's annotated screenshots are in `.scratch/dmr-30s-animatic/mark_notes_v3c/`. The times are player times in the v3b MP4, which starts at f421. The orange box marks the label, and the orange arrow shows where he wants it to go.

1. **RECOIL GUIDE LATCH** (about 0:03): the text sits on the receiver's bright top edge and rail area. Move the text and leader down and right, onto the plain receiver flank.
2. **CHARGING HANDLE** (about 0:13): the text overlaps the carrier, op-rod and recoil-guide parts sliding out. Move it down and right, into the empty dark space.
3. **BARREL** (about 0:25): the text sits on the handguard. Move it up and left, into the empty space above the barrel.
4. **Rule for all labels:** no text and no leader segment may overlap a part at any frame the label is visible, moving parts included.
   - Check this with a per-frame occlusion test against the rendered object masks or projected bboxes, not by eye.
   - Run it on every label, not just these three, and fix any other overlaps you find.
5. **BOLT CARRIER and BOLT timing:**
   - The BOLT CARRIER callout must fully animate in (leader and text complete) **before** the bolt finishes leaving the carrier.
   - The BOLT callout starts only after that, so the two are visibly separate beats.
   - Lengthen the separation slightly if that is what it takes.

Deliver:
- `animatic-v3c-teardown.mp4` at 960×540 on Colab, with a contact sheet.
- Stills of the 3 fixed labels and the bolt/carrier beat, each at the same time as Mark's screenshot.
- The occlusion-check output.

Report the CU spent, then **STOP**. The final render waits for Mark's go.

## Phase C result (2026-12-08)

- `animatic-v3c-teardown.mp4` used the v3b frames and only re-ran the 2D post (0 CU).
- `post_v3c.py`, `anchors_v3c.json` and `masks_v3c.py` hold a per-frame occlusion check. All 15 labels show 0 overlap.
- Mark approved it.

## Phase D: final render, approved by Mark (2026-12-08)

1. **Render.**
   - Use `animatic_v3b.blend`, unchanged, in EEVEE at 1920×1080 and 64 samples, as smoke-tested: about 1.37 s per frame on an L4.
   - Render segment 1 (f1–420) and segment 2 (f421–1386) on Colab with `colab-blender-render`.
   - Keep the download small. 1386 PNGs at 1080p is several GB, so run the post and encode on the VM, or render high-quality JPEG or PNG in chunks. Measure before choosing.
2. **Post.**
   - Scale the v3c label pass to 1080p and re-run the occlusion check at 1080p. It must show 0 overlap again.
   - Segment 1 gets its labels from the build that last labelled it. Confirm it uses the same Laser Etch style.
3. **Marking audit (F-022).**
   - Sample frames at 1080p for any readable lettering or logos on the exposed parts and the far receiver side.
   - Cover what you find and re-render only the affected frames.
4. **Encode.**
   - Output `dmr-final-seg1.mp4` and `dmr-final-seg2.mp4` with identical H.264 settings: same fps (24), pix_fmt (choose `yuv420p` and use it for both), timebase and CRF (about 18).
   - Also join them with `ffmpeg -f concat -c copy` into `dmr-final-full.mp4`, which proves the join is seamless.
   - Make a contact sheet.
5. **Budget cap: 2 CU.** Stop and report if the projection exceeds it.

Report paths, durations, CU spent and audit findings, then stop. No commits, no Astra and no deploy.

## Phase D result (2026-12-08)

Outputs:
- `dmr-final-seg1.mp4`: 420 frames, 17.5 s.
- `dmr-final-seg2.mp4`: 966 frames, 40.25 s.
- `dmr-final-full.mp4`: 57.75 s.

These were built from `animatic_v3b_1080.blend` (via `mk1080_final.py`), `final_post.py` and `masks_1080.py`. Colab cost 1.11 CU.

## Phase E: Mark's review of the final (2026-12-08)

Mark's screenshots are in `.scratch/dmr-30s-animatic/mark_notes_final1/`. The times are positions in the full 57.75 s film, so segment 2 starts at 0:17.5.

1. **Carrier screws** (0:33, `1-…`): the two screws on top of the carrier must travel with the gas tube / op rod (piston) group, following his arrows to the piston head. At the moment they stay in the carrier. Reclassify them and re-check the bolt/carrier separation beat.
2. **MUZZLE BRAKE label jitter** (`2-…`): the anchor dot rides a point on the brake's surface, so it bobs while the brake unscrews. Anchor it to the brake's rotation axis (projected centre), or to the translation only, so the dot and leader stay steady through the unscrew.
3. **Fire control group / trigger assembly** (0:49, `3-…`): it passes through the walls of the upper and lower receivers. It must leave by a clear path. The realistic one is straight up out of the top of the lower, once the upper is out of the way.
4. **Other lower internals** (0:51, `4-…` shows his annotated parts) also pass through the walls:
   - **Selector:** the screw and end cap come out on the **camera side**, and the remaining selector body slides out the **far side**. Mark's annotation names the selector body, the selector cap and the selector screw. Keep the single SELECTOR label on the body unless separate labels place cleanly.
   - **Mag release:** same idea. The button and the body exit on opposite sides, each by its real path.
   - **Bolt catch** (lower priority): moves up toward the upper first to clear the lower, then out to either side.
   - **When:** all of this happens only once the upper has pivoted or moved clear, so the path is open. Re-time the beat if needed.
5. **Hard rule:**
   - **Collisions:** run a BVH intersection check over every frame of every moving lower-internal part, the FCG and the carrier screws against the receivers. The result must be 0 intersecting frames, beyond the starting contact before a part breaks free.
   - **Labels:** re-run the occlusion check (0 overlap).
   - **Markings:** re-run the F-022 audit on any newly exposed faces.

**Render.** Mark approved the final; these are corrections.
- Render 3–4 local EEVEE stills of the new lower-internals beat (0 CU) and check them yourself. There's no gate here.
- Then re-render **segment 2 only** at 1080p, with the same settings, on Colab. Segment 1 is unchanged.
- Re-encode `dmr-final-seg2.mp4`, then re-join `dmr-final-full.mp4` with concat `-c copy`.
- Keep the old outputs as `*-r1.mp4`.
- Budget cap 1.5 CU.

Report the paths, CU, the collision-check output and any length change, then stop. No commits.

## Phase E result (2026-12-08) — approved by Mark 2026-12-09

The film is finished. **Final: `.scratch/dmr-30s-animatic/dmr-final-full.mp4`**, 1451 frames, 60.46 s (seg1 420 f unchanged + seg2 1031 f).
- Colab L4 cost 1.23 CU, of which 0.23 was lost when an ssh poll returned 255 and `render.sh` aborted (F-033). It was re-rendered as 2 jobs of about 515 frames with `v3e/render_tolerant.sh`. The balance is 596.18.
- Collision check `v3e/collision_v3e_final.txt`: TOTAL 0 for the lower internals, FCG and carrier screws.
  - Known and unfixed: the upper touches the cam pin, charging handle and rail at f1395–1397. The reassembly plays the approved teardown in reverse, and those same contacts occur at f630–748 in that teardown.
- Occlusion check `occlusion_final_1080_e.txt`: 0. Labels that moved:
  - SELECTOR: (−200, 30), from f1248.
  - MAG RELEASE: (−50, 85).
  - BOLT CATCH: (−120, 0).
  - PIVOT PIN's allowed host set gains ppin/ppinc/ppinf.
- F-022 is clean.
- The previous outputs are kept as `dmr-final-seg2-r1.mp4` and `dmr-final-full-r1.mp4`.
- Build chain: `v3e/mk_v3e.py` → `animatic_v3e.blend` → `mk1080_v3e.py`, then `final_post_e.py` and `masks_1080.py` (its output path is relative, F-034).

**Next for this film:** nothing is required. Optional follow-ups:
- Fix the upper contact in the teardown and the reassembly.
- Fix the relative output path in `masks_1080.py`.
- Place the film on the armament page (no ticket yet).
- Astra review if Mark wants it.

The workflow and skill extraction from this run has its own handoff: `docs/HANDOFF-video-workflow-design-2026-12-09.md`.

## Fused parts

If a part needed for a motion is fused into another mesh, stop and report it. Mark says there's a repo for splitting stuck models; its name was never confirmed. No part was fused in v3–v3e.

## Rules (unchanged)

- Pattern-only Laser Etch labels: no brands, logos, dimensions or part numbers. Never put "FUMA" or object names on screen.
- Work only in `.scratch/dmr-30s-animatic/`, plus appending dated lessons to `C:/Projects/skills-master/local/colab-blender-render/SKILL.md`.
- Don't edit `docs/ORCH-*`, `TODO.md`, `.skills.json`, `proto/merged/*` or `.scratch/ch03-*`.
- Never kill processes. No commits, pushes or deploys.
- Delete nothing from v1 or v2.

## Paste prompt

The film is done (Phase E result). Use this prompt only for an optional follow-up:

```
Read docs/HANDOFF-dmr-30s-animatic-v3-2026-12-07.md, section "Phase E result". The DMR film is final and approved. Optional follow-up only: fix the upper vs cam pin / charging handle / rail contact (teardown f630–748, reassembly f1395–1397) and make masks_1080.py write to an absolute .scratch path. Prove with the BVH collision check (TOTAL 0 including upper) and occlusion 0, local stills only, then STOP before any Colab spend.
```

Historical Phase A prompt (done):

```
Read docs/HANDOFF-dmr-30s-animatic-v3-2026-12-07.md first, then the v2 files it lists. Phase A only: (1) 3–4 background-option stills (light bars hidden from the camera only, light kept and proven by luminance), each a hero frame plus a teardown frame at 1080p EEVEE with labels, plus one contact sheet; (2) animatic v3 teardown segment with the real upper release (no staged rear pin) and the barrel unit out → muzzle device off → gas block off, each labelled, previewed at 960×540 on Colab via colab-blender-render. Report paths, CU, the comp/brake evidence and the final-render CU estimate, then STOP. No finals, no commits.
```
