## 2024-05-24 - Consolidating mixed DOM creation

**Learning:** Combining \`innerHTML +=\` accumulation with dynamic \`document.createElement\`/\`appendChild\` within identical or adjacent rendering loops creates unnecessary overhead. While replacing \`innerHTML +=\` alone is good, completely consolidating all DOM logic into a single pure string accumulator drastically reduces the number of operations and completely eliminates mid-render layout thrashing.
**Action:** When refactoring rendering bottlenecks, convert entire blocks of mixed DOM manipulation logic (both node creation and string injection) into unified string templates before doing a single final \`innerHTML\` assignment.
