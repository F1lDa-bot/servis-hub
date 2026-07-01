## 2024-05-24 - Accessibility Anti-patterns
**Learning:** The application extensively uses off-canvas menus and modal dialogues with icon-only close/toggle buttons (embedded SVGs) lacking `aria-label` and `aria-hidden="true"` on the nested SVGs. Language is Czech, so labels must be localized (e.g., "Zavřít menu" instead of "Close menu").
**Action:** Always ensure any nested `<svg>` or icon elements have `aria-hidden="true"` applied, and use Czech localization for `aria-label` attributes when fixing these button accessibility issues.
