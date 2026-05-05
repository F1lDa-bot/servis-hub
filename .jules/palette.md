## 2024-05-18 - Init
**Learning:** Initialize journal.
**Action:** None.
## 2024-05-18 - Missing localized ARIA labels on SVG-based icon-only buttons
**Learning:** Found a pattern where several icon-only buttons (using `<svg>`) in `index.html` were missing `aria-label`, `title`, and `aria-hidden="true"` on the inner SVG, making them inaccessible to screen readers.
**Action:** Always add localized (Czech) `aria-label` and `title` attributes to icon-only `<button>` elements, and `aria-hidden="true"` to their inner `<svg>` elements to prevent redundant screen reader announcements.
