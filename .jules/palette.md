## 2024-06-19 - Add Missing ARIA labels to icon-only buttons
**Learning:** Found multiple icon-only buttons (using emojis like 💬, 🗑️, 🖨️, ✏️, etc.) lacking `aria-label` attributes and `title` tags for hover text/accessibility across various HTML templates, including admin_bugs.html. Screen readers and users without context will have difficulty understanding their purpose.
**Action:** When creating icon-only buttons, always ensure an `aria-label` attribute is present (e.g. `aria-label="Smazat"`) and ideally a `title` attribute for tooltip context.
