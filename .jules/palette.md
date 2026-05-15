## 2025-05-19 - ARIA labels for dynamic UI
**Learning:** Found that when dynamically rendering templates with `innerHTML` in standard HTML files (like the buttons inside `kalkulacka.html` and `calc.html`), we must ensure that accessibility attributes like `aria-label` and `aria-hidden` are included directly within the template strings in the JavaScript logic.
**Action:** Next time editing these legacy-style vanilla JS applications, use regex to inject these attributes into dynamic templates directly alongside the static HTML.
