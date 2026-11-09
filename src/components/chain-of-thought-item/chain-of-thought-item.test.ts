// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentChainOfThoughtItemTests } from './chain-of-thought-item.test-harness.js';

new FluentChainOfThoughtItemTests().runTests(
  config => html`<fui-chain-of-thought-item ${config}></fui-chain-of-thought-item>`
);
