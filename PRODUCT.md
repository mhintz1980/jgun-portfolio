# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: prospective clients.** These are companies that need product visualization or mechanical design work. They come to studiomark.dev to judge whether Mark can take their product from idea to finished visuals. They should leave wanting to hire StudioMark.

Hiring managers may also visit, but the site is not written for them first.

## Product Purpose

studiomark.dev is Mark Hintz's portfolio and studio site. It presents his real CAD and engineering work as a scroll-driven 3D experience.

It succeeds when a prospective client sees enough range and finish to believe one person can handle their product end to end, and then gets in touch.

## Positioning

"In a world full of single-purpose tools, I'm a swiss army knife." (Mark, 2026-12-05)

Mark has 20+ years of mechanical design across precision tooling, tactical armaments and pump packages. His tools have moved from AutoCAD and Mechanical Desktop through Inventor and SolidWorks to 3D Studio Max, Blender and Onshape. To that he adds **project management across the whole product lifecycle**:

- concept through marketing;
- prototype through production;
- material selection through tooling limits.

He has the experience and foresight to spot problems early, wherever in that chain they would hit.

He also builds his own tools: the StudioMark render pipeline and this 3D web experience.

A neighbour who only renders, only designs, or only manages can't honestly claim the whole chain.

## Operating Context

- **The subjects are Mark's real CAD work:** the Pneumatic Torque Wrench (multi-stage planetary gearbox), the RL300/MSP acoustic pump enclosure ("Quiet Machine"), and armament assemblies (M249, AR-15, MK-18, ACR and the DMR).
- **The firearms are only the subject.** The armament work exists to show Mark's range and finish, not to promote weapons.
- **Stack and hosting:** Vite, React 19, R3F/three, GSAP ScrollTrigger and Lenis. The site deploys to Cloudflare Pages at studiomark.dev. The routes are listed in `src/shared/pages.ts`.
- **Videos come from one master edit in two cuts:** a ~30 s film with sound and baked-in type, and a silent scroll-scrub with a live DOM HUD.
- **Mark reviews by looking.** Design choices go to him as rendered frames or PNGs, never as prose alone.

## Capabilities and Constraints

- **Public naming:** say "Pneumatic Torque Wrench". Never say "Torque Gun" or PTG-HP-1000 in public copy.
- **No sensitive detail on screen:** no dimensions, GD&T, part numbers, calibers, brands or logos in any label, HUD or video type.
- **Models stay central:** type, HUD and effects serve the 3D models. The earlier HUD was rejected as too busy and distracting.
- **Armament page (`/armament/`):** it is private for now (direct link only, noindex, kept out of navigation). It will go public later, but the date and conditions are **undecided**.
- **Representative visuals** are approved for the armament videos. Mark's own models (AR-15, ACR, M249) are distinct from representative assemblies, and they should not be confused.

## Brand Commitments

- **Name:** StudioMark (studiomark.dev).
- **Logo:** the "Storm Ignition" logo ident is owner-approved. "Precision Revealed" is rejected; don't reuse it.
- **Voice:** the claim is range and lifecycle foresight, stated plainly.

## Evidence on Hand

- Real CAD models and renders in the repo (the hero GLB is synced by `npm run sync-assets`). Mark's M249 CAD is in `C:\Projects\CAD\Markimus-M249`.
- Extra work samples: `C:/Projects/work-assets/portfolio/sample work`.
- **Absent:** client testimonials, named customers, pricing and published case-study metrics. Do not invent them.

## Product Principles

1. **Show the whole chain.** Each project should show more than one discipline: design, engineering judgment, production awareness, visualization and build.
2. **The work is the proof.** Real models and real decisions come before claims. If something isn't backed by real work, leave it out.
3. **Finish is part of the claim.** Studio-quality polish is itself evidence of range, so a technically correct piece that reads as generic falls short.
4. **Foresight over features.** Where a story is told, show the problem Mark spotted early, not just the finished part.

## Accessibility & Inclusion

Reduced motion is supported across the scroll scenes and must stay supported. Information that the HUD conveys through animation must also be available as text to screen readers.
