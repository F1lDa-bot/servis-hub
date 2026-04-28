## 2024-05-24 - Avoid innerHTML += in Loops
**Learning:** Using `element.innerHTML +=` inside a loop repeatedly parses the existing DOM elements back into a string, appends the new string, and then re-parses the entire string into DOM nodes. This results in O(n^2) performance degradation and layout thrashing, taking ~49ms for 500 nodes compared to ~0.7ms for a string accumulator.
**Action:** Always accumulate HTML strings in a local variable (e.g., `let html = '';`) inside loops, and apply it to the DOM using a single `.innerHTML = html` assignment after the loop completes.
