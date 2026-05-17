## 2024-05-18 - Local Data Lookup Optimization
**Learning:** Found multiple instances of `Array.prototype.find()` being used repeatedly inside loops and event listeners on a potentially large dataset (`serviceTasksData`) in both `calc.html` and `kalkulacka.html`. This occurs inside `renderMostUsed()` and click handlers.
**Action:** Introduced a `Map` (`serviceTasksMap`) that is updated whenever `serviceTasksData` changes. This converts $O(N)$ lookups to $O(1)$, which is crucial for preventing $O(N^2)$ complexity in loops and speeding up rapid interactions.
