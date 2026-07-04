## 2026-07-04 - Missing ARIA Labels on Icon Buttons
**Learning:** The application uses several icon-only SVG buttons (like pin buttons and copy buttons) across different files without ARIA labels or aria-hidden on SVGs, impacting accessibility. These must be localized in Czech (e.g., 'Odepnout/Připnout nastálo' or 'Kopírovat').
**Action:** Add localized aria-labels to the buttons and aria-hidden='true' to nested SVGs to ensure screen readers announce them properly.
