## 2026-07-03 - DOM innerHTML accumulation bottleneck
**Learning:** Repeatedly accumulating with `innerHTML +=` inside loops causes massive layout thrashing and an O(N^2) parsing bottleneck, as the browser must re-parse and re-build the DOM tree on every iteration. This is a common anti-pattern in vanilla JS apps.
**Action:** Use string variables to accumulate the HTML inside loops, and assign the final string to `innerHTML` once after the loop finishes. Consolidating `appendChild` into the same string accumulator also avoids unnecessary DOM repaints.
