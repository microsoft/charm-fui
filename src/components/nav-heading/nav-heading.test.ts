// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentNavHeadingTests } from './nav-heading.test-harness.js';
import '../side-nav/index.js';

new FluentNavHeadingTests().runTests(
  config => html`
    <fui-side-nav>
      <fui-nav-heading ${config}>Heading</fui-nav-heading>
    </fui-side-nav>
  `
);
