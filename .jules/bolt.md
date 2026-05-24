## 2024-05-24 - O(1) Map lookups for static global data
**Learning:** In purely vanilla JS applications with static data loaded from an endpoint and heavily appended into the DOM inside loops, array `.find` inside those loops is a common source of quadratic time complexity $O(N \cdot M)$.
**Action:** Always shadow static state arrays with Maps instantiated at load-time to transform rendering loops into strictly $O(N)$ operations.
