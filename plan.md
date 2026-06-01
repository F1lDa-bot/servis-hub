Based on the memory rule: "In `kalkulacka.html` and `calc.html`, a locally scoped `serviceTasksMap` variable is maintained alongside `serviceTasksData` for O(1) task lookups by SKU. Ensure this map is kept synchronized with `serviceTasksData` within the `fetchAndRender` function to prevent O(N^2) complexity in rendering loops and event handlers."

I will refactor `kalkulacka.html` and `calc.html`:
1. Add `let serviceTasksMap = new Map();` alongside `let serviceTasksData = [];`.
2. In `fetchAndRender`, after `serviceTasksData = parsedData.concat(localComponentData);`, add `serviceTasksMap = new Map(serviceTasksData.map(t => [t.sku, t]));`.
3. Replace `serviceTasksData.find(t => t.sku === sku)` with `serviceTasksMap.get(sku)`.

Let's check the memory file for any additional guidance.
