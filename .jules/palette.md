## 2024-05-24 - Missing ARIA Labels on Icon-Only Modal Buttons
**Learning:** The application's UI extensively uses modal dialogues and off-canvas menus constructed in plain HTML with icon-only close/toggle buttons (embedded SVGs) that lack accessible labels.
**Action:** Always add explicit `aria-label` attributes (localized in Czech) to icon-only buttons and `aria-hidden="true"` to their nested SVGs to ensure screen readers can navigate modals properly.
