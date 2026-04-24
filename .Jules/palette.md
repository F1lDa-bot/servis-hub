
## 2025-02-18 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** Icon-only action buttons (especially those used for modal toggles, mobile menus, and tool triggers) frequently lack localized `aria-label` and `title` attributes. Additionally, their nested `<svg>` elements are often missing `aria-hidden="true"`, causing redundant screen reader announcements.
**Action:** When adding accessibility to icon-only buttons, systematically provide both an `aria-label` and a `title` (for visual tooltips), and ensure inner icons are hidden from accessibility APIs using `aria-hidden="true"`.
