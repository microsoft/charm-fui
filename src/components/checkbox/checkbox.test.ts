// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentCheckboxTests } from './checkbox.test-harness.js';

new FluentCheckboxTests().runTests(config => html`<fui-checkbox label="test" ${config}></fui-checkbox>`);
