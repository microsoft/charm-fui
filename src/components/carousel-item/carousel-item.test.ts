import { html } from '@open-wc/testing';
import './index.js';
import { FluentCarouselItemTests } from './carousel-item.test-harness.js';

new FluentCarouselItemTests().runTests(config => html` <fui-carousel-item ${config}> </fui-carousel-item> `);
