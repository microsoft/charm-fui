// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../tree-item/index.js';
import { FluentTreeTests } from './tree.test-harness.js';

new FluentTreeTests().runTests(config => html`<fui-tree ${config}></fui-tree>`);
