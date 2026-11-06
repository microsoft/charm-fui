// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentChainOfThoughtTests } from './chain-of-thought.test-harness.js';

new FluentChainOfThoughtTests().runTests(config => html`<fui-chain-of-thought ${config}></fui-chain-of-thought>`);
