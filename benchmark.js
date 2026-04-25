const { performance } = require('perf_hooks');

// Mock DOM
class Element {
    constructor() {
        this._innerHTML = '';
        this.parseCount = 0;
    }
    get innerHTML() {
        return this._innerHTML;
    }
    set innerHTML(val) {
        this._innerHTML = val;
        // simulate O(N) parsing time where N is length of string
        this.parseCount++;
        let sum = 0;
        for (let i = 0; i < val.length; i++) {
            sum += val.charCodeAt(i);
        }
    }
}

function runBenchmark() {
    const iters = 1000;

    // Unoptimized
    const el1 = new Element();
    const start1 = performance.now();
    for(let i=0; i<iters; i++) {
        el1.innerHTML += `<div>Item ${i}</div>`;
    }
    const end1 = performance.now();

    // Optimized
    const el2 = new Element();
    const start2 = performance.now();
    let html = '';
    for(let i=0; i<iters; i++) {
        html += `<div>Item ${i}</div>`;
    }
    el2.innerHTML = html;
    const end2 = performance.now();

    console.log(`Unoptimized (innerHTML += in loop): ${(end1 - start1).toFixed(2)}ms, Parses: ${el1.parseCount}`);
    console.log(`Optimized (accumulate string): ${(end2 - start2).toFixed(2)}ms, Parses: ${el2.parseCount}`);
}

runBenchmark();
