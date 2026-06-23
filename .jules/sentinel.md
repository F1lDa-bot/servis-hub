## 2026-06-23 - Fix DOM XSS in Bug Tracker
**Vulnerability:** Unsanitized variables (bug description, context, user, admin_response) injected via string interpolation into `innerHTML` and `innerHTML +=` when rendering bug cards in `admin_bugs.html` and `ucet.html`.
**Learning:** Even internal-facing dashboards need XSS protection, as attackers could potentially submit malicious payloads as bugs, which would then be executed in the admin's context when they view the bug tracker.
**Prevention:** Implement `escapeHtml` helper functions to encode HTML special characters (`&`, `<`, `>`, `"`, `'`) before interpolating user-controlled data into HTML strings that are subsequently assigned to DOM elements via `innerHTML`.
