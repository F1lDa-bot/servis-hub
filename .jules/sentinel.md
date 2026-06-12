## 2024-05-15 - DOM XSS in TodoManager

**Vulnerability:**
Stored Cross-Site Scripting (XSS) vulnerability via `todo-input` text input in `ucet.html`. User input stored in localStorage is embedded into the DOM using string concatenation inside an `innerHTML` assignment without escaping. A malicious payload like `<script>alert(1)</script>` or `<img src=x onerror=alert(1)>` can execute arbitrary code in the context of the user's session.

**Learning:**
Inline scripts inside `innerHTML` do not execute immediately, but event handlers (e.g., `onerror`) or tags like `iframe` can execute JavaScript. Since tasks are stored and rendered repeatedly, this allows XSS execution across sessions or pages if shared.

**Prevention:**
Always escape text that contains user input before embedding it within `innerHTML`. Use a function like `escapeHtml()` to convert `<, >, &, ", '` to HTML entities.
