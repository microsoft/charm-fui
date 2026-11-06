// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentMenuGroupTests } from './menu-group.test-harness.js';

new FluentMenuGroupTests().runTests(config => html`<fui-menu-group ${config}>Menu Group</fui-menu-group>`);
