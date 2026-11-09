// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentDialogTests } from './dialog.test-harness.js';

new FluentDialogTests().runTests(config => html`<fui-dialog ${config}></fui-dialog>`);
