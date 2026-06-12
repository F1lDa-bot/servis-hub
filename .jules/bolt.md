## 2024-05-18 - innerHTML += in DOM rendering loops creates O(N^2) bottlenecks
**Learning:** Repetitively calling `element.innerHTML += string` inside a loop forces the browser to serialize and re-parse the entire DOM content on every iteration. This creates an O(N^2) bottleneck, which is particularly severe when rendering many items like calendar days or available slots.
**Action:** Replace `innerHTML +=` in looping constructs with a string accumulator variable (e.g. `let html = ''; loop { html += ... } element.innerHTML = html;`).
