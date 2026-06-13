## 2024-05-24 - Fix DOM-based Stored XSS in Bug Tracker
**Vulnerability:** User-submitted bug reports (`description`, `context`, `user`) and admin responses were directly injected into the DOM via `innerHTML` without HTML escaping in `admin_bugs.html` and `ucet.html`, allowing stored Cross-Site Scripting (XSS).
**Learning:** When displaying data fetched from an API using template literals and `innerHTML`, all user-controlled fields must be properly HTML escaped. Even internal tools like bug trackers are vulnerable to stored XSS if an attacker submits a malicious payload.
**Prevention:** Always implement an `escapeHTML` utility function to sanitize strings before interpolating them into HTML templates when using `innerHTML`, or prefer using `textContent` for dynamic text content.
