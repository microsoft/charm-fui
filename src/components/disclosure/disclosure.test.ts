// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentDisclosureTests } from './disclosure.test-harness.js';

new FluentDisclosureTests().runTests(
  config =>
    html`<fui-disclosure ${config}><button slot="trigger">Heading</button>Content Expand Region</fui-disclosure>`
);
