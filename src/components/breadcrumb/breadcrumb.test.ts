// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentBreadcrumbTests } from './breadcrumb.test-harness.js';

// new FluentBreadcrumbTests().runTests(config => html`<fui-breadcrumb ${config}></fui-breadcrumb>`);

new FluentBreadcrumbTests().runTests(
  config => html`
    <fui-breadcrumb navigation="circular" ${config}>
      <fui-breadcrumb-item role="listitem" id="item1"> item one </fui-breadcrumb-item>
      <fui-breadcrumb-item role="listitem" id="item2"> item two </fui-breadcrumb-item>
      <fui-breadcrumb-item role="listitem" id="item3"> item three </fui-breadcrumb-item>
    </fui-breadcrumb>
  `
);
