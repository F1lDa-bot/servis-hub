const fs = require('fs');
const assert = require('assert');

const htmlContent = fs.readFileSync('calc.html', 'utf8');

const fnStart = htmlContent.indexOf('function parseCSV(csvText)');
if (fnStart === -1) {
    console.error("Could not find parseCSV function");
    process.exit(1);
}

// Find the matching closing brace for the function
let braceCount = 0;
let i = fnStart + 'function parseCSV(csvText)'.length;
while (i < htmlContent.length && htmlContent[i] !== '{') {
    i++;
}

braceCount = 1;
i++;
const fnBodyStart = i;

while (i < htmlContent.length && braceCount > 0) {
    if (htmlContent[i] === '{') braceCount++;
    if (htmlContent[i] === '}') braceCount--;
    i++;
}

const fnStr = htmlContent.substring(fnStart, i);
const parseCSV = new Function('csvText', fnStr + '\nreturn parseCSV(csvText);');

console.log('🧪 Running parseCSV tests...');
let passedCount = 0;
let totalCount = 0;

function runTest(name, testFn) {
    totalCount++;
    try {
        testFn();
        console.log(`✅ PASS: ${name}`);
        passedCount++;
    } catch (e) {
        console.error(`❌ FAIL: ${name}`);
        console.error(e);
    }
}

runTest('Basic formatting (semicolon)', () => {
    const csv = `Header ignored
A;B;C;D;5;6;7;1;2;3;4`;
    const result = parseCSV(csv);
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].sku, 'A');
    assert.strictEqual(result[0].category, 'B');
    assert.strictEqual(result[0].internal, 'C');
    assert.strictEqual(result[0].external, 'D');
    assert.strictEqual(result[0].bonus, '5');
});

runTest('Empty rows are ignored', () => {
    const csv = `Header ignored


A;B`;
    const result = parseCSV(csv);
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].sku, 'A');
});

runTest('Missing values default correctly', () => {
    const csv = `Header ignored
A`;
    const result = parseCSV(csv);
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].sku, 'A');
    assert.strictEqual(result[0].bonus, '0');
    assert.strictEqual(result[0].ukony, '0');
    assert.strictEqual(result[0].ukony_iwant, '0');
    assert.strictEqual(result[0].category, '');
});

console.log(`\nResults: ${passedCount}/${totalCount} passed.`);
if (passedCount !== totalCount) {
    process.exit(1);
}
