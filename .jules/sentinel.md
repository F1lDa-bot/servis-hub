2026-04-14
Vulnerability: Cross-Site Scripting (XSS) via innerHTML error assignment
Learning: Dynamic error messages returned from APIs can contain arbitrary strings, which should not be parsed as HTML to prevent execution of malicious payloads.
Prevention: Consistently use `textContent` instead of `innerHTML` when rendering text dynamically from API responses or exceptions, especially for error blocks.
