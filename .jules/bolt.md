## 2024-05-15 - [Avoid innerHTML += in Loops]
**Learning:** Using `innerHTML +=` inside loops is a performance anti-pattern because it forces the browser to serialize the DOM, append the string, and re-parse the entire HTML back into DOM nodes on *every* iteration. This leads to O(N²) parsing overhead.
**Action:** Replace `innerHTML +=` loops with a string accumulator variable (e.g., `let html = ''`) and assign it once after the loop (`element.innerHTML = html`).
