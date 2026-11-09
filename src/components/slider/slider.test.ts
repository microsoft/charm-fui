// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSliderTests } from './slider.test-harness.js';

new FluentSliderTests().runTests(config => html`<fui-slider label="slider" ${config}></fui-slider>`);
