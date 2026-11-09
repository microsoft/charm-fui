// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentComboboxOptionGroupTests } from './combobox-option-group.test-harness.js';

new FluentComboboxOptionGroupTests().runTests(
  config => html`
    <fui-combobox-option-group ${config} label="Test Group">
      <fui-combobox-option value="opt-1">Option 1</fui-combobox-option>
      <fui-combobox-option value="opt-2">Option 2</fui-combobox-option>
    </fui-combobox-option-group>
  `
);
