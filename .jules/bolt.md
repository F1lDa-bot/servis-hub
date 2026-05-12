## 2024-05-12 - Replaced O(N) Arrays with O(1) Map Lookups
**Learning:** Found an $O(N^2)$ algorithm bottleneck where `serviceTasksData.find(t => t.sku === sku)` was used inside a loop over `combinedSkus.forEach(sku => ...)` to render UI components in both `kalkulacka.html` and `calc.html`.
**Action:** Always check the complexity of array methods (`find`, `filter`, `includes`) when used within iterations or rapid UI event handlers (like button clicks adding items). Introduce a paired `Map` for O(1) lookups upon initialization.
