// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import '../tab/index.js';
import '../tab-panel/index.js';
import './index.js';
import { FluentTabsTests, FluentDisabledTabsTests } from './tabs.test-harness.js';

new FluentTabsTests().runTests(
  config =>
    html` <fui-tabs ${config}>
      <fui-tab id="tab-1">one</fui-tab>
      <fui-tab id="tab-2">two</fui-tab>
      <fui-tab id="tab-3">three <span>child</span></fui-tab>
      <fui-tab id="tab-4">four</fui-tab>
      <fui-tab id="tab-5">five</fui-tab>
      <fui-tab id="tab-6">six</fui-tab>
      <fui-tab-panel id="panel-1">panel one</fui-tab-panel>
      <fui-tab-panel id="panel-2">panel two</fui-tab-panel>
      <fui-tab-panel id="panel-3">panel three</fui-tab-panel>
      <fui-tab-panel id="panel-4">panel four</fui-tab-panel>
      <fui-tab-panel id="panel-5">panel five</fui-tab-panel>
      <fui-tab-panel id="panel-6">panel six</fui-tab-panel>
    </fui-tabs>`
);

// disabled specific tests that need the disabled attribute applied before the first render
new FluentDisabledTabsTests().runTests(
  config =>
    html` <fui-tabs ${config}>
      <fui-tab id="tab-1" disabled>one</fui-tab>
      <fui-tab id="tab-2">two</fui-tab>
      <fui-tab id="tab-3">three <span>child</span></fui-tab>
      <fui-tab id="tab-4">four</fui-tab>
      <fui-tab id="tab-5">five</fui-tab>
      <fui-tab id="tab-6">six</fui-tab>
      <fui-tab-panel id="panel-1">panel one</fui-tab-panel>
      <fui-tab-panel id="panel-2">panel two</fui-tab-panel>
      <fui-tab-panel id="panel-3">panel three</fui-tab-panel>
      <fui-tab-panel id="panel-4">panel four</fui-tab-panel>
      <fui-tab-panel id="panel-5">panel five</fui-tab-panel>
      <fui-tab-panel id="panel-6">panel six</fui-tab-panel>
    </fui-tabs>`
);
