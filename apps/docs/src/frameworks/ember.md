# Ember.js image component

The `@responsive-image/ember` package provides a native [Ember.js](https://emberjs.com/) image component to render responsive images.

## Installation

In your application's directory:

::: code-group

```bash [npm]
npm install @responsive-image/ember
```

```bash [yarn]
yarn add @responsive-image/ember
```

```bash [pnpm]
pnpm add @responsive-image/ember
```

:::

## Image component

The addon provides a `<ResponsiveImage>` component for rendering the set of images, taking [local images](#local-images) or [remote images](#remote-images) as the `@src` input. Please refer to the main [image component](../usage/component.md) guide for all details and supported arguments!

## Local images

To process [local images](../usage/local-images.md) you will need to setup one of the [build plugins](../build/index.md) depending on your app's setup.

### Embroider + Vite

For an Ember app running on the latest Polaris edition setup using Embroider and Vite (assuming you use the [app v2 blueprint](https://github.com/embroider-build/app-blueprint)), you need to add the image plugins provided by `@responsive-image/vite-plugin` to the `plugins` array of your `vite.config.mjs`:

```js
import { defineConfig } from 'vite';
import { responsiveImage } from '@responsive-image/vite-plugin';

export default defineConfig({
  // other config...
  plugins: [
    // all your other Ember/Vite plugins ...
    responsiveImage(),
  ],
});
```

> [!IMPORTANT]
> For more information on how to configure `@responsive-image/vite-plugin` and `responsiveImage()` refer to the [Vite plugin](../build/vite.md) documentation.

### Classic build with ember-auto-import

In a classic build with ember-auto-import (make sure you are at least on version 2.7.1!), we use the [webpack plugin](../build/webpack.md) to pass the custom webpack config to the `autoImport` options:

```js
// ember-cli-build.js
let app = new EmberApp(defaults, {
  autoImport: {
    allowAppImports: ['images/**/*'],
    webpack: {
      module: {
        rules: [
          {
            resourceQuery: /responsive/,
            use: require('@responsive-image/webpack').responsiveImage(),
          },
        ],
      },
    },
  },
});
```

> [!IMPORTANT]
> For more information on how to configure `@responsive-image/webpack` and `responsiveImage()` refer to the [webpack plugin](../build/webpack.md) documentation.

> [!Note]
> Note the use of [`allowAppImports`](https://github.com/embroider-build/ember-auto-import#app-imports) here, which is a way to make the build use ember-auto-import and thus Webpack to handle the files configured by the glob pattern of this configuration option. You can place the images files in a central subfolder under `/app`, like `app/images` as in this example, or even colocate them next to other JavaScript files by targeting specific image extensions instead of certain folders (e.g. `**/*/*.jpg`). Either way make sure that image files you import for use by `@responsive-image/ember` are correctly covered by at least one glob pattern passed to `allowAppImports`!

### Embroider + webpack

To apply this configuration to an Embroider-powered Ember app, edit your `ember-cli-build.js` file and pass the Webpack config using the [options argument of `compatBuild`](https://github.com/embroider-build/embroider?tab=readme-ov-file#options):

```js
const { Webpack } = require('@embroider/webpack');
return require('@embroider/compat').compatBuild(app, Webpack, {
  packagerOptions: {
    webpackConfig: {
      module: {
        rules: [
          {
            resourceQuery: /responsive/,
            use: require('@responsive-image/webpack').responsiveImage(),
          },
        ],
      },
    },
  },
});
```

> [!IMPORTANT]
> For more information on how to configure `@responsive-image/webpack` and `responsiveImage()` refer to the [webpack plugin](../build/webpack.md) documentation.

## Remote images

The `@responsibe-image/cdn` package provides multiple helper functions to support [remote images](../usage/remote-images.md) served from different image CDNs for use with the `<responsive-image/>` component.

Please refer to the [image CDN](../cdn/index.md) guide for details on all supported options and examples of the respective image CDN.

## HBS templates

This addon assumes you use modern gjs/gts templates (aka [template tag](https://guides.emberjs.com/release/components/template-tag-format/)) in your application. Should you still use legacy hbs templates, then follow this guide for how to make this work nevertheless.

For components to be resolveable from an hbs template, that has no imports but refers to components basically as strings, the component module needs to be in the expected path of your app: `app/components/name-of-component.js`, with a default export exposing the component class. That is where you would put your app's own components as well. But addons can make use of a special feature - "app re-exports" - to magically put their components in that place - virtually at build-time, not where you can see it.

So with `@responsive-image/ember` suport for that magic gone, you would have to prove that re-export manually. Luckily, it is only for the one component this addon exposes. Add this file to you app:

```js
// app/components/responsive-image.js
export { ResponsiveImage as default } from '@responsive-image/ember';
```

The same goes for helpers when you use an [Image CDN](../cdn/index.md), re-export the function from the `@responsive-image/cdn` package (add it to your app's dependencies!) in the conventional helper location, e.g.:

```js
// app/helpers/responsive-image-cloudinary.js
export { cloudinary as default } from '@responsive-image/cdn';
```

## TypeScript and Glint

All components and helpers have proper [Glint](https://github.com/typed-ember/glint) types, which allow you to get strict type checking in your templates.

If you are still using HBS templates (also see the section above) with Glint v1, you would need to add the component and/or Image CDN helpers to your template registry manually:

```ts
import '@glint/environment-ember-loose';

import type { ResponsiveImage } from '@responsive-image/ember';

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'responsive-image': typeof ResponsiveImage;
  }
}
```

If you are using one of the [build plugins](../build/index.md), also make sure to have the necessary ambient declaration for image imports in place as described [here](../usage/local-images.md#typescript)!
