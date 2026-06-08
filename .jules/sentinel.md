## 2024-11-20 - [Fix DOM XSS]
**Vulnerability:** Found multiple instances of DOM-based XSS where error messages from API or catch blocks were concatenated and injected directly into the DOM using `innerHTML` (e.g., in `prohlizec.html`).
**Learning:** `res.error` and `e.message` must be considered untrusted data and strictly inserted as text.
**Prevention:** Always use `textContent` instead of `innerHTML` or `createElement` combined with `appendChild` when inserting potentially unescaped or user-controlled text into the DOM.
