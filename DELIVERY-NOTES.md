# P158 — Rescue supply challenge / 把心意送到

Standalone `delivery.html`, linked from the homepage. Shared museum header/footer and scoped game files. Asset cache version 5. No database, tracking, audio, music or leaderboard.

## Roles and portrayal

One player choice: a fictional Indigenous rescue team (e.g. 阿美族救難隊 / Amis Rescue Team). The selected team remains the sender for the entire game. The right side is an international receiving point with three generic people of different skin tones; appearance is not labelled with race categories or used by the mechanics/scoring. The rescue figure has neutral high-visibility clothing and a helmet, with no real organisation emblem or imitation of specific traditional dress.

This is a fictional international rescue exercise, not a record of an actual rescue, historical event or representative organisation. Figures, houses and supplies are generic illustrations. No people or animals are harmed.

## Ten supplies, three deliveries, and time

One generic parcel, ten available for the whole game, and three successful deliveries to win. Exhausting ten with fewer than three ends the game. A third successful delivery on the tenth parcel wins. Misses visibly break; no recovery/refill. Duplicate launch/landing callbacks cannot consume or score twice.

The initial ready screen has a Start rescue action. Timing begins only when starting, not during reading or team selection. ActiveClock uses a monotonic clock, excludes manual/automatic pause and tab hiding, and stops on the final landing result before decorative animation. Restart/team selection resets to a stopped ready state. The sidebar shows active time and current score; terminal results freeze and show a full breakdown.

## Scoring

The pure `score(session, elapsedMs)` function returns:

- Delivery points: 3,000 per successful parcel.
- Completion bonus: 6,000 for all three deliveries.
- Time bonus: `floor(1500 * (delivered / 3) / (1 + activeSeconds / 90))`.
- Breakage penalty: `40 * broken * (broken + 1) / 2` (first −40, second −80, etc.).
- Total: the sum above, with a minimum of zero.

Zero deliveries get no speed bonus. At 90 active seconds, one delivered/nine broken scores 1,450; two delivered/eight broken scores 5,060; three delivered/seven broken scores 14,630. Completing all three strongly outweighs speed alone; partial rescue still retains meaningful points. Team identity does not enter the scoring formula. Changing the selected rescue team resets the game without advancing the route preset.

## Gameplay and layout retained

Direct, low-window and high-window targets, varying distances and wind, and moving baskets remain. Routes cycle among the existing presets on a new game. Conditions change after a successful catch animation; misses retain the same configuration. Strict descending full-footprint fit in the basket opening is unchanged, with a 2px allowance. Rim/window failures resolve at the obstacle and shatter. The trajectory shows only the first 0.55 seconds.

Desktop information remains in the left scrolling sidebar, now including the single rescue selector, timer, score and scoring rules. The right column remains title → SVG scene → one horizontal angle/power/launch bar. Mobile has a collapsible mission panel with stock/delivery counters. Dynamic wind, reduced-motion options, keyboard controls, pause, three languages and safe fragment effects remain.

## Validation

`node tests/delivery-core.cjs` covers trajectory/collision reachability, ten-supply state boundaries, last-shot victory, duplicate-event guards, delivery-heavy/partial scoring, time bonus, increasing damage penalties, zero floor and active-clock pause/reset.

`node tests/delivery-dom.cjs` requires development-only `linkedom` (`npm install --no-save --package-lock=false linkedom`). It checks one selector, recipient diversity, sidebar score/timer placement, untimed ready screen, start/pause/frozen result time, last-shot win, score breakdown, partial rescue points, all-miss zero, three languages and resets. SVG scene output was inspected. Full browser/device review remains separate from these checks.

## Puzzle follow-up

The later puzzle update implements success confetti and negative nonblocking overtime with a slow reminder and reduced-motion support. See PUZZLE-NOTES.md. Rescue game runtime is unchanged.
