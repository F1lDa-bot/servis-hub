## 2024-06-11 - innerHTML += in Loops is an O(N^2) Bottleneck
**Learning:** Repetitive `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML content on every iteration, leading to hidden O(N^2) time complexity bottlenecks. This is especially problematic for DOM grids or mapped object rendering.
**Action:** Always replace `innerHTML +=` inside looping constructs with a string accumulator (or a document fragment/array with `join('')`) and perform a single `innerHTML` or `insertAdjacentHTML` assignment after the loop.
