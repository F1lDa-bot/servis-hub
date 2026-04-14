2026-04-13
Vulnerability: Cross-Site Scripting (XSS) via `innerHTML`
Learning: Assigning potentially untrusted data like API response messages directly to `innerHTML` creates an XSS vulnerability.
Prevention: Always use `textContent` instead of `innerHTML` when displaying text content to ensure special characters are treated as text and not executed as HTML or scripts.
