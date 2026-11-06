// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentCarouselNavTests } from './carousel-nav.test-harness.js';

new FluentCarouselNavTests().runTests(config => html`<fui-carousel-nav ${config}> </fui-carousel-nav> `);
