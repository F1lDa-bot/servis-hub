## 2024-05-18 - DocumentFragment for DOM node insertion in loops
**Learning:** In addition to replacing `innerHTML +=` with string accumulation, when native DOM elements are created dynamically via `document.createElement` in a loop, attaching them one by one to a live DOM element with `appendChild` causes layout thrashing.
**Action:** Use `document.createDocumentFragment()` to accumulate native DOM nodes during the loop and insert the entire fragment with a single `appendChild` call at the end.
