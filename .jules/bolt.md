## 2024-05-18 - String Accumulators Prevent O(n²) DOM Parsing
**Learning:** Found multiple instances of `element.innerHTML += '...'` inside loops (e.g., calendar rendering). This anti-pattern forces the browser to serialize, append, and re-parse the entire DOM tree on every iteration, causing significant performance overhead that scales quadratically O(n²).
**Action:** Always replace `innerHTML +=` inside loops with a string accumulator variable (`let html = ''`), append to the string inside the loop, and perform a single `element.innerHTML = html` assignment after the loop.
