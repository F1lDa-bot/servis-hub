## 2024-05-19 - XSS in admin_bugs.html
**Vulnerability:** Untrusted string interpolation within DOM innerHTML assignments in bug card rendering template.
**Learning:** Variables like bug.description were interpolated directly into backtick templates for innerHTML without HTML escaping, opening the tracker to stored XSS via malicious bug reports.
**Prevention:** Always implement an `escapeHTML` function and replace dynamic inline string-based event handlers with direct DOM property attachments (e.g. `el.onclick`) to prevent JS context breakouts.
