// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import { FluentScopedStylesTests } from './scoped-styles.test-harness.js';
import './index.js';
import '../button/index.js';

new FluentScopedStylesTests().runTests(config => html`<fui-scoped-styles ${config}></fui-scoped-styles>`);
