
## 2024-05-15 - Stored XSS in dynamic HTML creation
**Vulnerability:** User input values (like `bug.description`, `bug.user`) were directly interpolated into HTML strings and passed to `innerHTML` in Javascript.
**Learning:** This is a common pattern in vanilla Javascript single-file apps that lack a templating engine with automatic escaping, leading to severe XSS risks if the data originates from a database populated by users.
**Prevention:** Avoid `innerHTML` for dynamic content. Create structural placeholders with safe content first using `innerHTML`, then inject dynamic user data securely via `.textContent` or `.appendChild(document.createTextNode())`.
