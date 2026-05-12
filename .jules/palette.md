## 2024-05-24 - Accessibility of Icon-Only Buttons
**Learning:** Found multiple instances of icon-only buttons (close/dismiss buttons with SVG icons) lacking an `aria-label` in modals and sidebars (`#close-mobile-menu`, `#close-login-button`, etc.), which is detrimental to screen reader users in the Czech-localized interface.
**Action:** When adding close or dismiss buttons with icons, always remember to add the localized `aria-label` (e.g., `aria-label="Zavřít menu"`) to improve accessibility.
