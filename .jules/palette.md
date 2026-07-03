## 2024-05-24 - Missing ARIA Labels on Modal Close Buttons
**Learning:** The application's UI extensively uses modal dialogues with icon-only close buttons (embedded SVGs) that lack ARIA labels, creating an app-wide accessibility anti-pattern. Since the app relies on the Czech language, these require localized labels (e.g., 'Zavřít').
**Action:** Always add aria-label='Zavřít' to icon-only close buttons and aria-hidden='true' to their nested SVGs to ensure screen readers can correctly identify their purpose.
