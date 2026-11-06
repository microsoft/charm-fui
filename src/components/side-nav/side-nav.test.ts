// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSideNavTests } from './side-nav.test-harness.js';
import '../nav-item/index.js';

new FluentSideNavTests().runTests(
  config => html`
    <fui-side-nav ${config}>
      <fui-nav-item role="listitem">
        <span slot="label">Item 1</span>
        <span slot="icon">Icon</span>
      </fui-nav-item>
      <fui-nav-item role="listitem">
        <span slot="label">Item 2</span>
        <span slot="icon">Icon</span>
        <fui-nav-item><span slot="label">Child Item 2a</span></fui-nav-item>
        <fui-nav-item><span slot="label">Child Item 2b</span></fui-nav-item>
        <fui-nav-item><span slot="label">Child Item 2c</span></fui-nav-item>
      </fui-nav-item>
      <fui-nav-item role="listitem" expanded>
        <span slot="label">Item 3</span>
        <span slot="icon">Icon</span>
        <fui-nav-item role="listitem"><span slot="label">Child Item 3a</span></fui-nav-item>
        <fui-nav-item role="listitem"><span slot="label">Child Item 3b</span></fui-nav-item>
        <fui-nav-item role="listitem"><span slot="label">Child Item 3c</span></fui-nav-item>
      </fui-nav-item>

      <fui-nav-item role="listitem">
        <span slot="label">Item 4</span>
        <span slot="icon">Icon</span>
      </fui-nav-item>
    </fui-side-nav>
  `
);
