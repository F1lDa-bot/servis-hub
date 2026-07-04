## 2024-05-24 - DOM XSS in variable interpolation into innerHTML
**Vulnerability:** Found unescaped user inputs being interpolated directly into \`innerHTML\` templates across multiple files (\`sklad.html\`, \`ucet.html\`, \`prohlizec.html\`, \`mac-protokol.html\`).
**Learning:** Using template literals to build HTML with variables without sanitization causes DOM XSS. This is especially dangerous when variables are inserted into inline JS event handlers (e.g. \`onclick\`), as standard HTML escaping doesn't prevent breakage out of the JS string context. Hex encoding is required.
**Prevention:** Use an \`escapeHtml\` function for general HTML elements and an \`escapeJs\` function for attributes inside inline event handlers, or refactor to use \`textContent\`.
