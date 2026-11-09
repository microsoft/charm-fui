// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentTagTests } from './tag.test-harness.js';

new FluentTagTests().runTests(config => html`<fui-tag ${config}>Primary</fui-tag>`);
