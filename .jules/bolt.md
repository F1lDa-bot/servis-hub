## 2026-06-15 - innerHTML += inside loops
**Learning:** Repetitive innerHTML += inside loops is a major performance anti-pattern in this codebase that forces the browser to serialize and re-parse the entire HTML contents on every iteration, creating an O(N^2) bottleneck.
**Action:** Always replace it with string accumulation and a single innerHTML assignment or insertAdjacentHTML after the loop.
