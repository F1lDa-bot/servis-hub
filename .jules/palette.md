## 2024-05-09 - Icon-Only Button Accessibility
**Learning:** Many icon-only modal closing buttons and navigation toggles throughout the app lack accessibility properties, impacting keyboard-navigating and screen-reader users, and these labels need to be appropriately localized (e.g., Czech language).
**Action:** Proactively adding `aria-label` or `title` to the buttons and `aria-hidden="true"` to their inner SVG element across modal UI components.
