// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentInputTests } from './input.test-harness.js';

new FluentInputTests().runTests(config => html`<fui-input label="Test" ${config}></fui-input>`);
