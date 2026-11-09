// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import '../menu-item/index.js';
import '../button/index.js';
import './index.js';
import { FluentMenuTests } from './menu.test-harness.js';

new FluentMenuTests().runTests(
  config =>
    html`<fui-menu ${config}>
      <fui-button slot="trigger" id="triggerId">click me</fui-button>
      <fui-menu-item role="menuitem">Item 1</fui-menu-item>
      <fui-menu-item role="menuitem">Item 2</fui-menu-item>
      <fui-menu-item role="menuitem">Item 3</fui-menu-item>
    </fui-menu>`
);
