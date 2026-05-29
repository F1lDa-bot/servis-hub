## 2024-05-29 - O(1) map lookup for serviceTasksData
**Learning:** Repetitively calling `Array.prototype.find()` inside looping constructs (e.g., rendering large DOM grids or mapping objects) leads to hidden O(N^2) time complexity bottlenecks.
**Action:** Always maintain a synchronized `Map` alongside the data array for O(1) object lookups by their primary key (e.g., SKU or ID) when frequent access is needed. In `kalkulacka.html` and `calc.html`, maintain a `serviceTasksMap` variable alongside `serviceTasksData`.
