// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSwitchTests } from './switch.test-harness.js';

new FluentSwitchTests().runTests(config => html`<fui-switch label="switch" ${config}></fui-switch>`);
