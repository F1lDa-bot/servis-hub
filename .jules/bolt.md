## 2024-05-18 - Replacing innerHTML += in rendering loops
**Learning:** Using `element.innerHTML += '...'` within a loop causes O(N^2) reflows and layout thrashing, which is especially noticeable in dynamic scheduling applications with heavy UI grids.
**Action:** Always accumulate HTML markup in a local string variable within the loop and perform exactly one DOM assignment (e.g., `element.innerHTML = accumulator`) after the loop concludes to achieve O(1) DOM updates.
