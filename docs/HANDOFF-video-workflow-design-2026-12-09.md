# Handoff: turn the DMR film run into a reusable CAD-film workflow (2026-12-09)

**Your job:** design and build the reusable workflow and skills for the next CAD product film. Base it on what the DMR 30 s run (2026-12-06 → 12-09) got wrong and right. The DMR film itself is finished and approved, so don't touch it.

**Who you report to:** Mark. He is visual and auditory, not a reader:
- At most 3 short text lines per reply, plus media.
- Costs go first.
- Every decision he makes is a one-click local page or a picture. Never point him to a markdown file, and never give him commands to run.

See memory `mark-reads-little-put-costs-first`, ICM topic `preferences`, and NOW.md.

---

## 1. What "done" looks like

Deliver in two phases with a gate between them.

**Phase 1: proposal (no building).** One local, one-click HTML page, launched in Mark's browser, that shows:
1. **The stage map:** the stages of a CAD film, the gate at the end of each one, who runs it (seat and model), and what it costs. It is a diagram, not prose.
2. **Where each friction row lands:** skill rule, tool fix, brief-template field or workflow step. Group the rows, show counts, and keep the friction IDs linkable.
3. **2–3 packaging options** with a recommendation. Each option gets its build cost (tokens), its upkeep cost and what it replaces. Examples:
   - (a) Upgrade `armament-video-director` into a general `cad-product-film` skill plus gate scripts.
   - (b) A T3 workflow (`t3.json` / TypeScript; this overlaps NOW.md project P3+P4).
   - (c) An OpenMontage-style `pipeline_defs/*.yaml` with an executive-producer loop.
4. **The registry fixes** from §6, each as a one-line diff preview.

Stop there. Mark picks.

**Phase 2: build what he picked.**
- Shared skills go only in `C:/Projects/skills-master/local/` (NOW.md rule).
- Move the proven gate scripts (§4) out of `.scratch` into the skill's `scripts/`, generalised: no DMR object names, and absolute output paths.
- Prove the result cold. A fresh sub-agent gets only the new skill plus a toy CAD assembly and must reach the animatic gate without help. Log every place it stalls.
- Commit by pathspec, in each repo you touch.

**Done when:**
- Mark approved the Phase 1 page.
- The built skill or workflow passes the cold run.
- The registry fixes are applied and `skill-find` returns the new skill or agent for the 6 probe queries in §6.
- Friction rows F-001…F-034 each have a status in a new column: `absorbed → <file:section>` or `won't fix + why`.

---

## 2. Inputs. Read in this order, and only the parts named.

| # | File | Read |
|---|---|---|
| 1 | `docs/ORCH-dmr-30s-friction.md` | All of it: 34 rows, 18 KB. Over the Read gate, so load it with `ctx_execute` and print the columns. Rows are newest first; F-001–F-024 are from the setup, research and pitch stages, F-025–F-034 from animatic → final. |
| 2 | `docs/ORCH-dmr-30s-tracker.md` | Stage board, skill/tool map, verification log. The skill map shows what was *planned* to load; compare it with §5 below. |
| 3 | `docs/HANDOFF-dmr-30s-animatic-v3-2026-12-07.md` | "Mark's rulings", then each "Phase X: Mark's …" section. These are his review notes in his own words, the best record of what a reviewer catches that the gates didn't. |
| 4 | `C:/Projects/skills-master/local/armament-video-director/SKILL.md` | §1 rules R1–R9, §4 workflow stages, §5 learned standards. **It already prescribed `blender-shot-critic` before render, and this run never ran it** (F-031). Check why before adding anything. |
| 5 | `C:/Projects/skills-master/local/colab-blender-render/SKILL.md` | Lessons 1–16 (costs, 503s, ssh-255). |
| 6 | ICM | `icm recall "DMR" -t context-jgun-portfolio`, `icm recall "colab render"`, `icm recall-context "video workflow" --limit 5`. |
| 7 | Mark's annotated screenshots | `.scratch/dmr-30s-animatic/mark_notes_v3c/` and `mark_notes_final1/`. These are the review format he actually uses: arrows on a frame plus a timecode. Design the review loop around that format. |

Older handoffs (`HANDOFF-dmr-30s-animatic-v2-*`, `HANDOFF-project1-dmr-*`) are background only.

---

## 3. My synthesis of the friction log (a starting point; challenge it)

Counts are approximate. The fix type comes from each row's "Fix candidate" column.

**A. Orchestration mechanics (F-007, F-008, F-011, F-018, F-020, F-023, F-032).** Use `delegate_task`, not `t3_thread_launch`, because only `delegate_task` wakes the orchestrator when the child finishes. Gates that may outlive a session go in plain text plus a tracker GATE row, not in `AskUserQuestion`. Only the orchestrator writes `docs/ORCH-*`. Split build+prove and render+encode into separate agents, or the child runs out of context (F-032). → **Workflow steps.** These are the cheapest wins.

**B. Mechanical truth (F-027, F-030, F-031).** The single largest cost in owner review time.
- The teardown staged motions that aren't real, and Mark had to supply the real disassembly order.
- Grouping parts by object name misclassified them twice.
- Parts passed through receiver walls.
- **Fix:** a brief field "real disassembly order, sourced", plus a per-group membership print with a 2× still, plus a per-frame BVH collision gate (TOTAL 0) before any final.

**C. Visual QA gates (F-022, F-028, F-029).**
- Brand markings show up late, only in sharp renders.
- The background reads "sci-fi game" (light bars visible).
- Labels overlap parts.
- **Fix:** three standing gates: marking audit at scene build, a background/look gate with stills before the first animatic, and the occlusion mask check (0 overlap) before any label pass ships. A 2D-only change reuses the rendered frames at 0 CU.

**D. Render infrastructure (F-001, F-021, F-024, F-025, F-033).** Colab was the wrong MCP at first, then a keyring and setup chain, then 503s, then one ssh poll failure lost a whole render (0.23 CU). **Fix:** `render.sh` retries polls, always downloads finished frames before teardown, and splits long renders into chunks of about 500 frames by default. See the §6 tool #1 pattern.

**E. Script hygiene (F-016, F-026, F-034, F-013, F-014).** Relative output paths wrote into `C:/`, and the removal guard then blocked the cleanup. Workers wrote their own scripts and broke them. Background loops were left running. **Fix:** a build-script template that asserts absolute output paths; give workers tested scripts; no `run_in_background` loops inside workers.

**F. Research and downloads (F-002, F-004, F-009, F-010, F-012).** These are recipe fixes: yt-dlp subtitle languages, last30days caps, walled sites, missing CV libraries. → Recipes in the relevant skills, plus a pre-flight library check.

**G. Owner communication (F-019).** Mark can't choose from stills or a text beat list. Pitch directions as a moving animatic at $0. This rule is already in memory, so make it a workflow gate.

Not yet in the log, but true: Mark approved each gate fastest when shown **one MP4 or contact sheet plus a cost line**. Every gate in the workflow should produce exactly that artifact.

---

## 4. Gates proven in this run: reuse them, don't rewrite them

All of these are in `.scratch/dmr-30s-animatic/`. They are DMR-specific (object names, anchors), so generalise them before moving them into a skill.

| Gate | Script(s) | Proven result | Cost |
|---|---|---|---|
| Per-frame BVH collision (moving parts vs static bodies) | `v3e/collide_v3e.py` → `v3e/collision_v3e_final.txt` | TOTAL 0. It also catches out-of-scope contacts (the upper at f1395–1397). | Local, minutes |
| Label occlusion (object-ID masks vs label boxes, plus label/label clash) | `masks_1080.py` → `final_post_e.py` → `occlusion_final_1080_e.txt` | Overlap went from 330 frames to 0 | Local mask render + 2D pass |
| 2D label pass over rendered frames (no re-render) | `post_v3e.py`, `final_post_e.py`, `anchors_v3c.json` | Label fixes cost 0 CU | Local |
| F-022 marking audit (sharp stills of newly exposed faces) | `f022_audit/` | Clean | Local EEVEE stills |
| Background look options | `bg_v3/`, `bg-options-v3-contact.jpg` | Mark picked C from one sheet | Local |
| Fault-tolerant Colab render | `v3e/render_tolerant.sh` (patched copy; skill `render.sh` untouched) | 2 chunks, no loss | L4 about 1–1.4 s/frame at 1080p 64 spp |

**Spend for the whole film:** about 1.6 CU on Colab L4 for v3→final, plus the earlier animatic runs. Token spend was dominated by sub-agent context, about 125–275k per stage. Use these figures as the cost baseline on the Phase 1 page.

---

## 5. Planned vs actual: the adherence gap

The tracker's skill map listed `blender-shot-critic` only for the pitch sheet. `armament-video-director` §4 lists it for every build. Nobody loaded it before the final, and Mark caught 4 mechanical errors by eye (F-031).

**Lesson for the design:** a gate that lives only in prose inside a skill gets skipped. Make gates **executable**: a script with an exit code, or a workflow step that can't be bypassed. Then make the orchestrator's tracker template list every gate per stage, with a "ran / result" column.

---

## 6. Tools we had but didn't use, and the registry fixes

I ran `skill-find` with 6 plain-language probes. None returned the tool that would have helped most. The top 5, with evidence:

1. **msp-render-pipeline's resumable cloud render.**
   - Script: `C:/Projects/msp-render-pipeline/scripts/cloud_job_render.py` (on `main`; the scene-prep worktree copy has 1258 lines plus 2022 lines of tests).
   - It runs one Blender process per frame by design (a 4.5% GPU-driver crash rate), writes a `status.json` with `frames` / `resumed`, and has `estimate_cost_usd()`.
   - It targets Modal and single azimuths, so it is the pattern for chunked, resumable renders, not a drop-in for Colab. It would have prevented F-033.
   - **Registry:** the repo is in neither `tools-index.yaml` nor `skills-index.yaml`. Add a tools entry tagged `render, blender, cloud, resume, chunk, modal, review`.
2. **msp-render-pipeline's review page.**
   - Script: `C:/Projects/msp-render-pipeline-scene-prep/scripts/generate_review_html.py`. It exists only on that worktree's branch `codex/rl300-video-shotcraft`, not on `main`. It builds a standalone `review.html` with a frame scrubber, an A/B wipe, MP4 playback and telemetry.
   - That is exactly the "one-click local page" Mark now requires (ICM preference, 12-09), and it suits r1-vs-r2 comparisons.
   - **Registry:** same entry as #1, plus a skill-index stub "owner review page for render sequences".
3. **The `blender-shot-critic` agent** (`~/.claude/agents/blender-shot-critic.md`).
   - It already exists, and `armament-video-director` prescribes it. It was never run.
   - **Registry:** agents aren't indexed by `skill-find` at all. Index `~/.claude/agents/*.md` (name + description) as a third section, "Agents", so a query like "critique an animatic before the final render" returns it. The probe currently returns vendor `rendering` and `character-animation-qa`.
4. **scenario-blender-expert's `bx_audit.py` / `bx_review.py`** (`C:/Projects/skills-master/vendor/scenario-labs-skills/skills/dcc/blender/scenario-blender-expert/scripts/`).
   - `deliverable()` reports self-intersections, z-fighting **between parts**, floating parts and inside-out parts, and returns a CLI exit code of 2 on failure.
   - `bx_review` renders a front/side/¾/low review sheet.
   - That is the static half of the collision gate, plus the "render each group" check for F-030.
   - **Registry:** it's indexed, but tags lack `collision, interference, clearance, intersection, qa, gate`. The probe "check that animated parts don't pass through each other" ranked grease-pencil and clothing skills instead.
5. **OpenMontage's meta skills and pipeline definitions** (`C:/Projects/OpenMontage/skills/meta/reviewer.md`, `checkpoint-protocol.md`, `lib/checkpoint.py`, `pipeline_defs/cinematic.yaml`).
   - The reviewer runs rounds with send-backs and recorded findings. Checkpoints support resume within a stage and human approval.
   - The pipeline YAML carries `budget_default_usd`, `max_revisions_per_stage` and `max_send_backs`.
   - This is a ready-made schema for the stage map in §1, and it answers F-032 (resume after context loss) and F-018 (gates that outlive a session).
   - **Registry:** the vendored `openmontage-skills` copy has the creative skills but **not** `skills/meta/*`. The friction-to-workflow probe returned `context` / `session-closeout`. Vendor or index the meta skills.

**Also worth a look:**
- **`lemo-opuscar/styles/teardown/STYLE.md`** §9 "Pitfalls" covers brand marks on parts, crushed blacks needing a dark-grey lift plus rim light, and labels too short (its `readcheck`). This overlaps F-022 and F-028 and is a good checklist source.
- **`video-shotcraft/shot-polish/`** turns `notes/*.json` (issues → changes) into a `compare.template.html` page. It's a structured version of Mark's annotated-screenshot loop.
- **`printing-press-retro`**, in skills-master/local, mines friction into systemic fixes. Its structure, not its CLI domain, fits this task.

**Already checked (2026-12-09), no change to the top 5:**
- MCPs (`mcporter list`): `blender` (Lab, :9877) and `blender-community` (:9876) are GUI co-working bridges (scene info, screenshots, code exec), with no collision or occlusion tool. This run was headless `blender -b`, so they wouldn't have helped. Use them only if the workflow adds a live-scene review step.
- Parked servers (`disabled-servers.json`): nothing render- or video-relevant apart from `openmotion`.
- `codebase-memory-mcp` / graphify: no index exists for `.scratch/dmr-30s-animatic`. An index of its ~30 generated scripts would have shown the repeated `classify()` and relative-path patterns (F-030, F-034), but the real fix is the build-script template, not search.

**Probe queries to re-run after the registry fixes** (all 6 should return the right item in the top 3):
1. "check that animated parts do not pass through each other in blender" → bx_audit / collision gate
2. "keep video callout labels from overlapping moving parts" → the new occlusion gate
3. "render a long blender animation on cloud gpu in resumable chunks" → colab-blender-render (after the fix) + msp pattern
4. "turn a session friction log into a reusable workflow or skill" → OpenMontage meta / printing-press-retro
5. "critique an animatic before spending on the final render" → blender-shot-critic
6. "realistic disassembly order for a mechanical teardown animation" → the new skill's teardown section

---

## 7. Constraints

- Don't touch the DMR deliverables in `.scratch/dmr-30s-animatic/`; copy from them.
- Shared skills go only in `skills-master/local`. Never edit `vendor/` in place; wrap or copy with a SOURCE note.
- No pushes or deploys without Mark's go. Commit by pathspec.
- Never kill processes.
- Leave `.skills.json`, `TODO.md`, `proto/merged/*` and `.scratch/ch03-*` alone.
- Check NOW.md first:
  - P3+P4 (T3 actions and workflows) may own the T3-workflow packaging option; coordinate, don't duplicate.
  - The task-system freeze ended the evening of 12-08.
- Cost-payback rule (memory `cost-payback-before-token-heavy-runs`): before Phase 2, put the token estimate and the cheapest variant on the Phase 1 page.

---

## Paste prompt

```
Read docs/HANDOFF-video-workflow-design-2026-12-09.md in C:/Users/Markimus/.buzz/REPOS/jgun-portfolio, then the inputs in its §2 in order (friction log via ctx_execute). Phase 1 only: build one local one-click HTML page and launch it in Mark's browser, showing (1) a stage-map diagram with a gate per stage, seat/model and cost; (2) every friction row F-001..F-034 sorted by fix type; (3) 2–3 packaging options with token cost and a recommendation; (4) the registry fixes from §6 as one-line diffs. Max 3 text lines to Mark, costs first. Then STOP for his pick. No skill edits, no commits yet.
```
