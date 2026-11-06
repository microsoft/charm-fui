// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentPushPaneTests } from './push-pane.test-harness.js';

new FluentPushPaneTests().runTests(config => html`<fui-push-pane ${config}></fui-push-pane>`);
