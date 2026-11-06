// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentOverflowTests } from './overflow.test-harness.js';

new FluentOverflowTests().runTests(
  config => html`
    <fui-overflow ${config}>
      <button style="width: 100px">one</button>
      <button style="width: 100px">two</button>
      <button style="width: 100px">three</button>
    </fui-overflow>
  `
);
