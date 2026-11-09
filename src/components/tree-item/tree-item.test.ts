// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import '../tree/index.js';
import { FluentTreeItemTests } from './tree-item.test-harness.js';

new FluentTreeItemTests().runTests(
  config => html`
    <fui-tree>
      <fui-tree-item ${config} id="test-item">
        Parent Tree Item
        <fui-tree-item slot="tree-item" id="child1">
          Child Item 1
          <fui-tree-item slot="tree-item" id="grandchild1"> Grandchild Item 1 </fui-tree-item>
        </fui-tree-item>
        <fui-tree-item slot="tree-item" id="child2"> Child Item 2 </fui-tree-item>
      </fui-tree-item>
      <fui-tree-item> Sibling Tree Item </fui-tree-item>
    </fui-tree>
  `
);
