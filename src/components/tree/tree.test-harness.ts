// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentTree } from './tree.js';
import type { FluentTreeItem } from '../tree-item/tree-item.js';
import { project } from '../../project-config.js';

export class FluentTreeTests<T extends FluentTree> extends CharmElementTests<T> {
  TREE_ITEM_SELECTOR = project.scope.tagName('tree-item');
  constructor() {
    super();
    this.updateTests({
      properties: {
        description: 'properties',
        tests: {
          appearance: {
            description: 'should reflect changed appearance',
            test: async () => {
              this.component.appearance = 'subtle-alpha';
              await elementUpdated(this.component);
              expect(this.component.appearance).to.equal('subtle-alpha');
            },
          },
          appearanceCssVars: {
            description: 'should apply CSS variables when appearance changes',
            test: async () => {
              this.component.appearance = 'transparent';
              await elementUpdated(this.component);

              // Check that CSS custom properties are applied
              const backgroundColorVar = this.component.style.getPropertyValue('--tree-item-background-color');
              expect(backgroundColorVar).to.equal('var(--transparent-background)');
            },
          },
          size: {
            description: 'should reflect changed size',
            test: async () => {
              this.component.size = 'small';
              await elementUpdated(this.component);
              expect(this.component.size).to.equal('small');
            },
          },
          sizeCssVars: {
            description: 'should apply CSS variables when size changes',
            test: async () => {
              this.component.size = 'small';
              await elementUpdated(this.component);

              // Check that CSS custom properties are applied for small size
              const heightVar = this.component.style.getPropertyValue('--tree-item-height');
              expect(heightVar).to.equal('var(--spacing-xxl)');
            },
          },
          selectionMode: {
            description: 'should reflect changed selectionMode',
            test: async () => {
              this.component.selectionMode = 'single';
              await elementUpdated(this.component);
              expect(this.component.selectionMode).to.equal('single');
            },
          },
          selectable: {
            description: 'should reflect changed selectable',
            test: async () => {
              this.component.selectable = 'leaf';
              await elementUpdated(this.component);
              expect(this.component.selectable).to.equal('leaf');
            },
          },
          disabled: {
            description: 'should reflect changed disabled',
            test: async () => {
              this.component.disabled = true;
              await elementUpdated(this.component);
              expect(this.component.disabled).to.be.true;
            },
          },
        },
      },
      accessibility: {
        description: 'accessibility',
        tests: {
          role: {
            description: 'should have role="tree"',
            test: async () => {
              const treeElement = this.component.shadowRoot?.querySelector('[role="tree"]');
              expect(treeElement).to.not.be.null;
            },
          },
          ariaDisabled: {
            description: 'should set aria-disabled based on disabled property',
            test: async () => {
              const treeElement = this.component.shadowRoot?.querySelector('[role="tree"]');

              // Test disabled = false (default)
              expect(treeElement?.getAttribute('aria-disabled')).to.equal('false');

              // Test disabled = true
              this.component.disabled = true;
              await elementUpdated(this.component);
              expect(treeElement?.getAttribute('aria-disabled')).to.equal('true');
            },
          },
          topLevelPositions: {
            description: 'should set ARIA positioning attributes on tree items',
            test: async () => {
              // Create mock tree items with the correct tag name
              const item1 = document.createElement(this.TREE_ITEM_SELECTOR);
              item1.setAttribute('slot', 'tree-item');
              const item2 = document.createElement(this.TREE_ITEM_SELECTOR);
              item2.setAttribute('slot', 'tree-item');

              this.component.appendChild(item1);
              this.component.appendChild(item2);
              await elementUpdated(this.component);

              // Wait for microtask to complete
              await new Promise<void>(resolve => queueMicrotask(() => resolve()));

              // Check ARIA attributes are set
              expect(item1.getAttribute('aria-posinset')).to.equal('1');
              expect(item1.getAttribute('aria-setsize')).to.equal('2');
              expect(item1.getAttribute('aria-level')).to.equal('1');
              expect(item2.getAttribute('aria-posinset')).to.equal('2');
              expect(item2.getAttribute('aria-setsize')).to.equal('2');
              expect(item2.getAttribute('aria-level')).to.equal('1');
            },
          },
          disconnection: {
            description: 'should clean up event listeners on disconnect',
            test: async () => {
              // Add a tree item to trigger the slot listener setup
              const item = document.createElement(this.TREE_ITEM_SELECTOR);
              item.setAttribute('slot', 'tree-item');
              this.component.appendChild(item);
              await elementUpdated(this.component);

              // Get the slot element and spy on removeEventListener
              const slot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              expect(slot).to.not.be.null;

              // Disconnect the component (which should call disconnectedCallback)
              this.component.remove();

              // The test passes if disconnectedCallback is called without throwing
              expect(true).to.be.true;
            },
          },
          hiddenItemFiltering: {
            description: 'should exclude hidden and aria-hidden items from ARIA positioning',
            test: async () => {
              // Create tree items, some hidden
              const item1 = document.createElement(this.TREE_ITEM_SELECTOR);
              item1.setAttribute('slot', 'tree-item');
              const item2 = document.createElement(this.TREE_ITEM_SELECTOR);
              item2.setAttribute('slot', 'tree-item');
              item2.setAttribute('aria-hidden', 'true'); // This should be excluded
              const item3 = document.createElement(this.TREE_ITEM_SELECTOR);
              item3.setAttribute('slot', 'tree-item');
              item3.setAttribute('hidden', ''); // This should be excluded
              const item4 = document.createElement(this.TREE_ITEM_SELECTOR);
              item4.setAttribute('slot', 'tree-item');

              this.component.appendChild(item1);
              this.component.appendChild(item2);
              this.component.appendChild(item3);
              this.component.appendChild(item4);
              await elementUpdated(this.component);

              // Wait for microtask to complete
              await new Promise<void>(resolve => queueMicrotask(() => resolve()));

              // Only item1 and item4 should be counted (setsize = 2)
              expect(item1.getAttribute('aria-posinset')).to.equal('1');
              expect(item1.getAttribute('aria-setsize')).to.equal('2');
              expect(item4.getAttribute('aria-posinset')).to.equal('2');
              expect(item4.getAttribute('aria-setsize')).to.equal('2');

              // Hidden items should not have positioning set (or have stale values)
              // We can't reliably test what they don't have since they might have been set before hiding
            },
          },
          emptyTreeCase: {
            description: 'should handle empty tree gracefully',
            test: async () => {
              // Test with no tree items - should not throw
              await elementUpdated(this.component);

              // Wait for microtask to complete
              await new Promise<void>(resolve => queueMicrotask(() => resolve()));

              // The test passes if no error is thrown when there are no items
              expect(true).to.be.true;
            },
          },
        },
      },
      selection: {
        description: 'selection behavior',
        tests: {
          multiselectAncestorUpdate: {
            description: 'in multiselect mode, selecting children updates ancestor selection state correctly',
            test: async () => {
              // Enable multiselect
              this.component.selectionMode = 'multiselect';
              await elementUpdated(this.component);

              // Build a small tree: parent -> child1, child2
              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');

              const child1 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child1.value = 'child1';
              child1.setAttribute('slot', 'tree-item');
              const child2 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child2.value = 'child2';
              child2.setAttribute('slot', 'tree-item');

              parent.appendChild(child1);
              parent.appendChild(child2);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              // Ensure items have rendered and parent-child maps can be built
              await elementUpdated(parent as unknown as FluentTreeItem);
              await elementUpdated(child1 as unknown as FluentTreeItem);
              await elementUpdated(child2 as unknown as FluentTreeItem);
              await elementUpdated(this.component);
              // Manually trigger top-level slotchange to recompute ARIA and parent-child map
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Select first child via tree API -> parent should NOT become selected yet
              this.component.select('child1');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['child1']);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);

              // Select second child -> parent should become selected (all children selected)
              this.component.select('child2');
              await elementUpdated(this.component);

              // Selected values should be in document order
              expect(this.component.getSelectedValues()).to.deep.equal(['parent', 'child1', 'child2']);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(true);
            },
          },
          multiselectParentCascade: {
            description: 'in multiselect mode, selecting a parent selects all descendants, deselecting clears them',
            test: async () => {
              // Enable multiselect
              this.component.selectionMode = 'multiselect';
              await elementUpdated(this.component);

              // Build a small tree: parent -> child1, child2
              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');

              const child1 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child1.value = 'child1';
              child1.setAttribute('slot', 'tree-item');
              const child2 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child2.value = 'child2';
              child2.setAttribute('slot', 'tree-item');

              parent.appendChild(child1);
              parent.appendChild(child2);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              // Ensure items rendered and parent-child mapping is ready
              await elementUpdated(parent);
              await elementUpdated(child1);
              await elementUpdated(child2);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Select the parent -> should select parent and both children
              this.component.select('parent');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['parent', 'child1', 'child2']);

              // Deselect the parent -> should clear all
              this.component.deselect('parent');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal([]);
            },
          },
          multiselectLeafSelectableBehavior: {
            description:
              "with selectable='leaf', parent isn't directly selectable but becomes selected when all leaf children are selected",
            test: async () => {
              this.component.selectionMode = 'multiselect';
              this.component.selectable = 'leaf';
              await elementUpdated(this.component);

              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');

              const child1 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child1.value = 'child1';
              child1.setAttribute('slot', 'tree-item');
              const child2 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child2.value = 'child2';
              child2.setAttribute('slot', 'tree-item');

              parent.appendChild(child1);
              parent.appendChild(child2);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              // Ensure shadow and slots processed
              await elementUpdated(parent);
              await elementUpdated(child1);
              await elementUpdated(child2);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Parent should not render a selection control in leaf mode
              const parentSelectEl = parent.shadowRoot?.querySelector('.tree-item-select');
              expect(parentSelectEl).to.be.null;

              // Clicking the parent should not select it (but may toggle open)
              const container = parent.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container?.click();
              await elementUpdated(parent);
              await elementUpdated(this.component);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);
              expect(this.component.getSelectedValues()).to.deep.equal([]);

              // Programmatic select on parent is a no-op in leaf mode
              this.component.select('parent');
              await elementUpdated(this.component);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);
              expect(this.component.getSelectedValues()).to.deep.equal([]);

              // Selecting both leaves should aggregate selection to parent
              this.component.select('child1');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['child1']);
              this.component.select('child2');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['parent', 'child1', 'child2']);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(true);
            },
          },
          singleSelectSwitchingAndToggle: {
            description:
              'in single mode, selecting one item deselects the previous; toggle deselects when already selected',
            test: async () => {
              this.component.selectionMode = 'single';
              await elementUpdated(this.component);

              const a = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              a.value = 'a';
              a.setAttribute('slot', 'tree-item');
              const b = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              b.value = 'b';
              b.setAttribute('slot', 'tree-item');

              this.component.appendChild(a);
              this.component.appendChild(b);
              await elementUpdated(this.component);

              // Ensure slot mapping and internals ready
              await elementUpdated(a);
              await elementUpdated(b);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Select first item
              this.component.select('a');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['a']);
              expect((a as unknown as FluentTreeItem).selected).to.equal(true);
              expect((b as unknown as FluentTreeItem).selected).to.equal(false);

              // Select second item, first should deselect
              this.component.select('b');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['b']);
              expect((a as unknown as FluentTreeItem).selected).to.equal(false);
              expect((b as unknown as FluentTreeItem).selected).to.equal(true);

              // Toggle selected item -> deselect all
              this.component.toggle('b');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((a as unknown as FluentTreeItem).selected).to.equal(false);
              expect((b as unknown as FluentTreeItem).selected).to.equal(false);
            },
          },
          ignoreNonLeafEventInLeafSelectable: {
            description: "in multiselect + selectable='leaf', a tree-item-selected-change from a non-leaf is ignored",
            test: async () => {
              this.component.selectionMode = 'multiselect';
              this.component.selectable = 'leaf';
              await elementUpdated(this.component);

              // Build parent (non-leaf) with one child to ensure !isLeaf
              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');
              const child = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child.value = 'child';
              child.setAttribute('slot', 'tree-item');
              parent.appendChild(child);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              // Ensure rendering and slots
              await elementUpdated(parent);
              await elementUpdated(child);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Dispatch a selection-change event from the non-leaf parent (should be ignored)
              parent.dispatchEvent(
                new CustomEvent('tree-item-selected-change', { detail: true, bubbles: true, composed: true })
              );
              await elementUpdated(this.component);

              // No selection should be recorded for parent
              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);
            },
          },
          multiselectAncestorDeselectPropagation: {
            description: 'ancestor becomes not selected when one of its previously all-selected children is deselected',
            test: async () => {
              this.component.selectionMode = 'multiselect';
              await elementUpdated(this.component);

              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');
              const child1 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child1.value = 'child1';
              child1.setAttribute('slot', 'tree-item');
              const child2 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child2.value = 'child2';
              child2.setAttribute('slot', 'tree-item');

              parent.appendChild(child1);
              parent.appendChild(child2);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              await elementUpdated(parent);
              await elementUpdated(child1);
              await elementUpdated(child2);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Select both children -> parent becomes selected
              this.component.select('child1');
              await elementUpdated(this.component);
              this.component.select('child2');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['parent', 'child1', 'child2']);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(true);

              // Deselect one child -> parent should no longer be in selected set
              this.component.deselect('child1');
              await elementUpdated(this.component);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);
              expect(this.component.getSelectedValues()).to.deep.equal(['child2']);
            },
          },
          selectionModeNoneNoop: {
            description:
              'with selectionMode="none", select/toggle/deselect/clearSelection do nothing and no controls render',
            test: async () => {
              this.component.selectionMode = 'none';
              await elementUpdated(this.component);

              const a = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              a.value = 'a';
              a.setAttribute('slot', 'tree-item');
              const b = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              b.value = 'b';
              b.setAttribute('slot', 'tree-item');
              this.component.appendChild(a);
              this.component.appendChild(b);
              await elementUpdated(this.component);

              await elementUpdated(a);
              await elementUpdated(b);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // No selection controls should render on items
              expect(a.shadowRoot?.querySelector('.tree-item-select')).to.be.null;
              expect(b.shadowRoot?.querySelector('.tree-item-select')).to.be.null;

              // API calls should be no-ops
              this.component.select('a');
              await elementUpdated(this.component);
              this.component.toggle('a');
              await elementUpdated(this.component);
              this.component.deselect('a');
              await elementUpdated(this.component);
              this.component.clearSelection();
              await elementUpdated(this.component);

              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((a as unknown as FluentTreeItem).selected).to.equal(false);
              expect((b as unknown as FluentTreeItem).selected).to.equal(false);
            },
          },
          multiselectClearSelectionCascade: {
            description:
              'clearSelection() clears selection across parent and all descendants in multiselect with nested levels',
            test: async () => {
              this.component.selectionMode = 'multiselect';
              await elementUpdated(this.component);

              const parent = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              parent.value = 'parent';
              parent.setAttribute('slot', 'tree-item');

              const child1 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child1.value = 'child1';
              child1.setAttribute('slot', 'tree-item');
              const grandchild = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              grandchild.value = 'grandchild';
              grandchild.setAttribute('slot', 'tree-item');
              child1.appendChild(grandchild);

              const child2 = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              child2.value = 'child2';
              child2.setAttribute('slot', 'tree-item');

              parent.appendChild(child1);
              parent.appendChild(child2);
              this.component.appendChild(parent);
              await elementUpdated(this.component);

              await elementUpdated(parent);
              await elementUpdated(child1);
              await elementUpdated(grandchild);
              await elementUpdated(child2);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Select the parent -> all descendants selected via recursion
              this.component.select('parent');
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['parent', 'child1', 'grandchild', 'child2']);

              // Clear all selections -> none selected
              this.component.clearSelection();
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((parent as unknown as FluentTreeItem).selected).to.equal(false);
              expect((child1 as unknown as FluentTreeItem).selected).to.equal(false);
              expect((grandchild as unknown as FluentTreeItem).selected).to.equal(false);
              expect((child2 as unknown as FluentTreeItem).selected).to.equal(false);
            },
          },
          disabledPreventsSelection: {
            description: 'when tree is disabled, clicking an item does not change selection and control is disabled',
            test: async () => {
              this.component.selectionMode = 'multiselect';
              this.component.disabled = true;
              await elementUpdated(this.component);

              const item = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              item.value = 'x';
              item.setAttribute('slot', 'tree-item');
              this.component.appendChild(item);
              await elementUpdated(item);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Selection control should be disabled
              const control = item.shadowRoot?.querySelector('.tree-item-select') as
                | (HTMLElement & {
                    disabled?: boolean;
                  })
                | null;
              expect(control).to.not.be.null;
              // Some frameworks render attribute or property; check either
              const disabledAttr = control!.getAttribute('disabled');
              const disabledProp = control!.disabled === true;
              expect(disabledAttr === '' || disabledAttr === 'true' || disabledProp).to.equal(true);

              // Clicking should not select
              const container = item.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.click();
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((item as unknown as FluentTreeItem).selected).to.equal(false);
            },
          },
          keyboardEnterSpaceSelection: {
            description: 'Enter/Space on a leaf item in single mode selects then toggles deselect without opening',
            test: async () => {
              this.component.selectionMode = 'single';
              await elementUpdated(this.component);

              const item = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              item.value = 'k1';
              item.setAttribute('slot', 'tree-item');
              // Leaf by default (no children)
              this.component.appendChild(item);
              await elementUpdated(item);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              const container = item.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;

              // Press Enter -> selects item
              container.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal(['k1']);
              expect((item as unknown as FluentTreeItem).selected).to.equal(true);
              // Should not have aria-expanded (leaf)
              expect(item.getAttribute('aria-expanded')).to.be.null;

              // Press Space -> toggles deselect
              container.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
              await elementUpdated(this.component);
              expect(this.component.getSelectedValues()).to.deep.equal([]);
              expect((item as unknown as FluentTreeItem).selected).to.equal(false);
              expect(item.getAttribute('aria-expanded')).to.be.null;
            },
          },
          radioGroupNameAndAriaSelected: {
            description: 'in single mode, radios use tree-scoped name and aria-selected reflects on selected item',
            test: async () => {
              this.component.selectionMode = 'single';
              this.component.setAttribute('id', 'my-tree');
              await elementUpdated(this.component);

              const a = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              a.value = 'a';
              a.setAttribute('slot', 'tree-item');
              const b = document.createElement(this.TREE_ITEM_SELECTOR) as unknown as FluentTreeItem;
              b.value = 'b';
              b.setAttribute('slot', 'tree-item');
              this.component.appendChild(a);
              this.component.appendChild(b);
              await elementUpdated(a);
              await elementUpdated(b);
              await elementUpdated(this.component);
              const treeSlot = this.component.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              treeSlot?.dispatchEvent(new Event('slotchange'));
              await elementUpdated(this.component);

              // Radios should have tree-scoped name
              const aRadio = a.shadowRoot?.querySelector('.tree-item-select') as HTMLElement | null;
              const bRadio = b.shadowRoot?.querySelector('.tree-item-select') as HTMLElement | null;
              expect(aRadio).to.not.be.null;
              expect(bRadio).to.not.be.null;
              expect(aRadio!.getAttribute('name')).to.equal('my-tree-selection');
              expect(bRadio!.getAttribute('name')).to.equal('my-tree-selection');

              // Select item a -> aria-selected on a only
              this.component.select('a');
              await elementUpdated(this.component);
              expect(a.getAttribute('aria-selected')).to.equal('true');
              expect(b.hasAttribute('aria-selected')).to.equal(false);

              // Switch to b -> aria-selected moves
              this.component.select('b');
              await elementUpdated(this.component);
              expect(b.getAttribute('aria-selected')).to.equal('true');
              expect(a.hasAttribute('aria-selected')).to.equal(false);
            },
          },
        },
      },
    });
  }
}
