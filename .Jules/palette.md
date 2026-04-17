## 2024-04-17 - Missing ARIA Labels on Icon Buttons
**Learning:** It is a common pattern in this application to use icon-only buttons (often with SVG icons) without `aria-label` or `title` attributes. This negatively impacts accessibility for screen reader users and missing tooltips can cause confusion.
**Action:** When working on UI enhancements, proactively identify and add `aria-label` and `title` attributes to icon-only buttons across all HTML files.
