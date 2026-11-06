// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentMenuItemTests } from './menu-item.test-harness.js';

new FluentMenuItemTests().runTests(config => html`<fui-menu-item tabindex="0" ${config}>Menu Item</fui-menu-item>`);
