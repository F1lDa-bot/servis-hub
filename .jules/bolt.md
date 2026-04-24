## 2024-05-24 - InnerHTML Accumulation and Empty States
**Learning:** When refactoring `element.innerHTML +=` inside loops to use string accumulators (e.g., `let html = ''; ... element.innerHTML = html;`), the final assignment will unintentionally overwrite any previously set empty state messages (e.g., "No items found") if the array is empty, causing a UI regression.
**Action:** Always wrap the final accumulator assignment in an `if (items.length > 0)` check, or initialize the accumulator differently, to preserve conditionally rendered empty states that occur before the loop.
