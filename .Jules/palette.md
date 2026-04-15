## 2024-05-18 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Found several buttons acting as controls (menu triggers, closing dialogs) containing only SVGs and no text or accessible labels in `index.html` (e.g. `mobile-menu-btn`, `close-mobile-menu`, `close-login-button`).
**Action:** Adding `aria-label` attributes to these icon-only buttons across the site to improve screen reader accessibility. The site is in Czech, so labels must be localized (e.g., 'Zavřít menu').
