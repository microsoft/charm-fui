// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentTabTests } from './tab.test-harness.js';

new FluentTabTests().runTests(config => html` <fui-tab ${config}>one</fui-tab>`);
