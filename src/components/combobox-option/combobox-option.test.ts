// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../combobox/index.js';
import { FluentComboboxOptionTests } from './combobox-option.test-harness.js';

new FluentComboboxOptionTests().runTests(
  config => html`
    <fui-combobox label="Options">
      <fui-combobox-option ${config} value="test-option"> Test Option </fui-combobox-option>
    </fui-combobox>
  `
);
