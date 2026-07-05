## 2024-05-24 - Icon Button Accessibility
**Learning:** Modal dialogues and off-canvas menus constructed in plain HTML frequently use icon-only close/toggle buttons (embedded SVGs) lacking screen reader context.
**Action:** Always add localized aria-label attributes to these buttons and aria-hidden='true' to nested SVGs to prevent redundant screen reader announcements.
