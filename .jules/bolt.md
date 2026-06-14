## 2024-06-14 - Replace O(N²) innerHTML concatenation with string accumulators
**Learning:** Repetitive `innerHTML +=` inside loops is a major performance anti-pattern in this vanilla application that forces the browser to serialize and re-parse the entire HTML contents on every iteration, creating a hidden O(N²) layout thrashing bottleneck.
**Action:** Always refactor rendering loops to accumulate HTML in a local string variable first, followed by a single `.innerHTML` assignment or `.insertAdjacentHTML` outside of the loop.
