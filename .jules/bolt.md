## 2024-05-24 - Initial Bolt Journal

## 2024-05-24 - O(1) Lookups for DOM Rendering Loops
**Learning:** Repetitively calling `Array.find()` inside looping constructs (like filtering or rendering large item grids) leads to hidden O(N^2) time complexity bottlenecks.
**Action:** Always maintain a synchronized `Map` alongside the data array for O(1) object lookups by their primary key (e.g., `sku` or `id`) when those objects need to be rapidly accessed during rendering or frequent user interaction events (like clicks).
