// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentProgressBarTests } from './progress-bar.test-harness.js';

new FluentProgressBarTests().runTests(
  config => html`<fui-progress-bar label="progress bar" ${config}></fui-progress-bar>`
);
