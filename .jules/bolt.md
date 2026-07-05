## 2023-10-27 - Vanilla JS innerHTML += inside loops
**Learning:** Using `innerHTML +=` inside loops (e.g., rendering calendar grids or lists of slots) causes severe performance bottlenecks due to O(n^2) DOM parsing and browser layout thrashing.
**Action:** Always use a string accumulator (`let html = ''; html += ...`) and assign it once (`el.innerHTML = html;`) after the loop finishes to significantly improve rendering performance.
