const { JSDOM } = require('jsdom');
const { performance } = require('perf_hooks');

const numSlots = 500;
const slots = Array.from({ length: numSlots }, (_, i) => ({
    id: i,
    start_time: `2023-01-01T10:00:00`,
    end_time: `2023-01-01T11:00:00`,
    reservation_id: null
}));

function renderBaseline() {
    const dom = new JSDOM(`<!DOCTYPE html><div id="slots-list"></div>`);
    const document = dom.window.document;
    const list = document.getElementById('slots-list');

    slots.forEach(slot => {
        let html = `<div>${slot.id}</div>`;
        list.innerHTML += html;
    });
}

function renderOptimized() {
    const dom = new JSDOM(`<!DOCTYPE html><div id="slots-list"></div>`);
    const document = dom.window.document;
    const list = document.getElementById('slots-list');

    const htmlContent = slots.map(slot => `<div>${slot.id}</div>`).join('');
    list.innerHTML = htmlContent;
}

const start1 = performance.now();
renderBaseline();
const end1 = performance.now();
console.log(`Baseline: ${end1 - start1} ms`);

const start2 = performance.now();
renderOptimized();
const end2 = performance.now();
console.log(`Optimized: ${end2 - start2} ms`);
