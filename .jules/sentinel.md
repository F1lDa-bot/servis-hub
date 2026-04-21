## 2024-05-24 - Fix Stored XSS in admin_bugs.html
**Vulnerability:** Untrusted user input (`bug.description`, `bug.user`, `bug.context`, `bug.admin_response`) was directly interpolated into an HTML string and assigned via `innerHTML` in the `createCard` function. `bug.id` was also unescaped in inline event handlers.
**Learning:** Bypassing DOM structural creation in favor of string interpolation with `innerHTML` opens up severe Stored XSS vulnerabilities when dealing with user-submitted reports or bug data.
**Prevention:** Avoid using `innerHTML` for untrusted data; use structural HTML placeholders and assign untrusted values safely using `.textContent` instead. Escape variables placed inside inline event handlers.
