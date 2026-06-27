## 2026-06-27 - [O(N^2) innerHTML Repaint Overhead]
**Learning:** Using `innerHTML +=` inside a loop forces the browser to serialize the DOM, append the string, and then re-parse the entire chunk on every single iteration, leading to significant O(N^2) performance degradation (especially noticeable in rendering calendar days).
**Action:** Always accumulate HTML strings in a local variable (e.g., `let html = '';`) during the loop and perform a single `element.innerHTML = html;` assignment after the loop finishes.
