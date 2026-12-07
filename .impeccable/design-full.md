---
name: StudioMark Homepage
description: An engineering drawing sheet that comes alive; the 3D model is lifted out of the print and seen through a lens.
colors:
  drafting-paper: "#f4f1ea"
  graphite-ink: "#14181d"
  drafting-blue: "#1d4e89"
  signal-orange: "#f0703a"
  title-block-rust: "#b3410f"
  night-sheet: "#0c2238"
  bone-ink: "#e8e4da"
  fog-muted: "#a9b4c2"
  studio-navy: "#0b1622"
  void: "#05070a"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(40px, 5.5vw, 104px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  display-numeral:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(70px, 10vw, 170px)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(32px, 3.7vw, 66px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 22px)"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.25vw, 19px)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.09em"
    fontFeature: "\"tnum\""
  wordmark:
    fontFamily: "Michroma, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.24em"
rounded:
  none: "0px"
  control-soft: "4px"
spacing:
  frame-inset: "12px"
  gutter: "clamp(18px, 3.2vw, 56px)"
  stack-tight: "10px"
  stack: "18px"
components:
  button-outline:
    textColor: "{colors.graphite-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 15px"
    height: "44px"
  button-cta:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.void}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-ghost-dark:
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.none}"
    padding: "13px 18px"
  title-block-cell:
    backgroundColor: "{colors.drafting-paper}"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.label}"
    padding: "6px 12px 7px"
  sound-toggle:
    backgroundColor: "{colors.drafting-paper}"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.label}"
    padding: "9px 14px"
  pill:
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
---

# Design System: StudioMark Homepage

**Scope:** the live homepage at `/home/` only. Its source is `proto/merged/index.html`. The torque-wrench, Quiet Machine and Armament pages have their own scenes and are not governed here. The older `src/home/` export shares this palette but is not the live surface.

## Overview

**Creative North Star: "The Live Drawing Sheet"**

The page is an engineering print that wakes up. A cream drafting sheet, ruled with a thin frame and zone letters, carries blueprint linework of the real part. A lens follows the pointer and shows the same geometry as rendered metal. Scrolling lifts the model out of the drawing and drops into each project. The chrome is the drawing's own furniture: a title block in the corner, mono annotations and leader lines. It is not an app interface laid over a picture.

Density is low and the model leads. Type is big, tight and heavy at the top of each beat, then quiet: small mono captions and a short paragraph of body text. Header and annotation ink uses `mix-blend-mode: difference`, so one white layer reads correctly over both paper and metal. Light (paper) and dark (night sheet) are equal themes that the visitor toggles. Neither is a fallback.

**Key Characteristics:**
- A drafting sheet as the ground, with a 12 px ruled frame, zone letters and numbers.
- Blueprint linework multiplied onto paper, inverted and screened on the dark sheet.
- Heavy condensed Archivo display over Space Grotesk body, with JetBrains Mono for every annotation.
- One hot accent (signal orange) for state and the single call to action.
- Flat surfaces with hairline rules. Depth belongs to the 3D model and the lens alone.

## Colors

Drafting paper and graphite, one blueprint blue, and one signal orange, with a night-sheet inversion.

### Primary
- **Signal Orange** (`signal-orange`): the one hot colour. It marks active state (the sound dot, the project depth counter), the primary project CTA fill and focus outlines. On paper it is a mark or a fill, never body text.
- **Title-Block Rust** (`title-block-rust`): orange darkened for text on paper, such as the "hot" value in the title block (e.g. LINE + LENS). Use it wherever orange must be read as type on the light sheet.

### Secondary
- **Drafting Blue** (`drafting-blue`): the blueprint linework only. Drawings are multiplied onto the sheet in this blue.

### Neutral
- **Drafting Paper** (`drafting-paper`): the light sheet, and the fill for chrome cells (title block, sound toggle) so they sit on the sheet like printed boxes.
- **Graphite Ink** (`graphite-ink`): text, rules and borders on paper.
- **Night Sheet** (`night-sheet`): the paper colour in the dark theme.
- **Bone Ink** (`bone-ink`): text on the night sheet and in the project view.
- **Fog Muted** (`fog-muted`): secondary text on dark: captions, project paragraphs, mono metadata.
- **Studio Navy** (`studio-navy`) and **Void** (`void`): the project view behind the renders. Void is the base of the left-to-right scrim and the text colour on the orange CTA.

### Named Rules
**The One Hot Rule.** Signal orange marks state or the single next action. If two things on screen are orange and neither is active, one of them is wrong.

**The Rust-for-Reading Rule.** Orange text on the paper sheet uses Title-Block Rust. Signal Orange on paper is a mark, not text.

## Typography

**Display Font:** Archivo (variable 100–900), falling back to Arial Narrow
**Body Font:** Space Grotesk (300–700), falling back to system-ui
**Label/Mono Font:** JetBrains Mono
**Wordmark:** Michroma, used for the STUDIOMARK signature only

**Character:** a heavy, tightly tracked grotesk headline, like stencilled titling on a print, over a geometric body face. Every annotation is in mono with tabular numerals, as a drawing's notes would be. All fonts are self-hosted from `/fonts/home/`.

### Hierarchy
- **Display** (800, `clamp(40px, 5.5vw, 104px)`, 0.92): the hero line and the open-panel headline, which grows to `clamp(40px, 6.1vw, 112px)`. Balanced wrapping. A thin span (300, -0.045em) gives contrast inside the line.
- **Display Numeral** (800, `clamp(70px, 10vw, 170px)`, 0.8): outlined project numbers, with transparent fill and a 1.5 px stroke.
- **Headline** (800, `clamp(32px, 3.7vw, 66px)`, 0.92): section and project titles.
- **Title** (700, `clamp(17px, 1.5vw, 22px)`): list item heads in the "plus" list.
- **Body** (400, `clamp(15px, 1.25vw, 19px)`, 1.5): panel paragraphs, held to 42–44ch.
- **Label** (mono 11px, uppercase, 0.09em, tabular): nav, hints, title-block values, leader text, metadata. Title-block keys drop to 8px at 0.14em and 55% opacity.

### Named Rules
**The Drawing-Notes Rule.** Anything that annotates the model or the sheet (leaders, zone marks, title block, hints) is set in mono uppercase. Prose is never set in mono.

## Layout

There is one fixed full-viewport WebGL canvas, with fixed DOM layers above it. Scroll is a track of sections: the opening is 250 svh, each chapter is 100 svh, and Chapter 04 is 300 svh (three beats). The scroll position drives the scene; the DOM doesn't reflow with it.

- **Frame:** a ruled border inset 12 px from the viewport, with zone letters (A/B) at mid-height and numbers (1–3) along the bottom.
- **Text panels** sit on the left, at the gutter (`clamp(18px, 3.2vw, 56px)`), vertically centred, `min(46vw, 760px)` wide, with an 18 px gap. The model and drawing take the right side.
- **Fixed corners:** the sound toggle at bottom-left and the title block at bottom-right, both 12 px from the edges.
- **Project view:** text is anchored bottom-left over a left-to-right void scrim. Captions and pager sit bottom-right.
- **Below 820 px:** panels span the full width and sit at the bottom. A paper veil fades up behind the text over the lower 60%. The title block keeps two cells. The project scrim turns bottom-up. Nav drops to 9 px mono.
- **Below 280 px, without JS, or without WebGL:** the static fallback document takes over.

## Elevation & Depth

The system is flat. It has no box shadows. Depth comes from three things only:
1. the 3D model and the lens;
2. blend modes: chrome ink uses `difference`, and drawings `multiply` on paper or `screen` on night;
3. the void scrim gradient in the project view.

The single glow is a state signal. The active sound toggle gets a 3 px orange ring at 25%.

### Named Rules
**The Model-Owns-Depth Rule.** Interface surfaces never cast shadows. If something needs to feel raised, it belongs in the 3D scene, not the DOM.

## Shapes

The form language is square and ruled. Corners are 0 px everywhere today. Borders are 1 px hairlines in the current ink colour. Circles appear only as small state dots (the hint bullets, the sound toggle) and as the lens itself.

**Going forward (owner decision, 2026-12-06):** the system stays flat, but small radii are allowed on interactive controls, up to the `control-soft` token (4 px). Nothing uses it yet. Rules, frames, the title block and panels stay square.

## Components

### Buttons
- **Outline action** (hero actions): a 1 px current-colour border, 44 px minimum height, mono label. When pressed (the "Expand shaded view" toggle), it fills with ink and the text turns to paper.
- **CTA** (project view): a Signal Orange fill with Void text and a trailing arrow glyph. Used only for the single next action.
- **Primary in-panel button:** a white fill with black text, 12 px at 600 weight. On hover, the arrow gap widens from 14 to 24 px and the glyph drops 4 px, over 0.4 s on the house ease.
- **Ghost on dark:** a 40% bone hairline. On hover it fills with Bone Ink and the text turns to Void.

### Chips
- **Pill:** a square mono toggle with a 1 px border. When pressed it inverts to a white fill with black text, and its dimmed label rises to full opacity.

### Navigation
- **Top bar:** the Michroma wordmark on the left, with mono nav links and a bordered theme toggle (LIGHT/DARK) on the right. All of it is in the difference-blend layer.
- **Hover:** a 1 px underline wipes in from the left over 0.5 s.
- **Skip link:** a paper chip that slides in on focus.

### Title Block (signature)
A drawing title block fixed bottom-right: a 3×2 grid of paper cells with 1 px graphite rules. Each cell holds an 8 px key over a 500-weight value (NAME, SHEET, VIEW, GEOMETRY, GEAR RATIO, MODE). Live values update with the scroll beat, and the "hot" value is set in Title-Block Rust. It shows two cells on phones.

### Leader Annotations (signature)
SVG leaders are drawn at 1 px with non-scaling strokes, labelled in 11 px mono. The lens carries its own tag ("SHADED VIEW").

### Sound Toggle
A paper chip with a hairline border and an 8 px ring dot. When on, the dot fills Signal Orange and gets the 25% glow. On hover it inverts to ink.

## Do's and Don'ts

### Do:
- **Do** keep the model and the drawing the largest thing on screen. Panels stay within `min(46vw, 760px)`.
- **Do** set every annotation, metadata line and title-block value in JetBrains Mono uppercase with tabular numerals.
- **Do** use Title-Block Rust for orange text on paper, and Signal Orange for marks, fills and dark-theme text.
- **Do** keep chrome flat and square, with 1 px rules. A small radius (≤4 px) is allowed only on interactive controls.
- **Do** give every control a 2 px orange focus outline at 3 px offset, and keep 44 px touch targets on hero actions.
- **Do** keep text in the difference-blend chrome layer in pure white, so it inverts correctly over both paper and metal.

### Don't:
- **Don't** add box shadows to DOM surfaces. Depth belongs to the 3D scene.
- **Don't** add a second accent hue. Blue is for linework only, never for UI state.
- **Don't** set prose in mono or annotations in the body face.
- **Don't** let a text panel cover the model on desktop. On phones the paper veil carries the text instead.
