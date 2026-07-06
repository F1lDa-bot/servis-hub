## 2026-07-06 - DOM XSS in bug lists
**Vulnerability:** Unsanitized bug properties (description, context, etc) rendered into DOM via innerHTML in admin_bugs.html and ucet.html.
**Learning:** Template string interpolation directly into innerHTML without intermediate escaping functions is a prevalent dangerous pattern causing DOM XSS.
**Prevention:** Mitigate this by creating and using a robust escapeHtml function, or refactoring the code to safely use textContent / document.createElement().
