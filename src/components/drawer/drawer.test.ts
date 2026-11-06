// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentDrawerTests } from './drawer.test-harness.js';

new FluentDrawerTests().runTests(
  config =>
    html`<fui-drawer ${config}>
      <p>default pane content</p>
      <fui-button id="toggleClose">Close</fui-button></fui-drawer
    >`
);
