## 2026-07-02 - Missing ARIA labels on modal buttons
**Learning:** The application's UI extensively uses modal dialogues and off-canvas menus constructed in plain HTML, which frequently contain icon-only close or toggle buttons (using embedded SVGs) lacking explicit aria-label attributes.
**Action:** When working on similar vanilla HTML modals in this project, proactively check for and add aria-label attributes and aria-hidden='true' on the nested SVGs.
