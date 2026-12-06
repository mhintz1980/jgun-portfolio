# Homepage Phase 1 release preparation — 2026-12-06

The homepage overlay combines Phase 1 navigation, focus, reveal control and static fallbacks from `0d4eb16` with current main `f13ea014`, including the production footer, reticle contrast/reveal changes (`7ea9136a`) and public-copy correction (`e8b17cda`). The Phase 1 phone review preceded this merge; final merged visual acceptance and real-device screen-reader testing remain open.

The preceding production Pages deployment is `7888d033-9d35-4d63-bb47-f9cffd470ca4` (rollback). Its preserved upload, based on `d2a820dd81666e231488ac053601fbc8e5d9f97b`, was compared with eight live critical routes/assets and all matched. The new upload was copied from that bundle; only `home/index.html`, `home/main.js`, and new `home/static.html` differ. All other 3,075 files are byte-identical. The upload retains production metadata substitutions for the homepage.

Pre-release checks: `npm run check` passed 1,575 tests and Station 2; `npm run build` passed (large-chunk warnings); `verify-launch-dist.mjs` passed 3,078 files, 53 required files, zero restricted model references or raw armament 3D files, all files <= 24 MiB. Staged desktop 1280 and phone-width 390 checks passed with normal and reduced motion for navigation, project open/close focus, current footer, reticle toggle, and no-JavaScript/blocked-module fallback. Independent review found a reticle duplicate-label mismatch, fixed and verified in both motion modes. No final 60 fps or screen-reader acceptance is claimed.

This record describes preparation, not a claim that production was deployed; see the deployment record for the resulting Pages ID and live checks.
