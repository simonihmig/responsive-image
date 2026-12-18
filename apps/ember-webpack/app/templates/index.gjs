import { ResponsiveImage } from '@responsive-image/ember';
import {
  autorender,
  bunny,
  cloudinary,
  fastly,
  imgix,
  netlify,
} from '@responsive-image/cdn';

<template>
  <h1>ResponsiveImage for Ember</h1>

  <h2>Netlify</h2>

  <ResponsiveImage
    @src={{netlify "aurora-original.jpg" aspectRatio=1.4971927636}}
    data-test-netlify-image
  />

  <h2>Cloudinary</h2>

  <ResponsiveImage
    @src={{cloudinary "aurora-original_w0sk6h" aspectRatio=1.4971927636}}
    data-test-cloudinary-image
  />

  <h2>Autorender</h2>

  <ResponsiveImage
    @src={{autorender "ar-juice.jpg"}}
    data-test-autorender-image
  />

  <h2>Fastly</h2>

  <ResponsiveImage @src={{fastly "image.webp" aspectRatio=2}} />

  <h2>Bunny Optimizer</h2>

  <ResponsiveImage
    @src={{bunny "aurora-original.jpg" aspectRatio=1.4971927636}}
    data-test-bunny-image
  />

  <h2>imgix</h2>

  <ResponsiveImage
    @src={{imgix "aurora-original.jpg" aspectRatio=1.4971927636}}
    data-test-imgix-image
  />

  <h2>Local</h2>

  <ResponsiveImage
    @src={{@controller.image}}
    data-test-local-image="responsive"
  />
  <ResponsiveImage
    @src={{@controller.image}}
    @width={{320}}
    data-test-local-image="fixed"
  />
  <ResponsiveImage
    @src={{@controller.imageLqipColor}}
    @width={{320}}
    data-test-local-image="fixed,lqip-color"
  />
  <ResponsiveImage
    @src={{@controller.imageLqipInline}}
    @width={{320}}
    data-test-local-image="fixed,lqip-inline"
  />
  <ResponsiveImage
    @src={{@controller.imageLqipBlurhash}}
    @width={{320}}
    data-test-local-image="fixed,lqip-blurhash"
  />
  <ResponsiveImage
    @src={{@controller.imageLqipThumbhash}}
    @width={{320}}
    data-test-local-image="fixed,lqip-thumbhash"
  />
  <ResponsiveImage
    @src={{@controller.imageGray}}
    @width={{320}}
    data-test-local-image="fixed,grayscale"
  />
  <ResponsiveImage
    @src={{@controller.imagePortrait}}
    @width={{320}}
    data-test-local-image="fixed,aspect"
  />
</template>
