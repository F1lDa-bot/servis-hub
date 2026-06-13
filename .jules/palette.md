## 2024-05-18 - Added Aria Labels to Modal Close Buttons
**Learning:** Found multiple instances where modal "close" buttons used icon-only designs without `aria-label` or focus styles.
**Action:** Always verify that buttons containing only SVGs include an `aria-label`, have focus styles (`focus-visible:ring-2`), and hide the SVG from screen readers using `aria-hidden="true"`.
