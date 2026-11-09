// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentDividerTests } from './divider.test-harness.js';

new FluentDividerTests().runTests(config => html`<fui-divider ${config}></fui-divider>`);
