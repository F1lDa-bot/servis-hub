const fs = require('fs');
const assert = require('assert');

// Read calc.html
const html = fs.readFileSync('calc.html', 'utf8');

const startIndex = html.indexOf('function stringToColor(str) {');
if (startIndex !== -1) {
    let openBraces = 0;
    let endIndex = startIndex;
    let foundFirstBrace = false;

    for (let i = startIndex; i < html.length; i++) {
        if (html[i] === '{') {
            openBraces++;
            foundFirstBrace = true;
        } else if (html[i] === '}') {
            openBraces--;
        }

        if (foundFirstBrace && openBraces === 0) {
            endIndex = i;
            break;
        }
    }

    const funcStr = html.substring(startIndex, endIndex + 1);

    // Evaluate the function
    const stringToColor = new Function(`return ${funcStr}`)();

    console.log("Running tests...");

    // Test 1: Consistent output for identical inputs
    assert.strictEqual(stringToColor('admin'), stringToColor('admin'), 'Same string should yield same color');
    assert.strictEqual(stringToColor('technik'), stringToColor('technik'), 'Same string should yield same color');

    // Test 2: Different outputs for different inputs (mostly true, although hash collisions are possible, these two should differ)
    assert.notStrictEqual(stringToColor('admin'), stringToColor('technik'), 'Different strings should yield different colors');

    // Test 3: Output format is always a 7 character hex string
    assert.match(stringToColor('test'), /^#[0-9A-F]{6}$/i, 'Should return a valid hex color string');
    assert.match(stringToColor('a'), /^#[0-9A-F]{6}$/i, 'Should return a valid hex color string for short input');

    // Test 4: Empty string handling
    assert.match(stringToColor(''), /^#[0-9A-F]{6}$/i, 'Empty string should yield a hex color');
    assert.strictEqual(stringToColor(''), '#000000', 'Empty string yields #000000 based on the algorithm');

    console.log("All tests passed!");
} else {
    console.error("Function not found in calc.html");
    process.exit(1);
}
