# P158 — Send a little kindness / 把心意送到

Independent `delivery.html` experience, linked from the homepage Interactive learning cards. Shares the approved header/footer and site styles. New files: `delivery.css`, `delivery.js`, `delivery-core.js`. No database, tracking, audio or music.

## Scenario and portrayal

Players choose two distinct fictional exchange teams using the same 17 people names discussed in the project. No claim is made that these are actual representatives, that a people lacks resources, or that the scenario records a historical event or traditional technique. Teams reverse sender/receiver roles after stage one; both give and receive. Stage three returns to the first sender to finish the joint activity.

Ordinary water, stationery and activity materials are requested before delivery. No ritual objects or food traditions are assigned. The neutral vector figures, houses and delivery apparatus do not imitate specific clothing, architecture or rituals. No people or animals are targets. Missed or unrequested supplies return via a recovery animation.

## Mechanics

- Angle 25–75 degrees, power 20–95 percent. Slider, button and keyboard controls. Mobile launch scrolls the scene into view.
- Stage 1: stationary basket, no wind. Stage 2: headwind and a moving basket. Stage 3: tailwind and a wider moving range. Three distinct requests per stage, nine successful deliveries in total.
- Swept collision at the basket opening on downward flight. The displayed trajectory is the flight path, not a guarantee against target movement. Physics units are illustrative, not geographic measurements.
- The supplied first-shot defaults are calibrated to succeed at the stationary basket. Unlimited safe retries and optional trajectory guide support learning.
- Fixed short simulation steps, elapsed frame time capped after stalls, automatic pause on blur or tab hiding. Pausing freezes both parcel and basket. Restart and team changes reset the scenario.
- Reduced-motion preference keeps the basket stationary and removes decorative confetti. Motion needed for projectile interaction remains.
- Chinese, English and Japanese labels use the shared site language control. No claim is made that community terminology has been formally reviewed.

## Verification

`node tests/delivery-core.cjs`: initial hit, safe misses, swept collision with several timesteps, wind direction and attainable targets across all stages and several phases.

`node tests/delivery-dom.cjs`: requires development-only `linkedom` (install with `npm install --no-save --package-lock=false linkedom`). Tests visible SVG parcel state, wrong-resource recovery, pause, nine successful deliveries across all stages, three languages, restart and distinct-team selection. SVG scene output was inspected. Full browser screenshots and device testing were not available in the execution environment.

## Deferred puzzle updates (not included in this change)

The user requested these for a later puzzle revision: confetti on success; countdown continues below zero without stopping play, with a gentle warning that respects reduced-motion preferences. Existing puzzle behaviour remains unchanged in this delivery-game commit.
