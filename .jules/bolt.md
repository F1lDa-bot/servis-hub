## 2024-05-18 - Replacing Array.find with Map.get for O(1) lookups
**Learning:** Found instances where `Array.find` was used on a potentially large list of items (like `serviceTasksData.find(t => t.sku === sku)`) during rendering and click events, resulting in O(N) complexity per lookup or unnecessary overhead on hot paths.
**Action:** When performing repeated lookups by a unique identifier, initialize a `Map` after the source array is populated (e.g. `serviceTasksMap = new Map(serviceTasksData.map(t => [t.sku, t]));`) and use `serviceTasksMap.get(sku)` to ensure O(1) lookup times.
