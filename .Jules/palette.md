## 2026-04-18 - Missing Accessibility Labels on Icon-only Buttons
**Learning:** Icon-only buttons (using SVG icons) frequently lack `aria-label` or `title` attributes across the application's HTML files. The interface language is Czech, so these labels should be localized accordingly.
**Action:** Proactively check for and add `aria-label` and `title` attributes (in Czech) to any interactive element that relies solely on icons for visual communication to improve accessibility for screen readers and usability via tooltips.
