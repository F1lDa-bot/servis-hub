## 2024-06-22 - Replacing `innerHTML +=` loops with string accumulation

**Learning:** Repetitive `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML contents on every iteration. In large loops, this creates an O(N^2) parsing bottleneck, significantly slowing down DOM rendering, especially in performance-critical areas like rendering calendars and slots lists.
**Action:** Always replace `innerHTML +=` in loops with string accumulation variables (`let html = ''`, `html += ...`) and then perform a single `.innerHTML = html` or `.insertAdjacentHTML('beforeend', html)` assignment after the loop has concluded.
