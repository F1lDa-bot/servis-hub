2024-04-14
Vulnerability: Cross-Site Scripting (XSS) via `innerHTML` exception message interpolation.
Learning: Error messages fetched from external sources (e.g., APIs) and rendered via exception objects (`e.message`) are untrusted inputs and can carry malicious HTML payload.
Prevention: Instead of string interpolation into `innerHTML`, use static HTML with query selectors to inject data safely using `textContent`.
