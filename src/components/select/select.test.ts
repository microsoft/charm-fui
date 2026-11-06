// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSelectTests } from './select.test-harness.js';

new FluentSelectTests().runTests(
  config =>
    html` <fui-select label="test-select" ${config}>
      <option value="">Option One</option>
    </fui-select>`
);
