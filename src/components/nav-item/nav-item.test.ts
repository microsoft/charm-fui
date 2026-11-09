// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentNavItemTests } from './nav-item.test-harness.js';
import '../side-nav/index.js';

new FluentNavItemTests().runTests(
  config => html`
    <fui-side-nav>
      <fui-nav-item ${config}>
        <span slot="label">Item 1</span>
        <span slot="icon">Icon</span>
      </fui-nav-item>
    </fui-side-nav>
  `
);
