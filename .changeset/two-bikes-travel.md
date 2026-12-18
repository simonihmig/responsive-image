---
"@responsive-image/ember": major
---

Drop support for app re-exports in HBS templates

The addon only provides first class support for modern GJS/GTS templates, direct support for HBS templates has been dropped. Resolving the image component or Image CDN helpers in HBS templates through the addon's app re-exports does not work anymore, out of the box.

If you still use HBS templates, you can provide the app re-exports manually, see the [Ember docs](https://responsive-image.dev/frameworks/ember) for how to make this work.
