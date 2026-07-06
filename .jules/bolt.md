## 2024-05-24 - InnerHTML Accumulation in Loops
**Learning:** Found multiple instances of `element.innerHTML += string;` inside loops (`forEach` and `for`) in `technic_calendar.html` and `consultant_booking.html`. This pattern is an anti-pattern because it forces the browser to serialize, append, and re-parse the DOM for that element on every iteration, causing O(N^2) complexity and blocking the main thread for larger lists.
**Action:** Use a string accumulator (e.g., `let html = ''; ... html += string; element.innerHTML = html;`) or `DocumentFragment` to batch DOM updates outside of loops.
