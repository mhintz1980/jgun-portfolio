# Reference Brief: DMR 30 s film — type and HUD layer (track A)

**Status:** for Mark's pick. Nothing under `src/` changed. Track B (implementation and the 390×844 leader fix in code) starts after the pick.
**Mocks (one per direction, film cut on the left, phone scrub cut on the right, cue strip below):**
- A · Laser Etch: `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.scratch\dmr-30s-hud\dir-a.png`
- B · Lock + Decode: `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.scratch\dmr-30s-hud\dir-b.png`
- C · Typewriter Draft: `C:\Users\Markimus\.buzz\REPOS\jgun-portfolio\.scratch\dmr-30s-hud\dir-c.png`
- Source: `.scratch/dmr-30s-hud/mock.html` (`#a`, `#b`, `#c`), captured with `npx playwright screenshot` at 2240×1250.

**Job:** the type, callout and leader language for the 30 s DMR piece. It must sell range and finish ("swiss army knife"), and work in both cuts: (a) the film with baked type and synced SFX, and (b) the silent scroll-scrub with the live DOM HUD (`TorqueInspectionOverlay` path).
**Plates:** v8 preflight stills (960×540, upscaled): frame 226 (receiver window) for the film, frame 137 (handguard window) for the phone. Leaders are placed from the real `walkthrough-manifest.json` anchors, mapped through the `contain` rect.

## References

| # | Live URL | What it is | Type effect / pattern taken | Reveal timing | Leader behaviour | Sound sync |
|---|---|---|---|---|---|---|
| 1 | https://www.igloo.inc/ · case study https://www.awwwards.com/igloo-inc-case-study.html | Awwwards Site of the Year 2024 (Bureaux) | Decode/scramble type as the signature move. The UI is rendered in WebGL by shifting offsets into an SDF glyph texture, so there are no DOM restyles. | Not stated | Not stated | **Stated:** music and SFX are cut to match the particle motion (edited in DaVinci Resolve). Not stated whether sound syncs to the scrambles themselves. |
| 2 | https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/ | The standard web decode technique | A linear left-to-right resolve over a random glyph set, with a custom glyph string. This is the scrub implementation path for B. | No cps stated. **Our arithmetic:** 28 chars over 2 s in the demo is about 14 chars/s. | n/a | Not stated |
| 3 | https://territorystudio.com/project/razer-kraken-v4-pro/ | Territory Studio, a product release film | Motion type that "vivifies the tech". Benchmark for film-cut cadence. | Not stated | **Unverified:** the styleframes were not viewed | Not stated |
| 4 | https://www.youtube.com/watch?v=-4pQ_Vo3opk | Rittman, *How Total Round Control … Works* (2026-11-09) | The named benchmark: a firearm explainer built from CAD. | **Pending** the handoff step 2 frame study ("Labels" row) | Pending | Pending |
| 5 | https://www.hudsandguis.com/home/tag/schematics | HUDS+GUIS schematics/targeting tags | Bracket-lock and schematic callout vocabulary for B. | Not stated | **Unverified:** only tags were seen | Not stated |

**Honest gap:** none of the five references publishes a measured reveal rate. Every chars/s and frame number below is a **design target**, computed as `frames = chars ÷ cps × 30` from the real label. The frame study (handoff step 2) can replace them with measured values.

**Fit:** each station sequence runs 1.2–2.4 s (A ends f37, B f45, C f72). A 30 s cut with 3 stations gives each station roughly 3–6 s, so every sequence fits with hold time left over.

## Why the phone leaders go near vertical (root cause)

- The scrub media fits with `contain` (the `ScrubHudBridge` default; there is no live call site yet). On 390×844 the 16:9 film becomes a **390×219 band at y≈312–531**, so every anchor sits inside a thin strip.
- `layoutTorqueCallouts` sets the shelf `rise = clamp(h·0.2, 60, 190)` = 169 px vertically. The horizontal room then can't hold `REACH + SHELF + cardWidth`, so the card clamps back over the anchor. The elbow takes the "collapse onto the anchor column" branch (`hotspotData.ts:318-320`), which gives a vertical drop. The dry run measured a median of 87°.
- Each direction below fixes this by changing the leader's **shape rule**, not by tuning the clamp numbers.

## Directions

### A · Laser Etch (machined)

The label burns in letter by letter behind a white-hot edge, then cools to cream. The leader is scribed like a laser line.

- **Type:** Archivo at width 125 (expanded), weight ~640, caps, +0.07em tracking, for the part name. Archivo at width 100 for the note. Cream `#efe8d8`. Incandescent `#ff6a1a` appears only on the 3-character hot edge, and unburnt letters show as a 13% ghost stencil.
- **Leader:** a 1.4 px cream hairline, an anchor ring with crosshair ticks, a **fixed 45° diagonal** and a shelf. The text always sits on the side of the shelf **away from the anchor**, so the diagonal never runs into the label.
- **Film cut (baked):** the scribe draws f0–f8 at constant speed. The etch runs at **24 chars/s** (1.25 frames/char at 30 fps), so "RECEIVER" (8 chars) takes f9–f19. The glow cools over f19–f37 and the note fades up. The mock frame is f17, with about 6.5 characters burnt.
- **Scrub cut (DOM):** the leader `stroke-dashoffset` and the per-character burn are mapped to progress over the first 25% of the station window. Scrubbing backward un-burns the text. The hot edge is a CSS text-shadow on the 3 characters at the frontier.
- **SFX cues (descriptive):**
  1. Scribe hiss, 0.27 s with rising pitch, on the leader draw.
  2. A metallic "tink" on f8 as the shelf lands.
  3. A burn crackle per character: one grain per character (8 for "RECEIVER"), with ±3 semitones of random pitch.
  4. A cooling tick and a low hum tail at −18 dB under the music.
- **390×844 fix:** the leader is always 45°, with the rise capped by the available horizontal run (`rise = min(rise, room)`). The shelf extends back *under* the label, so the card no longer needs room beside the elbow. Mock: **45°, against 87° before.**
- **Range it shows:** material and lighting sensibility (heat and glow) moved into type.

### B · Lock + Decode (targeting)

Corner brackets lock onto the whole part, then the name decodes out of glyph noise into a docked card.

- **Type:** Michroma (wide) for the resolved name. JetBrains Mono only for real data: the station index `02 / 03` and the noise glyphs. Archivo for the note. White `#f1f3f4`, with one signal accent `#d4ff3f` on brackets, index and unresolved glyphs.
- **Leader:**
  - Film: a single straight connector from a bracket corner to the dock card (49° in the mock).
  - Phone: **no leader.** Brackets around the part and a matching index tag (`02`) link it to a card docked under the media band.
- **Film cut (baked):** the brackets snap from 1.4× to 1.0× over f0–f5 with a 4% overshoot. Decode starts with 0.3 s of noise (f5–f14), then resolves left to right at **16 chars/s**, so 8 characters take f14–f29. The card settles over f29–f45. The mock frame is f23, with 5 of 8 characters resolved.
- **Scrub cut (DOM):** the bracket scale and decode progress are mapped to scroll progress. The noise glyphs are seeded per character, so scrubbing is deterministic and doesn't flicker. Implementation follows ref #2 (ScrambleText or a hand-rolled seeded equivalent).
- **SFX cues (descriptive):**
  1. Servo whir into a "clack" on f5 (the lock).
  2. Granular data chatter, gated per glyph and high-passed.
  3. A confirm chirp on f29 when the name resolves.
- **390×844 fix:** the leader is removed instead of bent. The dock sits in the free lower half under the 219 px band, so it never fights the chapter copy above. The trade-off is that the eye links part and card by index and colour, not by a line. Mock: **no leader, against 87° before.**
- **Range it shows:** interface and systems design, and the most "product UI" of the three.
- **Risk:** this is the closest to stock sci-fi HUD. Restraint matters: one accent, no hex grids, no fake telemetry.

### C · Typewriter Draft (editorial)

A big condensed name slams on, then a typed caption runs out behind a red ribbon caret. Leaders are drafting rules.

- **Type:**
  - Barlow Condensed 600 at display size for the name: 128 px in the film, 36 px on the phone.
  - JetBrains Mono for the typed caption. Here mono is literally typewriter text, not a costume.
  - Paper white `#f3efe6`, with ribbon red `#e3412f` used only for the caret.
- **Leader:** a dot at the anchor, a **horizontal** rule off the part, square corners only, and a short tick into the text column. It never runs on a diagonal.
- **Film cut (baked):** the dot and rule draw over f0–f6. The name slams on over f6–f9. The caption types at **18 chars/s** (about 1.7 frames per character), so the 38-character caption takes f9–f72. The caret then blinks at 2 Hz. The mock frame is f67, with 35 of 38 characters typed. A slower, more literal 14 chars/s would take 81 frames (2.7 s), which still fits the window.
- **Scrub cut (DOM):** the typed character count and rule length are mapped to progress, and the caret shows only while typing. The display name cuts on at a fixed progress point rather than animating, which keeps it crisp mid-scrub.
- **SFX cues (descriptive):**
  1. A pen-on-paper drag, 0.2 s, on the rule.
  2. A key slam on f6.
  3. Typebar strikes, one per character, from a 4–6 sample round-robin, with softer strikes on spaces.
  4. A bell and carriage return at chapter turns only.
- **390×844 fix:** the leader leaves the part at **0°**, runs to the margin, then follows a margin rail down to the caption block under the band. The vertical piece is now a deliberate margin rule at the screen edge, not a leader stabbing across the model. Mock: **0° at the part, against 87° before.**
- **Range it shows:** editorial and type craft, closest to a print/drafting heritage. Its sound is the most literal match to Mark's "typewriter" ask.

## Rules that apply to every direction

- **Pattern-only labels:** generic part names and one plain sentence. No brands, logos, dimensions, units, calibers, GD&T or part numbers. **This drops the current Y14.5 feature-control-frame row** (`.torque-callout-fcf`) and keeps "7.62" out of any animated readout.
- **Progress-mapped, never time-based, in the scrub:** every reveal is a pure function of scroll progress, so the HUD always matches the frame, and scrubbing backward un-reveals.
- **Reduced motion:** final text and leaders appear instantly at the station start, and scramble, burn and typing are skipped.
- **Screen readers:** the full label and note sit in an `aria-label` or visually hidden text. The effect layers (ghost letters, noise glyphs, caret) are `aria-hidden`.
- **One callout per station,** shown in the station's window (as the manifest already does).
- **Film and scrub from one master:** the film's baked type uses the same anchors (`walkthrough-manifest.json`). It can be authored as a Remotion or AE comp over the clean plates, and the scrub cut uses clean plates plus DOM.

## Decisions traced to references

- Decode as a house move, plus SFX cut to motion rather than laid under it ← ref #1
- A deterministic, linear left-to-right resolve, and the scrub implementation path ← ref #2
- Film-cut cadence benchmark (pending a look at the styleframes) ← ref #3
- Label lead/lag against the mechanism (pending frame study) ← ref #4
- Bracket-lock vocabulary for B ← ref #5

## Open for Mark

1. Pick A, B or C, or a named hybrid such as "A's type with C's leaders".
2. SFX sourcing (licensed library or generated) is a separate ask. Nothing gets bought or installed without a go.
