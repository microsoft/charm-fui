// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export const TREE_SELECTOR = 'fui-tree, cui-tree';
export const TREE_ITEM_SELECTOR = 'fui-tree-item, cui-tree-item';

export const DIRECT_CHILD_ITEMS_SELECTOR =
  ':scope > fui-tree-item[slot="tree-item"], :scope > cui-tree-item[slot="tree-item"]';

export const isTree = (el?: Element | null) => !!el && el.matches(TREE_SELECTOR);
export const isTreeItem = (el?: Element | null) => !!el && el.matches(TREE_ITEM_SELECTOR);
export const treeItemByValue = (value: string) =>
  `fui-tree-item[value="${CSS.escape(value)}"], cui-tree-item[value="${CSS.escape(value)}"]`;
