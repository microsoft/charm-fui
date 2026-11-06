// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentBadgeTests } from './badge.test-harness.js';

new FluentBadgeTests().runTests(config => html`<fui-badge ${config}></fui-badge>`);
