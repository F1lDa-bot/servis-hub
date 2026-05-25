## 2024-05-23 - DOM Manipulation Optimization
**Learning:** Repetitive string concatenation directly on `innerHTML` inside loops scales quadratically because the browser re-parses and re-serializes the DOM tree on every assignment. In dynamic templates, accumulating strings in a variable before a single `innerHTML` assignment is drastically faster.
**Action:** Replace `innerHTML +=` operations in rendering loops (like calendar or slot rendering) with string accumulation followed by a single DOM update. Use string arrays with `.join('')` or standard string accumulation.
