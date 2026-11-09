// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../carousel-item/index.js';
import { FluentCarouselTests } from './carousel.test-harness.js';

new FluentCarouselTests().runTests(
  config => html`
    <fui-carousel ${config}>
      <fui-carousel-item id="item1">Slide one</fui-carousel-item>
      <fui-carousel-item id="item2">Slide two</fui-carousel-item>
      <fui-carousel-item id="item3">Slide three</fui-carousel-item>
    </fui-carousel>
  `
);
