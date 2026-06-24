## 2024-03-24 - Repetitive DOM Manipulations Anti-Pattern
**Learning:** Using `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML content on every iteration, leading to O(N^2) parsing performance degradation.
**Action:** Always replace `innerHTML +=` inside loops with string accumulation (`let html = ''`, `html += ...`) and do a single DOM assignment (`element.innerHTML = html`) after the loop is complete.
