## 2025-02-18 - Optimized string concatenation replacing innerHTML += in loops
**Learning:** In projects rendering via embedded scripts, using `innerHTML +=` inside loops forces the browser to repeatedly re-parse the DOM, leading to O(N^2) complexity and significant performance degradation (e.g. 9.75s vs 25ms in benchmarks).
**Action:** When appending multiple DOM elements in vanilla JS/embedded script loops, always accumulate the HTML inside a string variable and perform a single update to `innerHTML` after the loop. Avoid mixed approaches (e.g., mixing `appendChild` and `innerHTML +=`).
