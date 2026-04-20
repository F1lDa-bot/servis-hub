## 2026-04-20 - XSS in admin_bugs.html
**Vulnerability:** DOM-based Cross-Site Scripting (XSS) in `admin_bugs.html` where user input (`bug.context`, `bug.description`, `bug.user`, `bug.admin_response`) was unsafely injected into `div.innerHTML` using template literals.
**Learning:** The project pattern is to build complex UI cards entirely in JS using template literals without a global escaping utility.
**Prevention:** Avoid interpolating arbitrary user data into HTML templates that will be parsed via `innerHTML`. Instead, create structural placeholders in the template and dynamically populate the safe text content using `element.textContent` after insertion.
