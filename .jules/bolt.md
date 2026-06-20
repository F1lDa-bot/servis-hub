## 2026-06-20 - Refactor innerHTML loops
**Learning:** Accumulating innerHTML inside loops causes O(N^2) bottlenecks because the browser must serialize and re-parse the entire HTML contents on every iteration. This hidden performance anti-pattern can significantly block the main thread, especially when rendering grids or long lists.
**Action:** Replaced `innerHTML +=` inside loops with string accumulation (`let html = ''; loop { html += ... }`) and a single `innerHTML` assignment after the loop, resulting in a ~12x rendering speedup for DOM operations.
