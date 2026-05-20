## 2024-05-15 - Unsanitized user input in innerHTML template literals
**Vulnerability:** User-controlled strings (like descriptions or usernames) were directly injected into `element.innerHTML = \`...\`` using template literals (`${var}`) without prior sanitization.
**Learning:** In vanilla JS setups lacking a framework (like React or Vue) that auto-escapes, template literals in `innerHTML` are highly prone to DOM-based XSS. Data must be manually escaped before interpolation.
**Prevention:** Always implement and use a robust `escapeHTML` utility function to sanitize text content *before* injecting it into HTML template strings intended for `innerHTML`, or prefer `textContent` assignments where HTML structure is not needed.
