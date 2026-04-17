## 2024-05-18 - DOM XSS via innerHTML Interpolation
**Vulnerability:** User-submitted content (bug descriptions, context, admin responses) was directly interpolated into HTML strings and assigned via `innerHTML` without sanitization.
**Learning:** This architectural pattern of manually building HTML strings using template literals inside embedded `<script>` tags across multiple files (like `ucet.html` and `admin_bugs.html`) creates a high risk of DOM-based Stored XSS.
**Prevention:** Always use safe DOM APIs (`document.createElement`) or establish safe skeleton HTML via `innerHTML` first, then explicitly assign untrusted variables using `.textContent` to prevent script execution.
