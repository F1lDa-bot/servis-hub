
## 2024-05-18 - Mocking DOM logic for layout thrashing benchmarks
**Learning:** When benchmarking DOM manipulation in Node.js without `jsdom`, simple object mocks must include common visual properties (e.g. `style = {}`) to avoid TypeErrors when existing logic attempts to modify them (e.g., setting `animationDelay` during DOM iteration).
**Action:** When extracting render functions for performance testing, always ensure standard DOM interfaces used inside are properly stubbed to avoid runtime crashes.
