// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentTooltipTests } from './tooltip.test-harness.js';

new FluentTooltipTests().runTests(
  config => html`<fui-tooltip content="This is a tooltip" ${config}><button>Hover me</button></fui-tooltip>`
);
