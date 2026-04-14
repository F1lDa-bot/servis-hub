const assert = require('assert');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../calc.html'), 'utf8');
const fnMatch = html.match(/function highlightMatch\(text, term\) \{[\s\S]*?return text\.replace\([\s\S]*?\n\s*\}/);

if (!fnMatch) {
    throw new Error("Could not find function highlightMatch in calc.html");
}

const fnStr = fnMatch[0];
const highlightMatch = new Function('text', 'term', fnStr + '\nreturn highlightMatch(text, term);');

const M = '<mark class="bg-yellow-200 dark:bg-yellow-800 text-black dark:text-white rounded px-1">';

try {
    // 1. Empty string test
    assert.strictEqual(highlightMatch('', 'term'), '');

    // 2. Exact match test
    assert.strictEqual(highlightMatch('text', 'ex'), `t${M}ex</mark>t`);

    // 3. Non-matching term test
    assert.strictEqual(highlightMatch('text', 'foo'), 'text');

    // 4. Case-insensitivity test
    assert.strictEqual(highlightMatch('TEXT', 'ex'), `T${M}EX</mark>T`);

    // 5. Empty term test
    assert.strictEqual(highlightMatch('text', ''), 'text');

    console.log('✅ All highlightMatch tests passed!');
} catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
}
