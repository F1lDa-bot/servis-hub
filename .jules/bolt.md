## 2026-06-05 - Replaced innerHTML += with string accumulation and insertAdjacentHTML
**Learning:** Repetitive `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML contents on every iteration, leading to hidden O(N^2) bottlenecks when rendering lists or grids (like calendars and timelines).
**Action:** Always accumulate HTML strings in a variable during loops and apply them at the end using `insertAdjacentHTML('beforeend', acc)` (or direct assignment if clearing the element) to maintain O(N) complexity.
