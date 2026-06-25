## YYYY-MM-DD - [DOM manipulation optimization in loops]
**Learning:** This codebase frequently uses `element.innerHTML += '...'` within `for` or `map` loops (e.g., in `consultant_booking.html`, `technic_calendar.html`, and `prohlizec.html`). This is an O(n^2) performance anti-pattern because the browser re-parses and re-serializes the entire HTML content of the element on every iteration.
**Action:** Replace `innerHTML +=` within loops by accumulating a string in a variable and assigning it to `innerHTML` once after the loop, or use `.insertAdjacentHTML('beforeend', str)` for accumulating.
