const fs = require('fs');
const path = require('path');

const journalDir = '.Jules';
const journalPath = path.join(journalDir, 'palette.md');

if (!fs.existsSync(journalDir)){
    fs.mkdirSync(journalDir);
}

const today = new Date().toISOString().split('T')[0];
const entry = `\n## ${today} - Icon-only buttons accessibility pattern
**Learning:** Found a recurring pattern of icon-only buttons (like modals, menus, and item pinning toggles) missing \`aria-label\` attributes and proper focus states, making them invisible or unclear to screen reader and keyboard users. SVGs inside these buttons were also exposed to screen readers.
**Action:** When adding accessibility to icon-only buttons, systematically add \`aria-label\` to the \`<button>\`, hide the inner \`<svg>\` with \`aria-hidden="true"\`, and enhance keyboard visibility by adding \`focus-visible:ring-2\` (or equivalent focus ring classes) specifically tailored to the element's existing color scheme.
`;

let currentContent = '';
if (fs.existsSync(journalPath)) {
    currentContent = fs.readFileSync(journalPath, 'utf8');
}

if (!currentContent.includes('Icon-only buttons accessibility pattern')) {
    fs.writeFileSync(journalPath, currentContent + entry);
    console.log('Journal updated.');
} else {
    console.log('Journal already contains this entry.');
}
