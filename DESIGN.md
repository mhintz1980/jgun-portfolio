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

<!-- impeccable:design-map -->
Name: StudioMark Homepage
Colors: primary: signal-orange #f0703a; secondary: drafting-blue #1d4e89; neutral: drafting-paper #f4f1ea; primary: title-block-rust #b3410f; neutral: graphite-ink #14181d (+5 more in the sidecar)
Fonts: Archivo (display, display-numeral, headline, title); Space Grotesk (body); JetBrains Mono (label); Michroma (wordmark)
Spacing: frame-inset 12px, gutter clamp(18px, 3.2vw, 56px), stack-tight 10px, stack 18px
Radius: none 0px, control-soft 4px
North Star: "The Live Drawing Sheet"
Rules:
- The One Hot Rule. Signal orange marks state or the single next action.
- The Rust-for-Reading Rule. Orange text on the paper sheet uses Title-Block Rust.
- The Drawing-Notes Rule. Anything that annotates the model or the sheet (leaders, zone marks, title block, hints) is set in mono uppercase.
- The Model-Owns-Depth Rule. Interface surfaces never cast shadows.
Don't:
- Don't add box shadows to DOM surfaces.
- Don't add a second accent hue.
- Don't set prose in mono or annotations in the body face.
- Don't let a text panel cover the model on desktop.
Do:
- Do keep the model and the drawing the largest thing on screen.
- Do set every annotation, metadata line and title-block value in JetBrains Mono uppercase with tabular numerals.
- Do use Title-Block Rust for orange text on paper, and Signal Orange for marks, fills and dark-theme text.
- Do keep chrome flat and square, with 1 px rules. A small radius (≤4 px) is allowed only on interactive controls.
- Do give every control a 2 px orange focus outline at 3 px offset, and keep 44 px touch targets on hero actions.
- Do keep text in the difference-blend chrome layer in pure white, so it inverts correctly over both paper and metal.
Scope: live /home/ only. Source is proto/merged/index.html; src/home/ is the older export, not the live surface.
Map: proto/merged/index.html
Full: .impeccable/design-full.md (read a section when you need its detail)
