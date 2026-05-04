
## 2026-05-04 - Localized ARIA Labels for Icon-Only Buttons
**Learning:** This application's UI is primarily in Czech. When adding accessibility attributes to icon-only buttons (like close modals or menu toggles) that use `<svg>` icons, it is crucial to use localized Czech text (e.g., "Zavřít okno přihlášení", "Otevřít menu") rather than generic English labels. Additionally, the inner `<svg>` must have `aria-hidden="true"` to prevent redundant screen reader announcements.
**Action:** Always verify the language context of the target UI before applying accessibility text. Ensure SVGs within labeled buttons are explicitly hidden from screen readers. Combine this with `focus-visible` utility classes for keyboard accessibility.
