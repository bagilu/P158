# P158 — Piece together a cultural story

Standalone `puzzle.html`, linked from the homepage Interactive learning section. Uses existing shared header/footer, logo and site styles, plus scoped `puzzle.css`, `puzzle.js`, `puzzle-data.js`, and pure `puzzle-core.js` rules. No database or music.

## Content

Six existing assets: Thao, Kanakanavu, Kavalan, Tao and Bunun student flag concepts, plus `assets/museum/gallery.jpg` from the museum official website's visit material. Concepts are explicitly labelled as student assignment demonstrations, not official flags. Community review is pending. Per-image learning text and source links are included; the Bunun lines are not described as evidence of a fixed eight-part musical structure. The photo links onward to `tour.html`; flag concepts link to `flags.html`.

## Play

- 4×4 and 8×8 only; no 16×16.
- Two-tile swap by click, keyboard or pointer drag, without tile rotation.
- Free elapsed-time mode or countdown with selectable 2/3/5/10/15-minute limits. Selecting 8×8 defaults to at least ten minutes. Limits are adjustable initial settings, not empirically calibrated difficulty claims.
- Monotonic clock excludes pauses; losing window focus or hiding the page auto-pauses. At zero, play and selected tiles continue uninterrupted. The signed countdown becomes negative. A 3.5-second background/border pulse and persistent status text mark overtime; reduced motion uses a static reminder. Overtime completion is labelled separately from finishing before the deadline.
- Original-image reference and optional tile numbers. Exact duplicate tiles are grouped by rasterised pixel content; group-equivalent placements count as correct. Near-identical but unequal tiles can still require the number hint.
- Settings changes reset to the ready screen. Image-load tokens prevent outdated asynchronous requests from replacing the active image; failure exposes retry.
- Completed puzzle reveals its learning text, attribution/source and next link, with a 3.2-second noninteractive canvas confetti celebration. Reduced motion skips confetti. Restart, settings changes and page hiding cancel the animation.

## Validation

`tests/puzzle-core.cjs`: duplicate-content completion, valid exchanges, 200 shuffled boards guaranteed unsolved, clock pause/resume/expiry/reset.

`tests/puzzle-dom.cjs`: DOM-level ready/start/swap-to-completion, six choices, both grid sizes, story reveal, zero crossing and negative countdown, preserved selection/enabled board, pause exclusion, overtime completion/frozen final time, confetti cleanup/reduced-motion suppression, three languages, photo guide link and number hints. Image/canvas calls are mocked in this check; image loading, canvas rasterisation and pointer behaviour still warrant real-browser review. Static checks verify unique IDs, local asset references and JavaScript syntax. Full browser screenshots were unavailable in the execution environment.

Run core checks from the repository root: `node tests/puzzle-core.cjs`. For DOM checks, install development-only `linkedom` (`npm install --no-save --package-lock=false linkedom`), then run `node tests/puzzle-dom.cjs`. These packages are not required by the published static page.

## Viewport layout
Desktop uses a viewport-height two-column layout: independently scrollable left sidebar with all controls, timer, instructions and story, and a right image-only board fitted to width and available height without cropping. Header height is measured with ResizeObserver. Below 901px, settings collapse initially and controls remain visible above the board. DOM checks assert control placement; real-browser viewport review remains recommended.
