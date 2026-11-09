// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentCardTests } from './card.test-harness.js';

new FluentCardTests().runTests(config => html`<fui-card ${config}></fui-card>`);
