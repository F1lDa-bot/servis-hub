
## 2025-06-14 - Accessible Icon-Only Buttons
**Learning:** Found several icon-only buttons (close modals, toggles) throughout the application missing `aria-label` attributes and focus state indicators, rendering them invisible to screen readers and difficult to navigate via keyboard. This is a common pattern for utility buttons placed absolutely in modal corners.
**Action:** Added `aria-label` for screen reader context and `focus-visible:ring-2` (using existing Tailwind classes) to ensure keyboard navigation focus is explicitly visible. This pattern should be consistently applied to all newly added icon buttons without text content.
