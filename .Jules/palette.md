## 2024-05-24 - Interactive Modals Missing ARIA Labels
**Learning:** Found multiple instances where critical interactive UI elements inside modals (e.g., closing buttons) and side menus lacked ARIA labels while relying on icon-only SVG graphics.
**Action:** When adding or auditing modal controls and icon-only buttons, systematically check for `aria-label` (localized in Czech) and verify that inner SVGs have `aria-hidden="true"` applied.
