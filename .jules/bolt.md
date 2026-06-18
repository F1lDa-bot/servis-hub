
## 2024-05-24 - O(N^2) Hidden DOM Parsing Bottleneck
**Learning:** In this vanilla codebase, using `element.innerHTML +=` inside loops (e.g., rendering calendar days or lists of slots) forces the browser to serialize, accumulate, and re-parse the entire HTML content on every iteration. This creates a massive O(N^2) performance bottleneck, especially for larger grids like calendars.
**Action:** Always replace `innerHTML +=` in DOM rendering loops with a string accumulator variable. Assign the accumulated string to the DOM once after the loop using `insertAdjacentHTML('beforeend', accumulator)` if appending to existing nodes, or a direct `innerHTML = accumulator` if completely replacing the contents.
