# P158 — Send a little kindness / 把心意送到

Independent `delivery.html` experience linked from the homepage. Shared header/footer and approved site styles; scoped `delivery.css`, `delivery.js`, `delivery-core.js`. No database, tracking, audio or music. Current game scripts/styles use cache version 3.

## Scenario

Two distinct, fictional exchange teams take turns supporting an activity. Team names do not imply actual representation, an aid relationship, resource scarcity, a historical event or traditional practice. Figures, houses and equipment are generic illustrations. Ordinary water, stationery and activity materials are requested before delivery; no ritual objects, foods or cultural taboos are assigned. Misses are safely recovered. Incorrect supplies are highlighted before launching, without consuming an attempt.

## Difficulty and fairness

- Three stages, three requests each. `setup(stage, request)` selects a fixed configuration: destination distance, wind force, basket motion and aperture.
- Stage 1 uses three distinct stationary distances without wind. Stage 2 adds a low delivery window, alternating wind and moving baskets. Stage 3 adds a high window, stronger wind and smaller moving baskets.
- The visible low/high windows make launch angle consequential. A parcel must fit through the displayed opening. Failing the window ends the shot at that window with high/low feedback, before reaching the basket.
- Conditions update only after success (after the catch-settling animation), or an explicit stage/restart action. Misses retain the same configuration; moving baskets keep following their existing periodic path. Sliders retain their values, requiring re-aiming rather than silently adjusting for the player.
- The trajectory helper shows only the first 0.55 seconds of flight. It does not show a complete solution.
- First-shot defaults: 48 degrees, 42 percent power, calibrated for the first stationary delivery only. Unlimited safe retries remain available.

## Collision and presentation

The parcel centre must cross the basket opening downwards. Its rotating visual footprint (38px square) must fit within the opening, with only a 2px numerical allowance. Grazing the outside edge or overlapping the body below the rim does not score. A rim strike is identified and safely recovered at the rim rather than passing through the body first. Visible basket width scales with the same aperture parameter used in collision detection.

Caught parcels follow the basket and ease behind the front rim, with a received label and small catch response. They do not enter the recovery animation. Task conditions remain frozen during this settling animation.

SVG wind streams move in the actual force direction; speed, density and length reflect its magnitude. Persistent arrows and numeric force values supplement motion. Values are illustrative game units, not measured weather data. Pausing freezes the streams and basket; reduced motion uses static wind marks and stationary baskets, while retaining essential flight interaction.

## Controls and validation

Angle/power sliders, requested-supply buttons, trajectory toggle, launch, pause and restart. Scene keyboard: up/down angle, left/right power, Space/Enter launch. Blur/tab hiding auto-pauses. Chinese, English and Japanese use the shared language selector.

Run `node tests/delivery-core.cjs`. Checks include full-fit acceptance, rejection of rim grazing/lower-body/upward contact, timestep consistency, rim/window feedback and reachability across 45 request/phase combinations. A sampled integer grid of 25–75 degrees and 20–95 percent power has no single angle or power that solves all nine initial-phase requests. Reachable pairs exist for every request; the first request does not accept most random inputs.

`node tests/delivery-dom.cjs` requires development-only `linkedom` (`npm install --no-save --package-lock=false linkedom`). Checks all nine deliveries, stable retry conditions, condition updates after success, short trajectory, window visibility, directional wind, pause/reduced motion, supply prechecks, three languages and restart. SVG scene output was inspected. Full browser/device testing remains a separate review.

## Deferred puzzle revision

The user requested confetti on puzzle success, and negative overtime with gentle warning instead of blocking. Those changes remain deferred; this delivery-game update does not modify the puzzle.
