## 2024-06-27 - [Add ARIA labels to icon-only buttons]
**Learning:** This codebase frequently uses icon-only buttons for mobile menus and modals, often without aria-labels or aria-hidden on SVGs. This affects screen reader accessibility.
**Action:** When working on this app's components, I need to ensure that any button containing only an SVG has an aria-label and the nested SVG has aria-hidden="true".
