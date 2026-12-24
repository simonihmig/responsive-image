---
'@responsive-image/vite-plugin': patch
---

Pre-bundle `@responsive-image/core` so generated image modules do not trigger a second dependency optimization pass on the first dev start.
