## 2026-05-19 - DOM Manipulation Performance
**Learning:** Repetitive use of `element.innerHTML += string` within loops causes O(N^2) performance degradation because the browser must parse and serialize the entire DOM tree for every single iteration. Using a string accumulator and assigning it to `innerHTML` once outside the loop is dramatically faster (e.g., 20x faster in Node benchmark).
**Action:** Always refactor `innerHTML +=` inside loops into string accumulators (`let html = ''; html += ...; element.innerHTML = html;`). Ensure not to overwrite early state returns if applicable.
