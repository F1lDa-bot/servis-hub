
## 2024-06-25 - [DOM-based XSS via innerHTML rendering]
**Vulnerability:** The application constructs HTML strings dynamically by interpolating raw, unsanitized JSON data fields (like `bug.id`, `bug.description`) into strings that are subsequently assigned to `element.innerHTML` in files like `admin_bugs.html`.
**Learning:** Standard HTML escaping alone is insufficient when dynamically generating UI that incorporates user input into inline JavaScript event handlers (like `onclick="updateBugStatus('${bug.id}')"`). If a string like `123');alert('xss` is injected and not correctly escaped for the JavaScript context (via hex encoding for quotes), it will execute malicious JS when the rendered button is clicked.
**Prevention:** Introduce explicit `escapeHTML` and `escapeJS` helpers, and ensure all user-controlled data is properly escaped depending on the context (HTML text nodes vs. inline JavaScript attributes) before string interpolation into structural DOM assignments.
