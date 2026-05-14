## 2024-05-14 - DOM Manipulation loops
**Learning:** `element.innerHTML += string` inside loops parses the entire HTML content of the element repeatedly, leading to O(N^2) complexity where N is the number of added items. The complexity gets worse as the length of the string inside the DOM increases.
**Action:** Always replace `innerHTML +=` inside loops with a string accumulator and assign to `innerHTML` or use `insertAdjacentHTML('beforeend', accumulator)` once after the loop to prevent layout thrashing and repeated parsing overheads.
