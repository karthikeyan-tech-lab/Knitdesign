# Knit Loop Studio PWA

An installable, offline knit design editor with live garment previews, based on the supplied V1.3 source. Paint Knit / Tuck / Miss repeats, group needle action sequences into cam tracks, and inspect calculated fabric, yarn-detail and loop views.

## Run

No application dependencies or build step are needed. From this repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://localhost:8000`. Offline installation needs HTTPS in production; localhost works for development. Use the Install app button when your browser offers installation. On iPhone/iPad, open in Safari and use Share → Add to Home Screen. Actual native installation has not been tested on mobile devices.

After the first successful online load, the app works offline. Designs autosave to this browser and origin; use **Save design** for portable JSON backups. An installed app is not a cloud backup. Import older valid JSON designs with **Load saved design**. Arrow keys navigate cells; K/T/M paint the focused cell; Enter/Space use the selected brush. Shrinking a repeat asks for confirmation; Undo can restore its stitches during the session.

## Architecture

- `dist/app.js`: state, editor, validation, cam grouping and debounced persistence.
- `dist/renderer.js`: procedural Canvas fabric and loop geometry, tiled repeat textures shared by fabric and garment previews. T-shirt and crewneck sweater illustrations update with stitches, yarn colours, thickness and spacing; front/back views and garment PNG export are available.
- `dist/preview.js` and `dist/render-worker.js`: worker rendering with one active render and one latest pending state; synchronous fallback on unsupported browsers, worker startup/runtime failures and five-second timeouts. No static fabric images replace computed previews.
- `dist/manifest.webmanifest`, `dist/sw.js`, `dist/pwa.js`: installation, versioned offline shell, network status and explicit update activation. Bump the cache version in `sw.js` for each release. Update saves the current design before reloading.
- `SOURCE_README.md`, `TECHNICAL_NOTES.md`, `CODEX_HANDOFF.md`, `SOURCE_MANIFEST.json`: original archive context. The source manifest hashes refer to the imported V1.3 files, not the modified PWA.

UI updates use animation frames; pointer motion no longer rebuilds statistics; autosave waits 250 ms and flushes when the page hides. Canvas exports wait for the latest rendering job. Browsers without worker Canvas support keep the calculated renderer but may pause during expensive rendering. Fabric textures draw one repeat then tile it; pointer updates reuse textures, and garment renders run only when their inputs change. Loop detail shows up to 48 feeder passes. The previous feeder playback and statistics panels were replaced by the garment preview.

## User experience modes

The workspace offers two levels of detail without changing the knitting engine or saved-design format:

- **Simple:** a focused editor for getting started, with sample repeats and a short Knit / Tuck / Miss learning guide.
- **Professional:** reveals cam-track and technical reference panels for experienced users.
- **Design / Preview / Learn:** workspace navigation for moving between editing, fabric output and basic stitch explanations.

The welcome panel includes Plain jersey, Tuck, Single-tuck piqué and Miss starting examples. The selected workspace mode and welcome-panel preference are stored separately from the design data on the current browser.

The experience layer is loaded from `dist/experience.js` and `dist/experience.css`. Both are included in the service-worker shell so the navigation and learning panel are available offline after the updated shell has installed. The service-worker cache version must be bumped when shipping future shell changes.

## Validate

With the local server running and Node.js, Playwright and Chromium available:

```sh
node tests/pwa.cjs
```

Set `CHROMIUM_PATH` if Chromium is elsewhere. The test uses Playwright from the development environment; it is not an application runtime dependency. See [VALIDATION.md](VALIDATION.md) for measurements and coverage.

For existing installed copies, reopen the app online and choose **Update app** when it appears. Version V2.0 is shown in the header. This activates the new offline cache without clearing saved designs.

## Deploy and access

Deploy the contents of `dist/` to an HTTPS static host. No build command or API key is required; publish directory is `dist`. Relative URLs support deployment under a subdirectory. Serve `sw.js` with revalidation (`Cache-Control: no-cache`), JavaScript MIME type, and no redirect to a login HTML page.

### Vercel

The root `vercel.json` configures this as a static site and serves `dist/`. Import `karthikeyan-tech-lab/Knitdesign`, use repository root as the Root Directory (leave it empty), and select `main` as the production branch. No framework, install command, or build command is required. Keep existing access protection settings. Redeploy after applying this configuration. Under Settings → Domains, verify `knitdesign.vercel.app` belongs to this project and points to its production deployment. A Vercel 404 can also mean the domain has no active deployment; that requires checking the project, beyond the files in this repository.

Choose access before deploying: public static hosting (such as GitHub Pages) makes the app available to visitors; private hosting needs an authentication gateway/access controls configured by the host. This source has no sign-in or server-side authorization. Offline cached copies remain usable on a device after online access is revoked. For confidential designs, use trusted devices and an appropriate private-host policy. No deployment or changes to the existing private site have been made.

The fabric views are approximate illustrations, not physical simulation or verified machine instructions. Cam grouping compares complete needle sequences; it does not certify knitting safety or machine compatibility.


## Full repeat editor (V1.6)

**Fit repeat** starts enabled: all feeders and needles are visible without an inner scroll box. Choose **Full design** to open a focused editor, hiding unrelated controls. **Move** enables touch swiping or mouse dragging without changing stitches. Disable Fit repeat for larger cells, then use Move or the four arrow buttons to reach other cells. Choose **Paint** to resume editing. Escape or Close full design returns to the studio. Compact cells prioritize seeing the whole repeat; use larger cells for precise touch edits.

Run `node tests/editor.cjs` alongside the existing PWA suite to verify mobile 12×8 and 32×24 repeats. See [RESEARCH.md](RESEARCH.md) for references, appearance improvements and limits.

V1.7 refines the face-loop legs, back crowns and curved yarn strand detail using the supplied visual reference. It keeps your stitch design and yarn settings unchanged.


## Automatic fabric structure (V2.0)

Fabric swatch and garment views automatically share procedural jersey yarn geometry for all-knit repeats and tuck geometry for K/T repeats where every needle knits. Both faces, feeder colours and surface relief use the same cached face textures. There are no geometry switches; legacy false preferences are ignored without changing stitches, needle order or derived cam tracks. Machine-track selection is now retained in JSON and autosave as well.

The plain-jersey reference is finished 30 Ne cotton, 24G, 30 WPI × 42 CPI and 3.0 mm yarn per needle. Matching single-tuck piqué uses 35 WPI × 50 CPI and a fitted 2.7 mm mean path over F1 K/K, F2 K/T, F3 K/K, F4 T/K. Exact tiling and cyclic phase shifts also match. Other supported K/T repeats use an uncalibrated scale. These are fitted visualizations, not validated physical simulations. Miss-containing and unreleased-loop designs retain the existing rendering; miss is never substituted with tuck.

With the server above running, validate with:

```sh
node tests/defaults.cjs
node tests/jersey.cjs
node tests/tuck.cjs
node tests/pique.cjs
node tests/colour-order.cjs
node tests/shared-texture.cjs
node tests/browser.cjs
node tests/structures.cjs
node tests/pwa.cjs
node tests/editor.cjs
```

`structures.cjs` covers legacy JSON, both faces, colour/relief/stitch updates, cam preservation, PNG exports, autosave, worker/fallback rendering and maximum-size mobile-layout timing. It prints its temporary screenshot directory. Set `KNIT_ARTIFACTS` to choose another output directory and `KNIT_BASE_URL` to verify the same workflow against a deployed origin. Mobile checks use emulation on the development machine; physical-device performance and native installation remain unverified.


## Live pattern checker

The editor includes an advisory checker that updates when the stitch repeat changes. It flags needles that never knit within the repeat, consecutive held-loop (tuck/miss) sequences that deserve review, and distinct needle action tracks above the selected track limit. It does not alter stitches, cam grouping, autosave or the JSON format. These are screening prompts, not machine validation: sinkers, cam mechanics, take-down, yarn tension and safe machine-specific limits still require technical review and sampling. The checker is included in the V2.1 offline shell (cache v17).
