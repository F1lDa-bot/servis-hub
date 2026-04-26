## 2025-02-12 - Prevent O(N^2) bottlenecks during UI interactions
**Learning:** Found an array scan bottleneck `serviceTasksData.find(...)` used inside high-frequency functions like rendering (`combinedSkus.forEach`) and multiple event handlers.
**Action:** Introduced a synchronized map `serviceTasksMap` alongside `serviceTasksData` directly after data fetching to allow for O(1) lookups by SKU, completely mitigating the O(N^2) scale complexity.
