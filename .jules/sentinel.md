## 2025-02-27 - DOM XSS in Local File Managers
**Vulnerability:** File and directory names retrieved via local API endpoints were directly interpolated into HTML strings and appended to the DOM via `.innerHTML`, allowing XSS payloads in filenames to execute.
**Learning:** Even internal/admin tools dealing with file systems are vulnerable to XSS if file names are not treated as untrusted input. The pattern of constructing complex UI components by concatenating HTML strings makes this easy to miss.
**Prevention:** Avoid `.innerHTML` when rendering user-controlled strings like filenames. Prefer `document.createElement()` and `element.textContent`, or ensure robust `escapeHTML` sanitization is applied before interpolation.
