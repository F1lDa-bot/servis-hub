## 2024-04-30 - Vanilla JS DOM Optimization: String Accumulation & DocumentFragments
**Learning:** Identifying and replacing `innerHTML +=` inside loops with string accumulation, and batching `appendChild` operations with `DocumentFragment`, provides significant layout thrashing and reflow reductions in vanilla JS frontends. The benchmark revealed a 900x speedup doing this.
**Action:** When acting as Bolt, actively grep for `innerHTML +=` and `appendChild` inside loops across HTML files, as they are primary candidates for high-impact, low-risk frontend optimizations.
