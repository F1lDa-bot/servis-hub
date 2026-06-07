## 2024-05-18 - DOM-Based XSS in Error Rendering via innerHTML
**Vulnerability:** Several places in the application use `element.innerHTML = \`Chyba: \${error.message}\`` to render error messages fetched from an API or caught exceptions. If the API returns unsanitized error messages containing malicious HTML/JS, it leads to Cross-Site Scripting (XSS).
**Learning:** Vanilla JS apps often default to template literals inside `innerHTML` for convenience without considering type juggling or API response payload trust.
**Prevention:** Always use `element.textContent = error.message` when injecting plain text messages, or use a sanitizer library when rendering HTML.
