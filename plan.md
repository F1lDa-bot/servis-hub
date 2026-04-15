1. **Add `aria-label` to icon-only buttons in `index.html`**
   - Find buttons that only contain icons (SVGs or text like `&times;`) without screen-reader accessible text.
   - For `mobile-menu-btn` (line 422), add `aria-label="Otevřít menu"` (Open menu).
   - For `close-mobile-menu` (line 876), add `aria-label="Zavřít menu"` (Close menu).
   - For `close-login-button` (line 899), add `aria-label="Zavřít přihlášení"` (Close login).
   - For `close-bug-modal` (line 963), add `aria-label="Zavřít hlášení chyb"` (Close bug report).
   - For `close-construction-btn` (line 1005), add `aria-label="Zavřít informační okno"` (Close info window).
   - For `toggleSettings(false)` close button (line 1029), add `aria-label="Zavřít nastavení"` (Close settings).
   - For `toggleScratchpad()` floating button (line 1060), add `aria-label="Otevřít poznámkový blok"` (Open scratchpad).
2. **Add `aria-label` to icon-only buttons in `calc.html`**
   - For `close-login-button` (line 627), add `aria-label="Zavřít přihlášení"`.
   - For `close-bug-modal` (line 957), add `aria-label="Zavřít hlášení chyb"`.
3. **Add `aria-label` to icon-only buttons in `kalkulacka.html`**
   - For `close-login-button` (line 630), add `aria-label="Zavřít přihlášení"`.
   - For `close-bug-modal` (line 967), add `aria-label="Zavřít hlášení chyb"`.
4. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
   - Call `pre_commit_instructions` and follow steps.
5. **Submit changes**
   - Title: 🎨 Palette: Add missing ARIA labels to icon-only buttons
   - Description should explain why these were added (improving accessibility for screen readers on buttons that only had SVG icons).
