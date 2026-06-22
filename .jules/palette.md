## 2026-06-22 - Accessibility improvements for icon-only buttons
**Learning:** Found several icon-only buttons lacking `aria-label` and `aria-hidden` on SVGs in `index.html`. For instance, modal close buttons and toggle buttons for menus and scratchpad. The Czech language must be used for aria labels.
**Action:** Add localized Czech `aria-label` to these buttons (e.g. "Zavřít mobilní menu", "Otevřít mobilní menu", "Zavřít přihlášení") and apply `aria-hidden="true"` to their nested SVG elements to improve screen reader experience.
