const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Helper to extract the function from calc.html
function getFormatNameFromEmail() {
    const htmlPath = path.join(__dirname, '../calc.html');
    const html = fs.readFileSync(htmlPath, 'utf8');

    // Regex to match the function.
    // It's a bit brittle but should work for this specific task.
    const functionRegex = /function formatNameFromEmail\(email\) \{([\s\S]*?)\n        \}/;
    const match = html.match(functionRegex);

    if (!match) {
        throw new Error('Could not find formatNameFromEmail function in calc.html');
    }

    const functionBody = match[1];
    return new Function('email', functionBody);
}

const formatNameFromEmail = getFormatNameFromEmail();

test('formatNameFromEmail - missing email', () => {
    assert.strictEqual(formatNameFromEmail(null), 'Neznámý uživatel');
    assert.strictEqual(formatNameFromEmail(undefined), 'Neznámý uživatel');
    assert.strictEqual(formatNameFromEmail(''), 'Neznámý uživatel');
});

test('formatNameFromEmail - single part name', () => {
    assert.strictEqual(formatNameFromEmail('jules@example.com'), 'Jules');
    assert.strictEqual(formatNameFromEmail('alice@work.com'), 'Alice');
});

test('formatNameFromEmail - multiple part name (dot separated)', () => {
    assert.strictEqual(formatNameFromEmail('john.doe@example.com'), 'John Doe');
    assert.strictEqual(formatNameFromEmail('jane.smith.jones@example.com'), 'Jane Smith Jones');
});

test('formatNameFromEmail - handles already capitalized names', () => {
    assert.strictEqual(formatNameFromEmail('Bob@example.com'), 'Bob');
    assert.strictEqual(formatNameFromEmail('Alice.Wonderland@example.com'), 'Alice Wonderland');
});

test('formatNameFromEmail - handles lowercase names', () => {
    assert.strictEqual(formatNameFromEmail('charlie.brown@example.com'), 'Charlie Brown');
});
