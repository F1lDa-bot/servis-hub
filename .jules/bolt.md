
## 2024-06-07 - O(N^2) innerHTML Reparsing Bottlenecks
**Learning:** Repetitive `innerHTML +=` operations inside DOM rendering loops (like calendar rendering) cause severe O(N^2) time complexity bottlenecks in vanilla JavaScript. Each assignment forces the browser to serialize the DOM node, concatenate the string, and re-parse the entire HTML contents from scratch.
**Action:** Always replace `innerHTML +=` with a string accumulation variable inside loops and perform a single `innerHTML = accumulator` assignment at the end. For partial list additions where existing children must not be overwritten, use `element.insertAdjacentHTML('beforeend', accumulator)` instead.
