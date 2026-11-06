// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../button/index.js';

import {
  FluentButtonGroupTests,
  FluentNoDropdownButtonGroupTests,
  FluentButtonGroupNestedToolbarTests,
} from './button-group.test-harness.js';

new FluentButtonGroupTests().runTests(
  config =>
    html`<fui-button-group ${config}>
      <fui-button>Button 1</fui-button>
      <fui-button>Button 2</fui-button>
      <fui-menu>
        <fui-button slot="trigger">Button 3</fui-button>
        <fui-menu-item>Item 1</fui-menu-item>
        <fui-menu-item>Item 2</fui-menu-item>
      </fui-menu>
      <fui-button>Button 4</fui-button>
    </fui-button-group>`
);
new FluentNoDropdownButtonGroupTests().runTests(
  config =>
    html`<fui-button-group ${config}>
      <fui-button>Button 1</fui-button>
      <fui-button>Button 2</fui-button>
      <fui-button>Button 3</fui-button>
      <fui-button>Button 4</fui-button>
    </fui-button-group>`
);

new FluentButtonGroupNestedToolbarTests().runTests(
  config =>
    html`<fui-button-group ${config}>
      <fui-button-group>
        <fui-button>Button 1</fui-button>
        <fui-button>Button 2</fui-button>
      </fui-button-group>
      <fui-button-group>
        <fui-button>Button 3</fui-button>
        <fui-button>Button 4</fui-button>
      </fui-button-group>
    </fui-button-group>`
);
