## 2024-06-03 - Icon-only buttons accessibility pattern
**Learning:** Found multiple instances of inline icon-only buttons (like pin and copy buttons) dynamically generated in JS template literals without proper aria-labels, focus states, or aria-hidden on SVGs.
**Action:** Implemented a reusable pattern for these inline buttons by consistently adding `aria-label` (in Czech), `focus-visible:ring-2 focus-visible:outline-none rounded` for keyboard navigation visibility, and `aria-hidden="true"` to the inner `<svg>` elements.
