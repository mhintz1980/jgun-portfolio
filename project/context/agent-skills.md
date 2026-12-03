# Cross-Agent Skill Map — JGUN Portfolio

This document is the durable lookup map for agents working in `jgun-portfolio`. Read the applicable `SKILL.md` **before** changing the relevant code. The project operating rules in [`AGENTS.md`](../../AGENTS.md) remain authoritative.

> **Canonical rule:** Prefer the harness-local copy for the agent that is currently running. If a harness-local copy is absent, read the shared copy at `C:\Users\Markimus\.agents\skills\<skill>\SKILL.md` directly. Do not substitute a generic web-development workflow for one of these project-specific skills.

**Repository-local exception (2026-10-27):** All harnesses must read
[`r3f-cad-cinematography`](../../.agents/skills/r3f-cad-cinematography/SKILL.md)
from this checkout for camera paths, bullet-time clocks, HUD framing, or scroll pacing.
Do not substitute an older harness-local copy. Section 3 and
[`bulletTime.ts`](../../src/scene/torque-wrench/bulletTime.ts) are the canonical
contract; the HUD solver is bundled under that skill's `scripts/` directory.

> 2026-08-29 (orchestrated-work policy): for **multi-session, parallel, or long agent tasks**, run with skills/plugins **deactivated** in the harness and read each `SKILL.md` from this map's paths **at the moment it is needed** (briefs carry exact path + read-timing — never load up front what is needed only at the end; invoked/menu-registered skills cost context in every session, subagent, and cron fire). Keep only the task's MCPs enabled (probes → chrome-devtools; it has no file fallback). Deactivate — do NOT uninstall — plugin caches must remain readable for single-skill direct reads (e.g. Superpowers `verification-before-completion`). Full procedure + cost model: vault `C:\vaults\markimus-SecondBrain\Skills\deactivate-skills-for-orchestration.md`.

> 2026-10-31 (Scenario Blender adoption): `blender-mechanical-toolkit` is a repo-local **on-demand
router** into the pinned Scenario Blender packages in `C:\Projects\skills-master\vendor\scenario-labs-skills`
(MIT, pin `7f4b801c`; 14 curated, `scenario-blender-blockout` excluded — Scenario-plugin workflow out
of scope). It carries the CAD-protection contracts (derived fixtures only, no `ground()`/rescale on
registered parts, `bx_audit.deliverable()` gap classification, M249/MSP export protections, no new
publication gates) and resolves missing siblings locally — never Scenario MCP `skill_get`.
`blender-agent-core` still governs Blender workflow discipline. Library provenance:
`C:\Projects\skills-master\docs\scenario-blender-adoption.md`. Runtime verification status of the
helpers: `project/work/evidence/scenario-blender-skills-adoption-2026-10-31/`.

| Work type | Required skill | ZCode path | Claude Code path | Codex path | Shared fallback path |
|---|---|---|---|---|---|
| Camera paths, bullet-time clocks, HUD framing, scroll pacing | `r3f-cad-cinematography` | `.agents/skills/r3f-cad-cinematography/SKILL.md` (repo-local) | Same repo-local path | Same repo-local path | Use the current checkout; no external fallback |
| CAD scene roles, D1-AP identity, rigid groups, explosion ladder | `cad-scene-graph-rigging` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\cad-scene-graph-rigging\SKILL.md` | `C:\Users\Markimus\.codex\skills\cad-scene-graph-rigging\SKILL.md` | `C:\Users\Markimus\.agents\skills\cad-scene-graph-rigging\SKILL.md` |
| Blender/bpy authoring, diagnostics, export QA via the pinned Scenario toolkit (hard-surface, lighting/render, texturing, UV/bake, export round-trip, geometry nodes) | `blender-mechanical-toolkit` | `.agents/skills/blender-mechanical-toolkit/SKILL.md` (repo-local) | Same repo-local path | Same repo-local path | Use the current checkout; no external fallback |
| Blender 5.3.0 armament/CAD video production, `bx_*` shaders/cutaways/GN springs, Dual-MCP (`:9876`/`:9877`), Modal `5.3.0` `L4`/`L40S` GPU render | `armament-video-director` | Master shelf (see fallback) | Master shelf + `~/.claude/agents/{blender-rig-builder,blender-shot-critic,modal-scrub-packager}.md` | Master shelf (see fallback) | `C:\Projects\skills-master\local\armament-video-director\SKILL.md` |
| Scroll-scrubbable video walkthrough + 2D HUD anchor manifest (`walkthrough-manifest.json` → `ScrubHudBridge.ts`, `encode-armament-scrub.mjs`, `R1`–`R9`) | `blender-scrub-walkthrough` | Master shelf (see fallback) | Master shelf (see fallback) | Master shelf (see fallback) | `C:\Projects\skills-master\local\blender-scrub-walkthrough\SKILL.md` |
| CAD-driven 3D scroll page: reference gathering, camera path, look dev, HUD, type brief before code | `motion-webgl-inspiration` | `.agents/skills/motion-webgl-inspiration/SKILL.md` (repo-local) | Same repo-local path | Same repo-local path | Use the current checkout; no external fallback |
| Runtime WebGL proof, telemetry probes, no screenshot-only acceptance | `webgl-telemetry-verifier` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\webgl-telemetry-verifier\SKILL.md` | `C:\Users\Markimus\.codex\skills\webgl-telemetry-verifier\SKILL.md` | `C:\Users\Markimus\.agents\skills\webgl-telemetry-verifier\SKILL.md` |
| R3F scrolling, frame-work budget, quality tiers, reactive-state avoidance | `r3f-scroll-performance-guard` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\r3f-scroll-performance-guard\SKILL.md` | `C:\Users\Markimus\.codex\skills\r3f-scroll-performance-guard\SKILL.md` | `C:\Users\Markimus\.agents\skills\r3f-scroll-performance-guard\SKILL.md` |
| GSAP timelines, ScrollTrigger lifecycle, Lenis coordination, scroll beats | `gsap-scrolltrigger` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\gsap-scrolltrigger\SKILL.md` | `C:\Users\Markimus\.codex\skills\gsap-scrolltrigger\SKILL.md` | `C:\Users\Markimus\.agents\skills\gsap-scrolltrigger\SKILL.md` |
| Semantic CAD anchors, leader lines, keyboard-operable spatial annotations | `spatial-hotspot-a11y` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\spatial-hotspot-a11y\SKILL.md` | `C:\Users\Markimus\.codex\skills\spatial-hotspot-a11y\SKILL.md` | `C:\Users\Markimus\.agents\skills\spatial-hotspot-a11y\SKILL.md` |
| CAD-to-wireframe transition, shader ownership, GLSL pass | `glsl-transition-shader-pipeline` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\glsl-transition-shader-pipeline\SKILL.md` | `C:\Users\Markimus\.codex\skills\glsl-transition-shader-pipeline\SKILL.md` | `C:\Users\Markimus\.agents\skills\glsl-transition-shader-pipeline\SKILL.md` |
| GLB/CAD asset readiness, compression, bundle and deploy audit | `asset-and-bundle-hygiene` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\asset-and-bundle-hygiene\SKILL.md` | `C:\Users\Markimus\.codex\skills\asset-and-bundle-hygiene\SKILL.md` | `C:\Users\Markimus\.agents\skills\asset-and-bundle-hygiene\SKILL.md` |
| Motion-led 3D landing-page composition and sequence direction | `animated-3d-video-sites` | **No installed ZCode copy. Read shared fallback directly.** | `C:\Users\Markimus\.claude\skills\animated-3d-video-sites\SKILL.md` | `C:\Users\Markimus\.codex\skills\animated-3d-video-sites\SKILL.md` | `C:\Users\Markimus\.agents\skills\animated-3d-video-sites\SKILL.md` |
| Indexed codebase graph lookup, impact tracing, and semantic retrieval | `codebase-memory` | **None — read shared fallback.** | `C:\Users\Markimus\.claude\skills\codebase-memory\SKILL.md` | `C:\Users\Markimus\.codex\skills\codebase-memory\SKILL.md` | `C:\Users\Markimus\.agents\skills\codebase-memory\SKILL.md` |
| UI animation craft — purpose gating, curves, durations, springs, reduced-motion | `animate` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\animate\SKILL.md` |
| Animation critique and codebase-wide motion audit (read-only, outputs fix plans) | `review-animations`, `improve-animations`, `find-animation-opportunities` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\review-animations\SKILL.md` · `..\improve-animations\SKILL.md` · `..\find-animation-opportunities\SKILL.md` |
| Premium art-direction bar — originality, honest assets, a11y and perf safeguards | `build-awwwards-quality-sites` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\build-awwwards-quality-sites\SKILL.md` |
| Cinematic GSAP + ScrollTrigger + Lenis motion language | `cinematic-gsap-lenis-motion-system` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\cinematic-gsap-lenis-motion-system\SKILL.md` |
| Scroll-driven Three.js chapter worlds; scroll-scrubbed reversible sequences | `build-threejs-scroll-worlds`, `scroll-scrubbed-visual-sequence` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\build-threejs-scroll-worlds\SKILL.md` · `..\scroll-scrubbed-visual-sequence\SKILL.md` |
| Multi-axis review of work authored by another agent or human — grades proposals, plans, and changes before acceptance | `code-review-and-quality` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\code-review-and-quality\SKILL.md` |
| Divergent-then-convergent refinement of competing ideas/proposals; assumption stress-testing | `idea-refine` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\idea-refine\SKILL.md` |
| Authoritative spec + capability-map writing before build work begins | `spec-driven-development` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\spec-driven-development\SKILL.md` |
| Ordered, estimable, verifiable task breakdown from a spec | `planning-and-task-breakdown` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\planning-and-task-breakdown\SKILL.md` |
| Fresh-context adversarial review of non-trivial decisions and factual claims before they stand | `doubt-driven-development` | None (shared only) | None (shared only) | None (shared only) | `C:\Users\Markimus\.agents\skills\doubt-driven-development\SKILL.md` |

> 2026-08-28: the five shared-only rows above were added from `emilkowalski/skills` (animation craft/review) and `MengTo/Skills` (design/motion canon, stack-matched subset). MengTo's remaining ~110 technique skills and its `gsap-scrolltrigger-storytelling` (duplicate of the official GreenSock skill) were deliberately not installed — pull on demand from the upstream repo if a specific technique is needed.

> 2026-08-29: ZCode root deduplicated — 24 skills that existed byte-identical in BOTH `~/.zcode/skills` and `~/.agents/skills` were moved to `~/.zcode/skills-dedup-archive-2026-08-29/` (reversible). ZCode discovers them via the shared root; the map's ZCode cells above now point there. `~/.zcode/skills` retains only ZCode-only skills (caveman, obsidian, cloudflare, ppt/video tooling).

> 2026-09-01: the five shared-only rows above were added from `addyosmani/agent-skills` (installed by whole-folder copy so reference files like `idea-refine/references` survive — per-skill `npx skills add` skips repo-level references, upstream issue #361). Selected for P1 plan-review/synthesis work. Deliberately NOT installed as duplicative: `performance-optimization` (covered by `web-perf` + `r3f-scroll-performance-guard`), `browser-testing-with-devtools` (chrome-devtools MCP + `webgl-telemetry-verifier`), `interview-me`, `constraint-driven-development`, `documentation-and-adrs`, `using-agent-skills` (covered by the owner's stop-point pattern, AGENTS.md hard rules, and this map). Remaining upstream skills installable on demand.

## Codebase-Memory Service

The project agents already have a local **`codebase-memory-mcp`** installation. It is not necessary to install the repository linked in the task. The verified executable is:

```text
C:\Users\Markimus\AppData\Local\Programs\codebase-memory-mcp\codebase-memory-mcp.exe
```

Verified 2026-10-06: it reports version `0.10.8` and exposes graph tools including `index_repository`, `search_graph`, `query_graph`, `trace_path`, `get_code_snippet`, `get_architecture`, `search_code`, `index_status`, `check_index_coverage`, and `detect_changes`. Treat the live tool schemas as authoritative for arguments.

### JGUN index (query THIS project name: `C-Users-Markimus-.buzz-REPOS-jgun-portfolio`)

Use the active project **`C-Users-Markimus-.buzz-REPOS-jgun-portfolio`** rooted at **`C:/Users/Markimus/.buzz/REPOS/jgun-portfolio`**. `C:/Projects/jgun-portfolio` is a junction to this same physical checkout, not a separate mirror. The separate legacy registry name `jgun-portfolio` was still at 5,445 nodes / 14,975 edges on 2026-10-06; do not infer that refreshing one registry refreshes the other or prefer the legacy name without verifying its generation and coverage.

**Torque-wrench worktree entry (2026-10-14):** JG-038 runs in a separate git worktree at
`C:/Users/Markimus/.buzz/REPOS/jgun-torque-wrench` (branch `torque-wrench/rebuild`), indexed as
**`jgun-torque-wrench-rebuild`** — query THAT project for torque-wrench runtime code. Full refresh
2026-10-14T14:46:52Z: **9,693 nodes / 33,608 edges, 0 skipped**, coverage inventory complete (34/34
ignored-file records); spot-verified `createPrivateSheetRuntime` spans `privateSheetRuntime.ts:238–606`
exactly as on disk. Five partial parser ranges — `scripts/deploy-studiomark.ps1:25–26`,
`src/index.css:1–2`, `src/scene/drawing/sheet/sheetBake.test.ts:1–860` (whole file),
`src/scene/inspection/ringGeometryLifecycle.test.ts:12`, `src/scene/rl300/QuietMachinePreview.tsx:100` —
read those directly. The same immediate-post-refresh `metadata_changed` caveat applies. The older
`C-Users-Markimus-.buzz-REPOS-jgun-portfolio` entry mirrors the main worktree
(branch `codex/jg033-signature-shot`) and does NOT contain the torque-wrench rebuild runtime;
do not use it for JG-038 queries.

A full refresh of the active entry completed on 2026-10-06: **5,820 nodes / 20,935 edges, 0 skipped files**, generation **2026-10-06T16:12:35Z**. Coverage inventory is complete (32/32 ignored-file records); the new shaft runtime symbol's indexed source exactly matches the live function. Full verification and known limits are in [graph-refresh-2026-10-06.md](../work/evidence/JG-035-opening-drafting-table/manufacturing-implementation-2026-10-05/graph-refresh-2026-10-06.md) and the [recovered handoff](../work/evidence/JG-035-opening-drafting-table/manufacturing-implementation-2026-10-05/continuation-handoff-2026-10-06.md). `check_index_coverage` still reports `metadata_changed` immediately after refresh, so retain direct-source verification rather than claiming clean freshness. The two partial parser ranges are `scripts/deploy-studiomark.ps1:25–26` and `src/scene/rl300/QuietMachinePreview.tsx:64`; read them directly. Always query live `index_status` and exact-file coverage; node totals and `ready` alone do not prove completeness.

**Structural scope:** the root [`.cbmignore`](../../.cbmignore) prunes `project/work/evidence/`, `*.log`, the generated `public/drawing/` cache and `__pycache__/` from indexing. Evidence packets and any helpers inside that subtree remain on disk and in the recovery backup; read them directly for runtime/geometry proof. Canonical Markdown plans/specs outside the evidence subtree, runtime source, `scripts/` helpers and small authored JSON remain eligible for full-mode indexing. The October 6 unfiltered diagnostic expanded capture data into about 16.5 million nodes and reached roughly 17 GB RSS. Excluding individual captures still overflowed the 2,000-entry coverage inventory, so the evidence subtree is pruned as a whole. Do not remove these exclusions merely to make the graph enumerate telemetry arrays. `.cbmignore` affects indexing only, not Git or the application.

**When to use the graph instead of grep** (it saves the most context in this repo):

- "Where is X implemented / who calls X?" → `search_graph` (name or natural language) then `trace_path` for callers/callees — beats grepping `CameraRig`/`stageWindows`-style names that appear in 20 files.
- "What did my change touch / what breaks if I edit this?" → `detect_changes` (blast radius) before refactors of shared modules (`stageWindows`, `scrollStore`, `drawingGeometry`).
- "Give me the layout of the scene system" → `get_architecture` (aspects `layers`/`clusters`) instead of reading 15 files.
- Exact-string, docs, or one-known-file lookups stay with grep/Read — the graph covers indexed code paths only, and a graph miss is not proof of absence (`check_index_coverage` first for exhaustive/negative claims).

**Keep it fresh:** after substantial structural changes (new/moved/deleted modules), run `index_repository` on `C:/Users/Markimus/.buzz/REPOS/jgun-portfolio` with the explicit project name `C-Users-Markimus-.buzz-REPOS-jgun-portfolio`, then confirm with `index_status` and exact-file `check_index_coverage` for the changed paths. Existing watchers may refresh incrementally; verify their actual freshness rather than assuming they handled every new file. Use the real checkout for builds and retain the Repository Map discipline in [`../README.md`](../README.md).

Codex already contains an `mcp_servers.codebase-memory-mcp` entry. Claude Code has the `codebase-memory` skill and dedicated agents at:

```text
C:\Users\Markimus\.claude\agents\codebase-memory.md
C:\Users\Markimus\.claude\agents\codebase-memory-scout.md
C:\Users\Markimus\.claude\agents\codebase-memory-auditor.md
```

Before making exhaustive or negative codebase claims, agents must check that the JGUN project is indexed and use the skill’s coverage guidance. A graph result is evidence only for indexed paths; it is not proof that unindexed source is absent.

**Multi-project registry (2026-09-09):** the Windows cbm instance also indexes `open-montage`, `presenton`, `cli-anything`, and `msp-render-pipeline` alongside this repo — one service, per-project queries. Cross-repo runtime edges are zero (no shared routes); cross-project discovery = same semantic/structural query per project. Registry + findings: vault `06-AI-Agents/codebase-memory-mcp-projects.md`.

## Mandatory Invocation Rules

| Change or task | Read before work | Required verification |
|---|---|---|
| Camera paths, bullet-time clocks, HUD framing, or scroll pacing | Repo-local `r3f-cad-cinematography`; plus the scroll/overlay skills below where applicable | Contract/consumer unit tests; HUD projection; full browser camera AND subject reverse gates; quick capture is not completion proof |
| Rig roles, offsets, part identities, GLB grouping | `cad-scene-graph-rigging` | `webgl-telemetry-verifier` |
| Any scroll behavior, GSAP timeline, or Chapter timing | `gsap-scrolltrigger` and `r3f-scroll-performance-guard` | `webgl-telemetry-verifier` after a fresh `:4173` preview restart |
| Spatial leader lines, HTML/R3F callouts, datum/GD&T overlays | `spatial-hotspot-a11y` | Keyboard/focus behavior plus viewport and telemetry check |
| GLB, texture, Draco, shader, or asset-budget changes | `asset-and-bundle-hygiene`; also `glsl-transition-shader-pipeline` where applicable | Production build, asset validation, and runtime telemetry |
| Scrubbable video walkthroughs (`/armament/`, `src/scene/scrub-walkthrough/`, `scripts/encode-armament-scrub.mjs`) | `armament-video-director` (v2.0.0) and `blender-scrub-walkthrough` (v1.0.0) in `C:\Projects\skills-master\local\` | `npm run check`, `node scripts/verify-launch-dist.mjs` (`R1` zero 3D files in `dist/armament/`, `R2` `<= 24 MiB`/file), and browser forward/reverse scrub + HUD leader check |
| Broad structural search, impact analysis, or refactor scoping | `codebase-memory` | Index status and coverage check before asserting complete results |

The fixed requirements still apply: use part numbers rather than ambiguous stage names, never bare-regenerate `m249-transformed.glb`, and verify the live canvas via telemetry after restarting the preview server.[1]

## Reference

[1] [`AGENTS.md` — JGUN operating rules](../../AGENTS.md)
