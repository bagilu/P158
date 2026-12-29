# P158 — Send a little kindness / 把心意送到

Standalone `delivery.html` linked from the homepage. Shared museum header/footer, with scoped `delivery.css`, `delivery.js`, `delivery-core.js`. Current asset cache version: 4. No database, tracking, sound or music.

## Current rule: ten parcels, three successful deliveries

There is one generic exchange-supply parcel and no item-type selection. Each launch consumes one of a single, game-wide stock of ten. Three successful deliveries win immediately. If all ten are used with fewer than three delivered, the game ends after the last parcel's result animation. The tenth parcel can still provide the third successful delivery. There is no refill between successful deliveries.

`newSession`, `beginDelivery` and `finishDelivery` in the pure core enforce stock, pending-flight guards, outcome history and terminal state. Duplicate launch/landing callbacks do not spend or score twice. Stock is reserved at launch; outcome is recorded on landing. Success takes priority over exhaustion when the last parcel lands.

Successful parcels settle behind the basket's front rim. Misses, rim strikes and failed delivery-window crossings visibly shatter into generic box fragments. No missed material is returned. Reduced motion uses static fragments; pause freezes the game and effects. People and animals remain unharmed.

## Tasks and physics

The three deliveries progress through direct aiming, a low delivery window, and a high window, while teams reverse sender/receiver roles. New games cycle among three preset routes drawn from the existing nine configurations. Distance, wind and opening change after successful catch animation; misses keep the same configuration so players can adjust. Periodic basket motion continues until paused. There is no intermediate stage/refill dialog.

The prior strict collision balance is retained: the parcel must descend through the rim plane and its rotating footprint must fit in the opening, with a 2px numerical allowance. Rim/body grazing does not score. Basket width and the collision aperture share the same parameter. Window failures are resolved at the window with high/low feedback. The trajectory helper shows only the first 0.55 seconds.

SVG wind streams retain direction and magnitude cues, supplementing sidebar arrow/force text. Values are illustrative game units, not weather measurements. Reduced motion fixes basket positions and wind marks while retaining flight interaction.

## Layout

Desktop: all persistent information is in the left sidebar — partners, request, stock ledger, score, wind, task conditions, status, pause/restart and scenario notes. The right column contains the large title immediately followed by the SVG game scene. Angle, power and the launch button occupy one horizontal row directly beneath the scene. No metric/request cards interrupt the title-to-scene sequence.

The sidebar scrolls independently on desktop. Mobile uses a collapsible mission panel with remaining/success counters in its summary; the aiming bar stays in a single row. Shared header, logo, homepage hero and unrelated games are unchanged.

## Scenario

The exchange teams are fictional and do not represent actual villages or entire peoples. Naming does not imply resource scarcity, history, traditional technique or an actual aid relationship. Figures, houses and devices are generic illustrations, with no imitation of specific dress or rituals. The breakage effect concerns only game parcels.

## Verification

`node tests/delivery-core.cjs` checks the existing precise collision/trajectory cases and reachability across 45 configuration/phase combinations. Stock tests cover early three-hit victory, exhaustion loss, duplicate callbacks and third success on the tenth parcel.

`node tests/delivery-dom.cjs` requires development-only `linkedom` (`npm install --no-save --package-lock=false linkedom`). It checks sidebar placement, title/scene/control order, one parcel type, visible fragments and pause, seven losses then three catches (last-shot victory), ten misses (loss), early victory, three languages, inventory reset, team selection and mobile-panel state. Full browser/device layout testing is a separate review.

## Deferred puzzle revision

The user requested confetti on puzzle success and nonblocking negative overtime with a gentle warning. Those changes remain deferred and are not included here.
