
## 2024-05-30 - O(N) to O(1) in Frontend Lookups
**Learning:** Replaced `Array.prototype.find()` operations inside iteration loops or frequently triggered event handlers (e.g., clicking on specific components in an array) with an `O(1)` Map lookup. This provides a measurable, low-risk performance improvement in DOM-heavy applications without sacrificing clarity.
**Action:** When repeatedly searching through an array by a unique identifier like SKU, map it by that ID first and use `.get()`.
