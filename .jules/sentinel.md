2026-04-14
Vulnerability: Cross-Site Scripting (XSS) via `innerHTML` assignment in toast notifications.
Learning: User input should never be passed directly to `innerHTML`.
Prevention: Use `document.createElement()` and `textContent` to safely construct UI elements when rendering dynamic or untrusted data.
