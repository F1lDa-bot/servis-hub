
## 2024-05-24 - Navigation & Login Icon Buttons Accessibility
**Learning:** The Neo-Brutalism design system heavily utilizes icon-only buttons (like mobile menu toggles and login close buttons) without text labels or screen reader context. Tailwind `focus-visible` classes are effective for adding accessible keyboard navigation without disrupting mouse-click aesthetics.
**Action:** When adding or auditing icon-only buttons, always explicitly add an `aria-label` to the parent button in Czech (e.g., "Zavřít"), an `aria-hidden="true"` to the inner SVG, and apply `focus-visible:ring-2 focus-visible:outline-none` with an appropriate theme color.
