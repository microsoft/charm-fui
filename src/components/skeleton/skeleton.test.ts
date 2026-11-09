// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentSkeletonTests } from './skeleton.test-harness.js';

new FluentSkeletonTests().runTests(config => html`<fui-skeleton ${config}></fui-skeleton>`);
