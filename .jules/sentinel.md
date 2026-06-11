## 2024-06-12 - DOM XSS in HTML rendering
**Vulnerability:** Multiple HTML templates (like `admin_bugs.html`, `calc.html`, `sprava.html`) append unescaped user-controlled or dynamically loaded data directly into the DOM using `innerHTML`. For example, `admin_bugs.html` renders `bug.description` and `bug.admin_response` without any sanitization.
**Learning:** This codebase lacks a centralized HTML sanitization function, and uses `innerHTML +=` or `innerHTML =` heavily. The browser parses these strings, creating critical XSS risks when rendering descriptions or other potentially untrusted properties.
**Prevention:** Always escape data before passing it to `innerHTML`, or alternatively, use DOM API methods like `textContent` and `createElement` instead.
