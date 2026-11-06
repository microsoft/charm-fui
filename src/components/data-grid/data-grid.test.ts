// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentDataGridTests } from './data-grid.test-harness.js';

new FluentDataGridTests().runTests(config => html`<fui-data-grid ${config}></fui-data-grid>`);
