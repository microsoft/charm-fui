// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import '../menu-item/index.js';
import '../menu-group/index.js';
import '../button/index.js';
import './index.js';
import { FluentMenuTests } from './menu-checkbox.test-harness.js';

new FluentMenuTests().runTests(
  config =>
    html`<fui-menu ${config} open>
      <fui-button slot="trigger" id="triggerId">click me</fui-button>
      <fui-menu-group select="multiple">
        <fui-menu-item role="menuitemcheckbox" checked="false">Checkbox Item 1</fui-menu-item>
        <fui-menu-item role="menuitemcheckbox" checked="true">Checkbox Item 2</fui-menu-item>
        <fui-menu-item role="menuitemcheckbox" checked="false">Checkbox Item 3</fui-menu-item>
      </fui-menu-group>
    </fui-menu>`
);
