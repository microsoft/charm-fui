// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentAccordionItemTests } from './accordion-item.test-harness.js';

new FluentAccordionItemTests().runTests(
  config => html`<fui-accordion-item ${config}><span slot="heading">button</span></fui-accordion-item>`
);
