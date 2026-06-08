
## 2024-05-18 - Optimize DOM loops with string accumulator
**Learning:** Repetitively calling `innerHTML +=` inside looping constructs (e.g., generating daily cells for a calendar or mapping over daily slots) creates a massive hidden O(N^2) time complexity bottleneck. The browser serializes the entire existing innerHTML, appends the new text, and then re-parses everything on *every iteration*.
**Action:** Always maintain a `let html = ''` string accumulator, append to it inside the loop, and use `element.insertAdjacentHTML('beforeend', html)` or a single `innerHTML` assignment *after* the loop is finished to ensure O(N) linear time complexity.
