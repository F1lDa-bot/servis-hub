## 2024-05-15 - Stored XSS in Bug Tracker (admin_bugs.html)
**Vulnerability:** The bug tracker admin interface rendered user-submitted bug reports (`context`, `description`, `user`, etc.) directly into the DOM using `div.innerHTML` without sanitization.
**Learning:** Even internal admin tools are vulnerable to stored XSS if they reflect untrusted data. When interpolating user data into HTML strings for `innerHTML`, escaping is necessary. Payloads in attributes like `onclick` require specific handling (e.g. escaping single quotes for inline JS arguments).
**Prevention:** Always sanitize/escape untrusted input before using it in HTML concatenation or `innerHTML`. If possible, use `textContent` for plain text values or modern frameworks that auto-escape.
