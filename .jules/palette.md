## 2024-05-18 - Missing ARIA Labels on Icon-Only Modal Close Buttons
**Learning:** The application UI frequently uses modal dialogues and off-canvas menus constructed in plain HTML, establishing an app-wide anti-pattern of icon-only close or toggle buttons lacking explicit ARIA labels and nested SVGs missing aria-hidden="true".
**Action:** Always ensure any icon-only modal close buttons receive localized aria-label attributes (e.g., in Czech) and their child SVGs receive aria-hidden="true" to prevent redundant screen reader announcements.
