# P158 展館導覽

`tour.html` is an independent museum interior guide, linked from the homepage About section. It shares the site's existing header, footer, `museum.css`, `site.css`, and `site.js`. The map has its own scoped `tour.css` and `tour.js`; no database or external rendering library is required.

## Sources and limits

- Interior arrangement: https://isrcmuseum.tcu.edu.tw/?page_id=36 (Chinese and English plans).
- Library context: https://lib.tcu.edu.tw/p/412-1007-25.php?Lang=zh-tw.
- User-provided campus export: building 圖書館, room C001, floor B1; `onPlan: false` does not supply a location polygon. C002 is separately listed as 校史館; the museum plan must not be interpreted as the entire basement.
- Exterior lift position and alignment of curved volumes: user's recollection, provisional. Dashed connection is not a surveyed passage or a confirmed accessible route.
- Heights and relative coordinates are schematic, not metres. Geographic orientation remains unverified. Rotation resets to the source drawing, not north-up.
- Zone text is explanatory, not an individual object catalogue. English and Japanese descriptions are project translations requiring museum review. Chinese/English differences in multimedia and traditional-accessory labels are retained in descriptions.
- Context image `assets/museum/exhibit.jpg` is an existing museum photograph; it is explicitly not identified as a photograph of each selected display.
- Visual approach follows the user-provided P102 SVG plan: shallow extruded shapes, different side shading, blue displays, grey facilities, orange raised selection, flat/2.5D views and quarter-turn rotation.

## Interaction and maintenance

38 selectable areas/facilities. Selection works from the map and searchable list, with a detail panel. Supports zoom, drag/pinch, keyboard selection and pan, three languages, and a responsive map-first mobile layout. All zone data is in `tour.js`; shared layout can be regenerated with `python build_layout.py`.

Validation: JavaScript syntax and DOM interaction checks passed for rendering, selection, flat/2.5D switching, four rotations, zoom/reset, all three languages, search/empty search, clear selection, keyboard panning. SVG output was visually inspected. A full browser/device layout test was unavailable in the execution environment; responsive CSS is implemented but should also be reviewed on real devices.
