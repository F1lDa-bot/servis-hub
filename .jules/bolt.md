## 2024-05-24 - Avoid innerHTML += in loops
**Learning:** Using `element.innerHTML += string` inside loops causes redundant DOM parsing and layout thrashing.
**Action:** Accumulate HTML string in a variable and assign it to `innerHTML` once, or use `document.createDocumentFragment()` when appending nodes.
