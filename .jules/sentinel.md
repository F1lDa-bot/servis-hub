## 2024-05-20 - XSS in admin_bugs.html
**Vulnerability:** XSS via innerHTML interpolation of user-controlled bug data (context, description, user, admin_response).
**Learning:** `createCard` constructed elements using string interpolation directly into `div.innerHTML`. This allows script injection if an attacker submits malicious data.
**Prevention:** Use structural safe placeholders inside the template string (e.g., `<span class="bug-desc"></span>`), and post-process the created element by finding the placeholder and assigning the untrusted value safely via `.textContent` to avoid executing HTML. Also properly escape inputs interpolated into HTML attributes like `onclick` handlers (e.g., escaping quotes).
## 2024-05-20 - XSS in admin_bugs.html
**Vulnerability:** XSS via innerHTML interpolation of user-controlled bug data (context, description, user, admin_response).
**Learning:** `createCard` constructed elements using string interpolation directly into `div.innerHTML`. This allows script injection if an attacker submits malicious data.
**Prevention:** Use structural safe placeholders inside the template string (e.g., `<span class="bug-desc"></span>`), and post-process the created element by finding the placeholder and assigning the untrusted value safely via `.textContent` to avoid executing HTML. Also properly escape inputs interpolated into HTML attributes like `onclick` handlers (e.g., escaping quotes).
