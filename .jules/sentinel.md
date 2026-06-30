## 2024-05-18 - XSS in admin_bugs.html
**Vulnerability:** DOM XSS via unescaped interpolation in admin_bugs.html. User input like `bug.description`, `bug.user`, and `bug.context` is interpolated into `div.innerHTML` without sanitization.
**Learning:** Template literal interpolation into `innerHTML` without an escaping function is a common, dangerous pattern in this application causing DOM XSS.
**Prevention:** Always use `escapeHtml` for dynamic values before inserting them into `innerHTML`.
