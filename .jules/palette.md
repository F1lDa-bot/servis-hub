## 2024-10-30 - Localized ARIA labels for icon-only buttons
**Learning:** Found several icon-only buttons in `index.html` (e.g., mobile menu toggles, modal close buttons) lacking accessible labels. Since the application is primarily in Czech, adding English `aria-label`s would be incorrect.
**Action:** Proactively applied localized Czech `aria-label` attributes to these buttons and added `aria-hidden="true"` to their inner `<svg>` elements to prevent redundant screen reader announcements. This should be a standard pattern for all icon-only interactive elements in this codebase.
