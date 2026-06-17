## 2024-05-24 - Accessibility: Missing ARIA labels on icon-only buttons
**Learning:** Found several icon-only buttons in `index.html` (e.g. mobile menu, modal close buttons, scratchpad toggle) that lack `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always add descriptive `aria-label` attributes to icon-only buttons in Czech (since the UI is in Czech) to ensure accessibility.
