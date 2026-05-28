
## 2024-05-28 - O(1) Map Optimization for Task Lookups
**Learning:** Repetitively calling `Array.prototype.find()` inside looping constructs (e.g., rendering large DOM grids or event handlers) leads to hidden O(N^2) time complexity bottlenecks.
**Action:** Always maintain a synchronized `Map` alongside the data array for O(1) object lookups by their primary key (e.g., SKU or ID) when frequent access is needed.
