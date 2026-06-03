## 2024-06-03 - [Optimized DOM Manipulation in Loops]
**Learning:** Repetitive `innerHTML +=` inside loops forces the browser to serialize and re-parse the entire HTML contents of the node on every iteration, leading to O(N^2) overhead for rendering operations.
**Action:** Replace `innerHTML +=` with string accumulation and a single `innerHTML` assignment after the loop.
