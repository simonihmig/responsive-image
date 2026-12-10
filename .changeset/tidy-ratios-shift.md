---
'@responsive-image/build-utils': patch
---

Preserve the exact image aspect ratio instead of rounding it to two decimals

The rounded ratio made the generated width and height attributes reserve a slightly different box than the decoded image. An 800x685 image rendered 384px wide reserved 328px instead of 329px, so the layout shifted by a pixel once the image loaded. The full-precision ratio now derives the same height as the image itself.
