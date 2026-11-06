// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentRadioGroupTests } from './radio-group.test-harness.js';

new FluentRadioGroupTests().runTests(
  config =>
    html`<fui-radio-group label="Select an option" ${config}>
      <fui-radio name="option" value="1" id="radio1">Option 1</fui-radio>
      <fui-radio name="option" value="2" id="radio2">Option 2</fui-radio>
      <fui-radio name="option" value="3" id="radio3">Option 3</fui-radio>
    </fui-radio-group>`
);
