## 2026-05-22 - Replaced O(N) array search with O(1) Map lookup
**Learning:** Found multiple instances where an array (`serviceTasksData`) was being searched using `.find()` in a loop or frequently triggered events like clicks or rendering components. This can create O(N^2) complexity in loops like `combinedSkus.forEach`.
**Action:** Introduced a secondary map structure (`serviceTasksMap`) alongside the main array, which is updated whenever the array is populated. Replaced `.find()` with `.get()` from the map to reduce lookup time to O(1).
