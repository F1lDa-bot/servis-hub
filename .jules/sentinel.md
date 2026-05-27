## 2024-05-18 - [DOM XSS in Error Handling]
**Vulnerability:** API response error messages (`res.error` and `e.message`) were directly injected into the DOM using `innerHTML` in `prohlizec.html`.
**Learning:** This is a classic DOM-based Cross-Site Scripting (XSS) vulnerability. If an API returns an error containing malicious HTML or scripts, the browser will execute it because `innerHTML` parses the content as HTML.
**Prevention:** Always use `textContent` when displaying user-controlled or API-returned plain text (like error messages) to safely render the content as plain text, avoiding any script injection. If HTML formatting is needed, structure the HTML safely and only assign the dynamic data using `textContent`.
