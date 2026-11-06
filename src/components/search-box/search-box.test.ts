// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSearchBoxTests } from './search-box.test-harness.js';

new FluentSearchBoxTests().runTests(config => html`<fui-search-box ${config} label="Search box"></fui-search-box>`);
