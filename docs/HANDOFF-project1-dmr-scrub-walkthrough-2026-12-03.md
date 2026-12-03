# Handoff: Project 1 — 7.62 DMR Scrubbable Walkthrough (Agentic Video Team End-to-End, 2026-12-03)

- **Primary workspace:** `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` (junction `C:\Projects\jgun-portfolio`, branch `main`).
  - **Build gotcha:** Always run `npx vite build` from the real path `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` (Vite's relative rollup entry resolution fails when invoked through the `C:\Projects\jgun-portfolio` NTFS junction; `npm run check` works from either).
- **Companion toolkit workspace:** `C:\Projects\skills-master` (`main`, local commit `9ecfdd3` + `local/README.md` doc update).
- **Repo & live state:**
  - `origin/main` = `cce56b21`. Local `main` carries `9cf1256d` (worktree consolidation log), `64a55640` (Phase 3 scrubbable video + 2D HUD bridge + `R1`/`R2` bundle gates), and this handoff/docs commit — **all unpushed** (`push-on-request` ruling).
  - Live `studiomark.dev` = Cloudflare Pages `d1a8edae`, **untouched**.
- **Master plan & research records (Vault):**
  - `C:\vaults\markimus-SecondBrain\04-Projects\Portfolio-Site\2026-12-02-blender-53-armament-scrub-plan.md`
  - `C:\vaults\markimus-SecondBrain\06-AI-Agents\2026-12-02-agentic-blender-addons-research.md`
  - `C:\vaults\markimus-SecondBrain\09-Decisions\decision-log.md` (`2026-12-03` entry)

---

## Done (Phases 1–3 Built, Smoke-Tested & Committed Locally)

1. **Phase 1 — Dual-MCP & Blender 5.3.0 Extension Stack (System-wide):**
   - Pinned `C:\Users\Markimus\.local\bin\blender.cmd` → `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe` (`Blender 5.3.0`, Python `3.13.13`, `0` stderr lines).
   - Dual-MCP (`R8`) active in `C:\Users\Markimus\.mcporter\mcporter.json`:
     - `blender-community` (`mcp-for-blender` **v2.4.1** at `C:\Users\Markimus\.local\bin\mcp-for-blender.exe`, `localhost:9876`, `DISABLE_TELEMETRY=true`, 12 tools: world-AABB scene state, viewport screenshots, raycast picking, Poly Haven studio HDRIs).
     - `blender` (`blmcp` **v1.0.0** / add-on **v1.0.3**, `localhost:9877`, 26 tools: official Blender 5.3 `.rst` manual/API search, `.blend` forensics, `jump_to_view3d_object_by_name`).
   - Installed, enabled in `userpref.blend`, and `-b` verified **23 free/GPL extensions** (`29` add-ons + `5` asset shelves), including `sldprt_import` (0.1.9), `step_importer` (1.2.1), `cad_helper` (0.8.0), `ucupaint` (3.0.2), `pbr_lookdev`/LookDeck (5.0.0), `BAM_Decalit` (1.1.3), `mat_baker` (1.2.0), `dynamic_parent` (2.1.0), `easy_collection_visibility_keyframes` (1.0.1), `auto_explode` (0.1.0), `camera_shakify` (0.5.1), `add_camera_rigs` (1.9.2), `per_camera_resolution` (2.3.2), `render_commander` (1.4.0), `siemen_lens_blender_autoaov` (3.0.2), `cryptoray` (0.6.1), `power_sequencer` (2.0.4), `loom` (0.9.5), and 5.3 asset shelves (`poly_haven`, `ambientCG`, `charge`, `blur_hdri`, `bradley_nodes_presets`).

2. **Phase 2 — Blender 5.3 Python Toolkit, Modal GPU Worker, Skills & Specialist Seats (`C:\Projects\skills-master` @ `9ecfdd3`):**
   - `local/armament-video-director/scripts/bx_armament_materials.py` (648L): physical $(n,k)$ `Metallic BSDF` + Thin Film nm (`parkerized_steel`, `anodized_hardcoat_type3` + `ShaderNodeBevel` rail wear, `cerakote_polymer`, `heat_blued_or_nitride_steel`, `cartridge_brass_and_copper`, `apply_carbon_fouling_overlay`, `optic_glass_dispersive` with 5.3 `Dispersion`).
   - `local/armament-video-director/scripts/bx_cutaway_and_springs.py` (677L): `build_animated_section_cutaway` (Cycles `SECTION_PLANE` ray-clip + signed-volume XOR `Backfacing` machined caps), `setup_cutaway_interior_lighting` (Cycles `light_linking` interior fill), frame-independent GN `build_helical_recoil_spring` & `build_articulated_belt_feed` (`R4`), and `setup_studio_compositor_stack` (5.3 `scene.compositor_effects`).
   - `local/armament-video-director/scripts/export_scrub_manifest.py` (435L): `export_walkthrough_manifest` (`world_to_camera_view` + `scene.ray_cast` occlusion on real 3D surface `ANCHOR_*` Empties, treating clipped `__SECTION` housings as transparent once cut open → `walkthrough-manifest.json`, `R5`).
   - `local/armament-video-director/scripts/modal_blender53_worker.py` (575L): `Blender 5.3.0` Linux x64 (`SHA256: dacb8264197a3f7fda6001285a5a506fc97ee943881261c2c3bd63c882f22e05`), `debian_slim` + `libvulkan1`, `L4`/`L40S` `.map()` GPU fan-out, `loom`-compatible subframe rendering, SHA-256 upload/download verification (`R9`).
   - **Master-shelf skills:** `local/armament-video-director/SKILL.md` (`v2.0.0`, + `templates/shot_sheet.yaml`) and `local/blender-scrub-walkthrough/SKILL.md` (`v1.0.0`).
   - **3 Lean Specialist Subagent Seats** (in `armament-video-director/agents/` AND installed in `C:\Users\Markimus\.claude\agents\`):
     1. `blender-rig-builder.md` — Deterministic `bpy` scene, shader, kinematics, cutaway, `ANCHOR_*`, and `"BLENDER_EEVEE"` playblast builder.
     2. `blender-shot-critic.md` — Fresh-context read-only cinematography, IP/brand-redaction, and HUD-manifest (`leaderCrossings == 0`) critic.
     3. `modal-scrub-packager.md` — `R3` farm baker + Modal `5.3.0` (`L4`/`L40S`) dispatcher + `R6` chunk encoder + `R1`/`R2` bundle verifier.

3. **Phase 3 — Three.js-Simulating Scrubbable Video & HUD Bridge (`C:\Projects\jgun-portfolio` @ `64a55640`):**
   - `src/scene/scrub-walkthrough/scrubWalkthroughTypes.ts`, `ScrubHudBridge.ts`, and `chunkVideoScrubber.ts` (multi-chunk Blob `<video>` + `requestVideoFrameCallback` + coarse WebP instant first-paint + `object-fit: cover/contain` viewport coordinate projection into `StationFrame` / `TorqueOverlaySample` with `layoutTorqueCallouts` `leaderCrossings == 0`).
   - `scripts/encode-armament-scrub.mjs`: FFmpeg `-bf 0 -g 4 -keyint_min 4 -sc_threshold 0 -tune fastdecode -crf 21 -preset slow -movflags +faststart -an` (`R6`) + `-vf scale=trunc(iw/2)*2:trunc(ih/2)*2` + hero poster + coarse WebP strip.
   - `scripts/verify-launch-dist.mjs`: Enforces `R1` (zero `.glb`/`.gltf`/`.obj`/`.fbx`/`.step`/`.stp`/`.sldprt`/`.sldasm`/`.blend` under `dist/armament/`) and `R2` (`<= 24 MiB` per file across `dist/`).
   - `tests/scrubHudBridge.test.ts` (`npm run check` green: Biome 0 errors, `tsc` 0 errors, `1,575/1,575` Vitest tests, `check:station2` pass, live `verify-launch-dist.mjs` pass on `156` files).

---

## Project 1 Target Asset & Carried Owner Rulings (7.62 DMR Assembly)

1. **Primary DMR CAD Candidates on Disk (Confirm with Mark in Stage 1 before rigging):**
   - **Candidate 1 (Recommended — Owner-Approved `JG-044` Model D 7.62 DMR):**
     - GLB (`47.70 MB`, `189` meshes, `1.1 M` tris): `C:\Projects\CAD\PI-ARMS\FUMA-K V3-GRAY dmr.glb`
     - Higher-density local GLB export (`114.69 MB`): `C:\Users\Markimus\Downloads\CAD\Armament\armament\FUMA\FUMA-K V3-GRAY dmr.glb`
     - Raw B-rep STEP (`50.78 MB`, if `step_importer` re-tessellation is ever needed): `C:\Users\Markimus\Downloads\CAD\Armament\Gun Manuals-20260410T015940Z-3-001\Gun Manuals\Weapons Assemblies\Pi-Arms\pi-arms-fuma-7-62x39mm\FUMA-K V3-GRAY dmr.STEP`
   - **Other `.308` / AR-10 Reference Files on Disk (Only if Mark specifies a different DMR):**
     - `C:\Users\Markimus\Downloads\CAD\Armament\Gun Manuals-20260410T015940Z-3-001\Gun Manuals\Weapons Assemblies\AR10_308_DPMS\AR-10.SLDASM` (`6.30 MB`) + `DPMS 308 BOLT CARRIER.STEP` (`1.21 MB` / `.glb` `8.19 MB`). *(Note: the `.308` bullpup `Assembled Precision.glb` was explicitly dropped by Mark on 2026-11-27 — do not use it.)*

2. **Pre-Verified Mesh-Family Selectors on `FUMA-K V3-GRAY dmr.glb` (from `.scratch/ch03-lineup/scripts/build_lineup.py`):**
   - **Receivers (`D_RECV`):** mesh names containing `("upper_receiver_v3", "lower_receiver_gray")`
   - **Handguard & Top Rail (`D_HG`):** mesh names starting with `("fuma_hg_", "fuma_gray_v2_top_rail", "m-lok_rail")`
   - **Bolt Carrier Group (`D_BCG`):** mesh names starting with `("fuma-k_bolt_", "fuma_bolt_bolt_came")`
   - **Muzzle Device (`D_MUZ`):** `FUMA-K_barrel_FLASH_HIDER__Chanfrein13` + `FUMA-K_barrel_FLASH_HIDER_lock__Répétition circulaire1`
   - *(All 189 meshes currently carry SolidWorks colour-hash placeholder materials and French SolidWorks feature suffixes — replace every visible material with `bx_armament_materials.py` shaders!)*

3. **Carried Labeling, IP & Export Rulings (`R1`–`R9` + `2026-11-24/28` Owner Rulings):**
   - **Modal / Off-Laptop Rendering:** **100% ALLOWED** (`L4` / `L40S` Cycles OptiX via `modal_blender53_worker.py`). Always compute and show Mark the estimated Modal GPU spend (`~$0.15–$0.80`) before launching a paid cloud beauty pass unless he says go immediately.
   - **Pattern-Only On-Screen Labels:** Use pattern/component names ONLY (`"7.62 DMR"`, `"UPPER + LOWER RECEIVER"`, `"BOLT CARRIER GROUP"`, `"HANDGUARD · TOP RAIL"`, `"MUZZLE DEVICE"`, `"GAS BLOCK · BARREL"`, `"RECOIL BUFFER SYSTEM"`). **Never show `"PI-Arms"`, `"FUMA-K"`, third-party brand names/logos, dimensions, GD&T tolerances, or part numbers on screen.**
   - **Zero Public 3D Armament Files (`R1`):** Work inside gitignored `.scratch/project1-dmr-scrub/` (or `C:\Projects\CAD\project1-dmr-scrub\`). Output ONLY encoded MP4 chunks, WebP posters/frames, and `walkthrough-manifest.json` into `public/video/armament/dmr/`.

---

## Exact Next Action: Run the Agentic Video Team End-to-End on Project 1 (Stages 1–5)

1. **Stage 1 — Shot-Sheet Lock with Mark (Orchestrator, ~2 min):**
   - Read `C:\Projects\skills-master\local\armament-video-director\SKILL.md` and `C:\Projects\skills-master\local\blender-scrub-walkthrough\SKILL.md`.
   - Confirm with Mark:
     1. Confirm `C:\Projects\CAD\PI-ARMS\FUMA-K V3-GRAY dmr.glb` is the exact DMR assembly for Project 1.
     2. Confirm the 4 scroll-scrub chapters & mechanical actions (proposed default: `360` frames @ `30 fps` / `1920x1080`: **CH.01 Full Profile & Muzzle Device Orbit** [`0–90`] → **CH.02 Free-Float Handguard, Top Rail & Gas Block** [`90–180`] → **CH.03 Animated Upper Receiver Cutaway + BCG Cycling + GN Recoil Spring** [`180–280`] → **CH.04 Reassembly & Full-Rifle Settle** [`280–360`]).
     3. Confirm mounting target: `/armament/` (`src/home/ArmamentPage.tsx`, replacing the text-only placeholder with the full-viewport scroll-scrubbable walkthrough + tracked 2D HUD callouts + discreet WIP badge per evolving-portfolio policy).
   - Write `.scratch/project1-dmr-scrub/shot_sheet.yaml` from `C:\Projects\skills-master\local\armament-video-director\templates\shot_sheet.yaml`.

2. **Stage 2 — Rig, Shaders, Cutaway, GN Spring, `ANCHOR_*` & EEVEE Playblast (Spawn `blender-rig-builder`):**
   - Dispatch `blender-rig-builder` (`C:\Users\Markimus\.claude\agents\blender-rig-builder.md` or `invoke_subagent` with its prompt) to:
     - Import the DMR assembly into `.scratch/project1-dmr-scrub/dmr_scrub_v1.blend`, normalize part origins (`cad_helper`), and inspect meshes to confirm zero engraved brand text is visible.
     - Assign `bx_armament_materials.py` finishes (Type III hardcoat anodized receivers/handguard with subtle `ShaderNodeBevel` rail-edge wear, manganese parkerized barrel/muzzle brake/gas block, nitride/DLC bolt carrier group, Cerakote furniture/magazine, dispersive optic glass if optics are added).
     - Rig deterministic BCG travel + `bx_cutaway_and_springs.py` animated `SECTION_PLANE` receiver cutaway (with signed-volume XOR `Backfacing` machined caps + Cycles `light_linking` interior fill) + frame-independent Geometry Nodes recoil spring (`R4`).
     - Attach real 3D surface Empties (`ANCHOR_RECEIVER`, `ANCHOR_HANDGUARD`, `ANCHOR_BCG`, `ANCHOR_MUZZLE`, etc., `R5`) and export `.scratch/project1-dmr-scrub/walkthrough-manifest.json` via `export_scrub_manifest.py`.
     - Render fast local `"BLENDER_EEVEE"` playblast (`1280x720` or `1920x1080`, `$0`) + keyframe contact sheet (`R7`).
     - *(Optional interactive co-working (`R8`): launch `blender.cmd .scratch/project1-dmr-scrub/dmr_scrub_v1.blend --online-mode --python-expr "import bpy; bpy.ops.blendermcp.start_server()"` to tweak framing live with Mark over `:9876` + `:9877`.)*

3. **Stage 3 — Fresh-Context Critique & Owner Playblast Gate (`blender-shot-critic` + Mark `R7`):**
   - Dispatch `blender-shot-critic` (`C:\Users\Markimus\.claude\agents\blender-shot-critic.md`) on the contact sheet + `walkthrough-manifest.json` + a dry-run `ScrubHudBridge` evaluation (`leaderCrossings == 0` across all frames, no occluded/off-screen anchors inside active windows, cutaway interior lit, zero brand/dimension violations).
   - Fix any critic P0/P1 findings in `blender-rig-builder`, then present the playblast MP4 + contact sheet + Modal `L4`/`L40S` Cycles cost quote to Mark for go/no-go.

4. **Stage 4 — Modal `5.3.0` Cycles Beauty Render, `R6` Scrub Packaging & `/armament/` Integration (`modal-scrub-packager` + Web Wiring):**
   - On Mark's go, dispatch `modal-scrub-packager` (`C:\Users\Markimus\.claude\agents\modal-scrub-packager.md`) to:
     - Bake any add-on tracks and pack textures into `dmr_scrub_v1-farm.blend` (`R3`).
     - Render `1920x1080` Cycles OptiX beauty frames via `modal_blender53_worker.py` (`--gpu L4` or `--gpu L40S`).
     - Encode `-bf 0 -g 4` short-GOP MP4 chunks (`<= 15 MiB`/chunk), `poster.webp`, and 12 coarse WebPs into `public/video/armament/dmr/` via `node scripts/encode-armament-scrub.mjs`, and copy `walkthrough-manifest.json` alongside them.
   - Wire `/armament/` (`src/home/ArmamentPage.tsx` + `src/home/armament.css`) to `createChunkVideoScrubber` (`src/scene/scrub-walkthrough/chunkVideoScrubber.ts`) and `ScrubHudBridge` (`src/scene/scrub-walkthrough/ScrubHudBridge.ts`) with Lenis/scroll progress, chapter rail seek, 45° HUD callout leaders, and `prefers-reduced-motion` poster fallback.
   - Verify:
     - `npm run check` (`Biome` + `tsc --noEmit` + `vitest` + `check:station2`)
     - `npx vite build` (from `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio`!) + `node scripts/verify-launch-dist.mjs` (`R1` zero 3D files in `dist/armament/`, `R2` `<= 24 MiB`/file)
     - Real-GPU browser verification (`channel: 'msedge'`, desktop `1920x1080` + mobile `390x844`): smooth forward/reverse scroll scrubbing, `0` console errors, `0` leader crossings.

5. **Stage 5 — Mandatory Post-Project Skill & Subagent Evolution:**
   - Capture every new DMR/Blender 5.3/Modal/`ScrubHudBridge` lesson learned during Project 1 and update `armament-video-director/SKILL.md`, `blender-scrub-walkthrough/SKILL.md`, and `~/.claude/agents/{blender-rig-builder,blender-shot-critic,modal-scrub-packager}.md` before closing out.

---

## Uncommitted Foreign Files & Hard Safety Boundaries (DO NOT TOUCH)

- **`C:\Projects\jgun-portfolio` (`main`):**
  - Leave untouched: `M proto/merged/index.html`, `M proto/merged/main.js`, `?? .skills.json`, `?? docs/HANDOFF-worktree-consolidation-2026-12-01.md`.
  - Leave untouched: `.scratch/ch03-lineup/` (JG-044 animatic v5.1 source) and `.claude/worktrees/homepage-scrubbing-videos-ffaf5d/.scratch/ch03-m249-video/` (M249 studio blend). Read `.scratch/ch03-lineup/scripts/build_lineup.py` **read-only** if referencing DMR mesh selectors; never overwrite it.
- **`C:\Projects\skills-master` (`main`):**
  - Leave untouched: `M _skills-index/overrides.yaml`, `M vendor/README.md`, `M skills-index.yaml` (belong to prior `juliobsz-skills`/`video-shotcraft` intake).
- **Git & Deploy Rules:**
  - Stage explicit file paths only — **never** `git add -A`, `git add .`, or `git add -u`.
  - **Do NOT `git push`** or run `scripts/deploy-studiomark.ps1` without Mark's explicit go.
  - All `.ts`/`.tsx`/`.mjs`/`.json`/`.css` files in `jgun-portfolio` must use **LF (`\n`)** line endings for Biome.

---

## Tooling Manifest

| Phase | Tools & Exact Versions | Purpose | Owner Staging / Notes |
|---|---|---|---|
| Stage 1–2 (Blender Rig, Shaders & Playblast) | `Blender 5.3.0` (`blender.cmd`, Python `3.13.13`), `mcp-for-blender 2.4.1` (`:9876`), `blender-mcp 1.0.0` (`:9877`), 23 installed extensions, `bx_armament_materials.py`, `bx_cutaway_and_springs.py`, `export_scrub_manifest.py` | CAD prep, physical weapon shaders, Cycles section cutaway + `light_linking`, GN recoil spring (`R4`), ray-cast `ANCHOR_*` manifest (`R5`), local `"BLENDER_EEVEE"` playblast (`R7`) | `$0` local. Dual-MCP (`:9876` + `:9877`) ready via `mcporter`. Generative 3D mesh tools (Rodin/Meshy/Tripo) **not used**. |
| Stage 3 (Critique & Playblast Gate) | `blender-shot-critic` seat, `ScrubHudBridge.ts`, `ffmpeg` | Contact-sheet visual/IP critique + dry-run `leaderCrossings == 0` HUD layout check before beauty spend | Quote Modal `L4`/`L40S` GPU cost to Mark before Stage 4 unless he overrides `R7`. |
| Stage 4 (Modal Beauty & Web Scrub Packaging) | `modal` CLI + `modal_blender53_worker.py` (`Blender 5.3.0` Linux `SHA256: dacb8264…`, `L4`/`L40S`), `scripts/encode-armament-scrub.mjs` (`libx264 -bf 0 -g 4`), `ScrubHudBridge.ts`, `chunkVideoScrubber.ts` | Off-laptop Cycles OptiX beauty render (`R3`/`R9`), short-GOP scrub chunk encoding (`R6`), `/armament/` interactive walkthrough | Modal GPU rendering **100% allowed** per owner ruling. Higgsfield **not used** (subscription cancelled / `$0` balance; never generates guns). |
| Verification & Bundle Gate | Node `26.x`, Biome `2.6.6`, TypeScript `5.9.3`, Vitest `4.1.11`, Playwright (`channel: 'msedge'`), `scripts/verify-launch-dist.mjs` | Static gate (`npm run check`), `R1` (zero 3D files in `dist/armament/`), `R2` (`<= 24 MiB`/file), Edge H.264 scrub telemetry | Build Vite from `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio` (not the `C:\Projects\jgun-portfolio` junction). Wrangler deploy **not run** without owner go. |

---

## Suggested Skills for Receiving Session

1. `C:\Projects\skills-master\local\armament-video-director\SKILL.md` (`v2.0.0` — read first)
2. `C:\Projects\skills-master\local\blender-scrub-walkthrough\SKILL.md` (`v1.0.0` — read first)
3. `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.agents\skills\r3f-cad-cinematography\SKILL.md` (HUD framing & motion law)
4. `C:\Users\Markimus\.agents\skills\scroll-scrubbed-visual-sequence\SKILL.md` (reversible scroll-scrubbed UX)
5. `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.agents\skills\blender-mechanical-toolkit\SKILL.md` (CAD protection contracts)

---

## Ready-to-Paste Next-Session Prompt

```text
Workspace: C:\Users\Markimus\.buzz\REPOS\jgun-portfolio (branch main; build Vite from this real path, not the C:\Projects\jgun-portfolio junction).

Read first:
1. C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\AGENTS.md
2. C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\docs\HANDOFF-project1-dmr-scrub-walkthrough-2026-12-03.md
3. C:\Projects\skills-master\local\armament-video-director\SKILL.md
4. C:\Projects\skills-master\local\blender-scrub-walkthrough\SKILL.md

Goal & Exact Next Action:
Run the new Blender 5.3.0 Agentic Video Team (blender-rig-builder -> blender-shot-critic -> modal-scrub-packager) end-to-end on Project 1: creating a Three.js-simulating scroll-scrubbable walkthrough with live 45-degree tracked 2D HUD callouts on /armament/ (src/home/ArmamentPage.tsx) for the 7.62 DMR assembly (C:\Projects\CAD\PI-ARMS\FUMA-K V3-GRAY dmr.glb).

Start with Stage 1: confirm the DMR source file and the 4 proposed scroll-scrub chapters/cutaway beats with Mark, lock .scratch/project1-dmr-scrub/shot_sheet.yaml, then dispatch blender-rig-builder for Stage 2 (bx_armament_materials + bx_cutaway_and_springs animated receiver cutaway & GN recoil spring + real 3D surface ANCHOR_* Empties + walkthrough-manifest.json + local $0 BLENDER_EEVEE playblast & contact sheet) and blender-shot-critic for Stage 3 before quoting Modal L4/L40S Cycles beauty frames for Mark's R7 sign-off. After Stage 4 (/armament/ ScrubHudBridge + chunkVideoScrubber integration + npm run check + verify-launch-dist.mjs + MS Edge scrub verification), complete Stage 5 by updating the video-team skills/agents with any real-world lessons learned.

Approval State & Hard Boundaries:
- Rules R1-R9 are owner-approved: off-laptop rendering on Modal (L4/L40S) is 100% allowed, but quote estimated Modal cost before launching paid beauty frames unless Mark says skip R7.
- Pattern-only labels on screen ("7.62 DMR", "UPPER + LOWER RECEIVER", "BOLT CARRIER GROUP", "HANDGUARD · TOP RAIL", "MUZZLE DEVICE") — zero brand names ("PI-Arms", "FUMA-K"), logos, dimensions, GD&T tolerances, or part numbers.
- R1/R2: zero 3D model files (.glb, .step, .sldprt, .blend, etc.) in public/ or dist/armament/, and every file in dist/ <= 24 MiB.
- Preserve foreign uncommitted files untouched (proto/merged/index.html, proto/merged/main.js, .skills.json, docs/HANDOFF-worktree-consolidation-2026-12-01.md, and all existing .scratch/ch03-* directories). Never run git add -A/. or git push or deploy-studiomark.ps1 without Mark's explicit go.
```
