## 2024-05-21 - O(N^2) Performance Bottlenecks in Render Loops
**Learning:** Found O(N^2) complexity in `kalkulacka.html` and `calc.html` when rendering task arrays by executing `Array.prototype.find` (O(N)) iteratively inside `forEach` or DOM event handlers.
**Action:** Always maintain a secondary `Map` alongside data arrays for O(1) lookups by ID/SKU if the array is queried repeatedly during rendering loops.
