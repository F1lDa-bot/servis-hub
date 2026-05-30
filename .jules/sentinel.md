## 2024-05-30 - Fix Stored XSS in Bug Tracker
**Vulnerability:** A Stored Cross-Site Scripting (XSS) vulnerability was found in `admin_bugs.html`. User-provided data (`bug.context`, `bug.description`, `bug.user`, `bug.admin_response`) was directly interpolated into the `innerHTML` string within the `createCard` function without escaping.
**Learning:** Even internal administrative tools that display potentially untrusted data from user submissions are highly susceptible to XSS if the data flows into `innerHTML`.
**Prevention:** All untrusted user data MUST be passed through an HTML entity escaping function (like `escapeHtml`) before being concatenated into an HTML string for DOM injection, or alternatively, set using `textContent` instead of `innerHTML`.
