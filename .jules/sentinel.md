## 2026-04-13 - [Sentinel] Add input sanitization to bug rendering endpoints

**Vulnerability:** XSS vulnerabilities in `admin_bugs.html` and `ucet.html` via bug reporting inputs (e.g., descriptions, user names, contexts, responses).
**Learning:** Raw dynamic data (from JSON responses parsing API calls) was directly rendered via string interpolation into `innerHTML`, lacking explicit escaping.
**Prevention:** Apply strict output escaping logic (via a custom `window.escapeHTML` utility matching existing patterns or manual definitions) to all user-controlled values before embedding them into `innerHTML`.
