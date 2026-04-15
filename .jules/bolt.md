## 2024-04-15 - [Anti-Pattern: O(N^2) innerHTML += in Loops]
**Learning:** Found multiple instances where the codebase uses `element.innerHTML += string` inside loops to generate repeated UI components (like calendar grids or list items). This triggers a slow DOM re-parsing on every iteration.
**Action:** When rendering lists or grids in this codebase, always accumulate HTML in a string variable and assign it to `innerHTML` exactly once at the end of the loop to improve rendering speed.
