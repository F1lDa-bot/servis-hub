## 2026-04-25 - XSS via string interpolation and innerHTML

**Vulnerability:** XSS vulnerability in bug rendering in `admin_bugs.html` and `ucet.html`. User-submitted bug data (`description`, `context`, `admin_response`, `id`) was injected directly into template strings which were then assigned directly to `innerHTML`. This allowed executing arbitrary Javascript in the admin's or user's browser via tags like `<script>` or event handlers like `onload`.

**Learning:** This application heavily relies on constructing DOM elements using template string interpolation assigned to `innerHTML`. Any unsanitized user-controllable input placed in these templates becomes a vector for XSS.

**Prevention:** Always sanitize dynamically rendered user input when using `innerHTML`. This was mitigated by introducing an `escapeHtml` helper function that replaces characters like `<`, `>`, `&`, `"`, and `'` with their respective HTML entities before injecting them into the template strings.
