## 2024-06-26 - Czech Localization for ARIA labels
**Learning:** The application's UI relies heavily on the Czech language (e.g. "VÍTEJTE V HUBU", "PŘIHLÁSIT SE"). When adding accessibility properties like `aria-label` or new visible text strings, they must be properly localized in Czech (e.g., using 'Zavřít menu' instead of 'Close menu').
**Action:** Always check the surrounding UI text for language context before adding hardcoded English strings to ARIA labels or content.

## 2024-06-26 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The application's UI extensively uses off-canvas menus and modal dialogues constructed in plain HTML. These frequently contain icon-only close or toggle buttons (using embedded SVGs) that lack explicit `aria-label` attributes and `aria-hidden="true"` on the nested SVGs for accessibility.
**Action:** When working on UI components containing SVG icons acting as buttons, explicitly check for and add `aria-label` on the parent button and `aria-hidden="true"` on the SVG to prevent screen readers from redundantly attempting to announce the graphical content.
