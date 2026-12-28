# P158 readability update

This is an implementation and limited verification record, not a WCAG conformance declaration.

- WCAG 2.2 SC 1.4.6 AAA target: 7:1 normal text, 4.5:1 large text. https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html
- Default body: 18 CSS px at standard browser settings. Supporting labels: at least 16.2 CSS px. WCAG itself does not prescribe a universal minimum font size.
- Shared reading settings: 100/125/150/200% relative to the default; site colours / black on white / white on black. Preferences persist locally and apply to both pages.
- Hero text uses a stable opaque navy surface, avoiding text contrast dependent on the image.
- Reflow adjustments remove fixed hero clipping and allow navigation and labels to wrap. Keyboard focus indicators and minimum control height added.
- Computed primary colour pairs: white/navy 17.21:1; white/blue 14.64:1; white/charcoal 11.51:1; secondary text/white 10.42:1; secondary text/light-grey 7.90:1; link/light-grey 8.70:1; placeholder/white 8.35:1.

Verified: JS syntax and luminance calculations for the specified colour pairs. NOT verified in this environment: rendered/computed-style coverage of every text state, 200%/400% browser zoom and reflow, screen-reader flows, and the full WCAG AAA criterion set. Browser tooling was unavailable. Further live manual and automated audits are needed before any claim of whole-site conformance.
