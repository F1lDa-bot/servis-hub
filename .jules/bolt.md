## 2024-06-25 - O(N^2) DOM Rendering Bottleneck
**Learning:** Repetitive `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML contents on every iteration, creating an O(N^2) bottleneck.
**Action:** Replace `innerHTML +=` within loops with string accumulation (`let html = ''; html += ...;`) followed by a single `innerHTML` assignment after the loop, or use `.insertAdjacentHTML('beforeend', html)` if appending to existing nodes.
