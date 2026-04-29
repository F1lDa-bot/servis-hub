## 2024-05-24 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** Icon-only buttons (often using SVG icons) frequently lack `aria-label` or `title` attributes across the application's HTML files. The `<svg>` elements inside also usually lack `aria-hidden="true"`. The interface language is Czech, so all accessibility texts must be localized in Czech.
**Action:** Proactively add these localized Czech labels (e.g., `aria-label="Zavřít menu"`) and `aria-hidden="true"` to inner SVGs during UX enhancements to improve accessibility for screen readers.
