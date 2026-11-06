// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentToolbarTests } from './toolbar.test-harness.js';

new FluentToolbarTests().runTests(config => html`<fui-toolbar ${config}> </fui-toolbar>`);
