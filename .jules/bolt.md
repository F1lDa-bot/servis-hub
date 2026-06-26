## 2023-10-27 - DOM innerHTML accumulation bottleneck
**Learning:** In vanilla JS setups, repeatedly using `innerHTML +=` inside loops (e.g. for generating large dynamic grids or lists) causes significant O(N²) DOM serialization/re-parsing overhead because the browser has to parse the entire HTML string on every single append iteration.
**Action:** Always refactor string concatenation inside loops into a local variable (e.g. `let html = ''; ... html += '...';`) and perform a single `element.innerHTML = html;` assignment outside the loop.
