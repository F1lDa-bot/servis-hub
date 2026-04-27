## 2024-05-24 - Accessibility for Icon-only buttons
**Learning:** Across the application (`index.html` specifically), icon-only buttons (`<button>` with an inner `<svg>`) frequently lack accessibility labels. This causes screen readers to either read nothing or attempt to read the raw SVG data.
**Action:** Always verify if an icon-only button requires an `aria-label` attribute on the button itself. Additionally, the inner `<svg>` element should have `aria-hidden="true"` so that the screen reader ignores the decorative element and only announces the meaningful label provided by the button.
