## 2024-06-21 - [Icon Button Accessibility]
**Learning:** Found multiple icon-only buttons lacking accessible names, which prevents screen readers from announcing their purpose. Added aria-labels to mobile menu, login, bug modal, construction, settings, and scratchpad toggles, and hide SVGs.
**Action:** When adding or fixing icon-only buttons, always ensure `aria-label` is set appropriately and nest `<svg aria-hidden="true">` to improve a11y without redundancy.
