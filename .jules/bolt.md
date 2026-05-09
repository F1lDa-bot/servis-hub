## 2024-06-25 - O(N^2) Performance Trap in DOM Loops
**Learning:** Using `element.innerHTML += string` inside rendering loops causes O(N^2) performance degradation because the browser must repeatedly re-parse the ever-growing DOM tree on every iteration. This is particularly problematic in vanilla JS files (like `technic_calendar.html` and `consultant_booking.html`) that build large UI blocks entirely client-side.
**Action:** Always accumulate HTML strings in a local variable (`let accumulator = ''`) during iterations and assign it to `innerHTML` exactly once after the loop finishes.
