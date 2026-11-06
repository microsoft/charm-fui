// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentTextAreaTests } from './text-area.test-harness.js';

new FluentTextAreaTests().runTests(
  config => html` <fui-text-area label="label" ${config}><span slot="help-text">Help text</span></fui-text-area>`
);
