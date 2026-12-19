---
'@responsive-image/solid': patch
'@responsive-image/react': patch
'@responsive-image/vue': patch
'@responsive-image/svelte': patch
'@responsive-image/ember': patch
'@responsive-image/wc': patch
---

Keep `content-visibility: auto` on fixed responsive images only. Skipping layout for responsive images could shift content when the image loads.
