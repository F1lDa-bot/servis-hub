## 2024-05-30 - Added ARIA attributes to index.html mobile menu buttons
**Learning:** Found multiple icon-only mobile menu controls (hamburger, close button) lacking ARIA labels and `focus-visible` states, making them completely inaccessible to screen readers and difficult to use via keyboard. The target audience uses Czech localization.
**Action:** Always add appropriate `aria-label`s (in Czech, e.g., "Otevřít menu"), apply `aria-hidden="true"` to inner SVG icons to avoid redundancy, and ensure visible focus states (`focus-visible:ring-2`) on interactive controls in the application.
