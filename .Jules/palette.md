
## 2026-05-28 - Icon-only buttons accessibility pattern
**Learning:** Found a recurring pattern of icon-only buttons (like modals, menus, and item pinning toggles) missing `aria-label` attributes and proper focus states, making them invisible or unclear to screen reader and keyboard users. SVGs inside these buttons were also exposed to screen readers.
**Action:** When adding accessibility to icon-only buttons, systematically add `aria-label` to the `<button>`, hide the inner `<svg>` with `aria-hidden="true"`, and enhance keyboard visibility by adding `focus-visible:ring-2` (or equivalent focus ring classes) specifically tailored to the element's existing color scheme.
