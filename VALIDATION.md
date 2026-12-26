# Validation

Headless Chromium on this cloud environment, 28 October 2026. Desktop viewport 1440 × 1000 and mobile layout viewport 390 × 844. Measurements are observations on this machine, not a guarantee for other devices.

The same browser executable measured original V1.3 and the PWA with 6-needle × 4-feeder and maximum 24-needle × 32-feeder repeats, all-knit, all-tuck, all-miss and mixed patterns.

| Measurement | V1.3 | PWA |
| --- | --- | --- |
| Repeat update: UI ready | 173–1012 ms (synchronous render) | 6–72 ms (preview continues in worker) |
| Preview complete | 173–1012 ms | 140–905 ms |
| Burst of 20 magnifier pointer events | 26–43 ms | 0.8–5.8 ms |

Worker rendering primarily removes work from the UI thread; it does not eliminate the cost of procedural texture generation. Updating a maximum-size editor still creates 768 cell buttons and can exceed a frame budget. Original output geometry is retained. Physical fabric accuracy has not been validated.

Browser tests cover service-worker control and offline reload, PNG icon sizes and manifest, example JSON import, K/T/M painting, Undo, keyboard navigation, complete-sequence track grouping, all three rendered views, PNG export, JSON download/reimport, autosave recovery, no page errors, and mobile document width. Additional checks cover synchronous renderer fallback, corrupt browser-storage preservation, shrink confirmation/Undo and playback.

Not validated: native installation on iOS/Android, private hosting gateways, a deployed HTTPS origin, and speed on physical mobile devices. No public site has been deployed.


## V1.5 garment and renderer repair

Replaced the feeder playback/statistics panels with a stitch-textured T-shirt or sweater illustration, with front/back selection and PNG export. Kept the never-knit warning near the garment, and feeder highlighting in the loop controls.

The old preview bridge had an unguarded Worker constructor and no timeout. Tests now simulate a constructor exception, worker runtime failure, and a worker that never replies. Each recovers to calculated Canvas output; tests verify nonuniform image pixels and subsequent garment updates. These reproduce failure classes, not a diagnosis captured on the user's actual phone.

The renderer draws a single repeat and tiles it across fabric and garment views, with a shared per-face cache. At the same tested repeat sizes and K/T/M/mixed patterns, local Chromium measured 36–51 ms for 6 × 4 previews and 108–194 ms for 24 × 32 previews, including the garment. UI updates measured 5–69 ms. Previous PWA preview completion was 140–905 ms without a garment. These are machine-specific observations, not physical-device performance guarantees.

22 browser checks passed, including garment texture changes after editing, garment shape/back switching, garment PNG export, removal of old panels, all worker failure recovery paths, latest queued design matching the garment texture, offline reload and saved-design recovery. Both worker and main-thread fallback still draw the procedural stitch model. No actual Android/iOS device or live Vercel deployment was verified. Offline shell cache bumped from v2 to v3; users with the older copy must accept the update.


## V1.6 full-repeat navigation and appearance

Existing 22 PWA/rendering checks passed after the changes. A separate mobile-emulation test at 390 × 844 verifies 12-feeder × 8-needle and 32-feeder × 24-needle repeats: fit has no horizontal/vertical inner overflow, expanded view opens/closes, both scroll axes move in large-cell mode, Move does not paint, and the bottom-right cell can be painted. Tests use Chromium touch/mobile emulation, not a physical phone. The full editor hides unrelated controls. The shell cache is v4. Appearance improvements are documented in RESEARCH.md; no physical fabric accuracy claim is made.


## V1.7 reference study

The reference image guided face-loop and back-crown appearance, with centreline-following fiber strands. Verified calculated front/back output by visual inspection and reran the 22 PWA checks. The supplied reference is not treated as a verified stitch chart or physical density measurement. Cache version is v5.

## V2.0 automatic structure

Verified 31 October 2026 with Node 24.19.0, Playwright 1.62.1 and headless Chromium 154 on the cloud development machine. All ten runnable suites in README.md passed: defaults, jersey, tuck, piqué, colour order, shared textures, browser HTML, structures integration, PWA and editor. The PWA suite reports 22 checks; the HTML suite includes automatic structure, piqué reference and fallback checks.

Old false geometry flags were exercised through both JSON import and initial autosave restoration. Worker and forced main-thread fallback checks cover jersey, K/T and piqué on both faces, relief and feeder-colour changes, painting/Undo, unchanged needle-track arrangement and cam table, JSON, machine-track selection, reload and both PNG exports. Miss-containing patterns keep M and do not enter the improved tuck renderer. Shared-texture tests confirm that swatch and garment consume the identical face texture; exact-motif tiling preserves geometry and distinct feeder colours. Measured 3.0 mm jersey and 2.7 mm mean piqué path constraints hold across relief 0–1.

At a 390px viewport with 32×24 exact-repeat designs, the final run observed UI update times of 38–41 ms and completed jersey/tuck/piqué previews in 201/208/332 ms. Animation frames continued during worker rendering; no worker timeout or horizontal page overflow occurred. These figures measure this cloud machine with mobile layout emulation, not a physical phone or a worst-case arbitrary motif. Main-thread fallback can pause while rendering. Native installation, real-device performance and physical fabric accuracy remain unverified. Screenshots and per-run JSON are generated by tests/structures.cjs outside the checkout.


## V2.1 live pattern checker

The live checker is an advisory layer over the existing K/T/M pattern array. It reviews each needle's cyclic feeder sequence for a missing Knit action, consecutive held-loop actions, and the number of distinct complete action signatures compared with the selected track limit. It does not rewrite the design or certify machine compatibility. Verify the checker with all-knit, all-tuck, all-miss, mixed K/T/M, cyclic-boundary runs, track-limit changes, Undo, resize, JSON import and reload. No V2.1 browser test run is claimed in this change description.
