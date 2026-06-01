## 2024-06-01 - XSS in admin_bugs.html
**Vulnerability:** The bug tracker interface (`admin_bugs.html`) renders unescaped user input (such as `bug.description` and `bug.user`) directly into HTML using template strings and `.innerHTML`.
**Learning:** Directly assigning variables into string templates for innerHTML allows users submitting bugs to execute arbitrary Javascript (XSS).
**Prevention:** Use a function to escape HTML entities in data returned from APIs, or use `.textContent` instead of string interpolation into `.innerHTML`.
