## 2024-05-08 - XSS in File Manager API Status and File List
**Vulnerability:** XSS vulnerability in `prohlizec.html` due to unescaped insertion of user-controlled API error messages and API content via string interpolation inside `innerHTML` (specifically `f.name` and `e.message`).
**Learning:** In a vanilla HTML/JS application, interpolating API responses or variables containing strings directly into `innerHTML` is dangerous.
**Prevention:** Avoid string interpolation with `innerHTML`. Instead, use DOM methods like `textContent` for text insertion or sanitize the input thoroughly with an `escapeHtml` function before interpolating into HTML templates.
