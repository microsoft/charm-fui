// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentTreeItem } from './tree-item.js';
import type { FluentTree } from '../tree/tree.js';
import { project } from '../../project-config.js';

export class FluentTreeItemTests<T extends FluentTreeItem> extends CharmElementTests<T> {
  TREE_SELECTOR = project.scope.tagName('tree');
  TREE_ITEM_SELECTOR = project.scope.tagName('tree-item');
  CHECKBOX_SELECTOR = project.scope.tagName('checkbox');
  RADIO_SELECTOR = project.scope.tagName('radio');
  SPINNER_SELECTOR = project.scope.tagName('spinner');

  // Helper method to get tree item with the specified ID
  protected getTreeItemById(id: string): FluentTreeItem | null {
    const itemId = id || 'test-item';

    // Find the root tree element then query for the specific ID
    const tree = this.component.closest(this.TREE_SELECTOR);
    if (!tree) return null;

    return tree.querySelector(`#${itemId}`) as FluentTreeItem;
  }

  constructor() {
    super();
    this.updateTests({
      rendering: {
        description: 'rendering',
        tests: {
          treeDisabledPropagation: {
            description: 'should reflect parent tree disabled state',
            test: async () => {
              // Get the test item
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Get the parent tree
              const tree = testItem!.closest(this.TREE_SELECTOR);
              expect(tree).to.exist;

              // Ensure test item is not disabled directly
              testItem!.disabled = false;
              await elementUpdated(testItem!);

              // Set the tree to disabled
              tree!.setAttribute('disabled', '');
              await elementUpdated(testItem!);

              // Need to force a re-render of the component to update the aria states
              testItem!.requestUpdate();
              await elementUpdated(testItem!);

              // Check if click handlers are disabled by trying to toggle the item
              testItem!.open = false;
              await elementUpdated(testItem!);

              let eventFired = false;
              testItem!.addEventListener('tree-item-open-change', () => {
                eventFired = true;
              });

              // Simulate a click on the container
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;
              container.click();
              await elementUpdated(testItem!);

              // Verify that the click didn't trigger an open change
              expect(eventFired).to.be.false;
              expect(testItem!.open).to.be.false;

              // Clean up by removing disabled on tree
              tree!.removeAttribute('disabled');
              await elementUpdated(testItem!);
            },
          },
          personaLayout: {
            description: 'should render tertiary text when in persona layout',
            test: async () => {
              // Get the test item to ensure we're working with the rendered item
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Set persona layout and tertiary text
              testItem!.layout = 'persona';
              testItem!.tertiaryText = 'Tertiary Text Content';
              await elementUpdated(testItem!);

              // Force a re-render to ensure layout changes are applied
              testItem!.requestUpdate();
              await elementUpdated(testItem!);

              // Verify the tertiary text is rendered correctly
              // In persona layout, tertiary text is rendered in .tree-item-tertiary-text
              const tertiaryTextElement = testItem!.shadowRoot?.querySelector('.tree-item-tertiary-text');
              expect(tertiaryTextElement).to.exist;
              expect(tertiaryTextElement?.textContent?.trim()).to.equal('Tertiary Text Content');
            },
          },
          unreadIndicator: {
            description: 'should render unread indicator for leaf items when unread is true',
            test: async () => {
              // Create a standalone tree item without children to ensure it's a leaf
              const tree = document.createElement(this.TREE_SELECTOR);
              const leafItem = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
              leafItem.setAttribute('id', 'leaf-test');
              leafItem.unread = true;
              leafItem.lazy = false; // Ensure it's not considered expandable

              // Set text content
              leafItem.textContent = 'Leaf Item';

              tree.appendChild(leafItem);
              document.body.appendChild(tree);

              await elementUpdated(leafItem);
              leafItem.requestUpdate();
              await elementUpdated(leafItem);

              // Look for the unread indicator
              const unreadIndicator = leafItem.shadowRoot?.querySelector('.tree-item-unread-indicator');
              expect(unreadIndicator).to.exist;

              // Verify it contains the expected SVG circle
              const svgCircle = unreadIndicator?.querySelector('circle');
              expect(svgCircle).to.exist;
              expect(svgCircle?.getAttribute('cx')).to.equal('6');
              expect(svgCircle?.getAttribute('cy')).to.equal('6');
              expect(svgCircle?.getAttribute('r')).to.equal('2');

              // Clean up
              document.body.removeChild(tree);
            },
          },
          multiselectIndeterminate: {
            description:
              'in multiselect mode, parent renders a checkbox and becomes indeterminate when some children are selected',
            test: async () => {
              const parent = this.getTreeItemById('test-item');
              expect(parent).to.exist;
              const tree = parent!.closest(this.TREE_SELECTOR) as FluentTree | null;
              expect(tree).to.exist;

              // Enable multiselect for all items
              tree!.setAttribute('selection-mode', 'multiselect');
              tree!.setAttribute('selectable', 'all');
              await elementUpdated(tree as Element);
              parent!.requestUpdate();
              await elementUpdated(parent!);

              // Parent should render a checkbox selection control
              let control = parent!.shadowRoot?.querySelector('.tree-item-select');
              expect(control, 'expected a selection control on parent').to.exist;
              expect(control!.tagName.toLowerCase()).to.equal(this.CHECKBOX_SELECTOR);

              // Select only one child to produce indeterminate state on parent
              const child1 = this.getTreeItemById('child1');
              const child2 = this.getTreeItemById('child2');
              expect(child1).to.exist;
              expect(child2).to.exist;

              const child1Value = child1!.value!;
              // Use the tree API to select only child1
              tree!.select(child1Value);
              await elementUpdated(child1!);
              // Request parent update to reflect indeterminate state
              parent!.requestUpdate();
              await elementUpdated(parent!);

              // Re-query control after updates
              control = parent!.shadowRoot?.querySelector('.tree-item-select');

              // Assert: parent checkbox is indeterminate (prop or attribute) and not checked
              const indeterminateProp = (control as unknown as { indeterminate?: boolean })?.indeterminate === true;
              const indeterminateAttr = control?.hasAttribute('indeterminate');
              expect(indeterminateProp || indeterminateAttr).to.equal(true);

              const checkedProp = (control as unknown as { checked?: boolean })?.checked;
              const checkedAttr = control?.hasAttribute('checked');
              expect(Boolean(checkedProp) || Boolean(checkedAttr)).to.equal(false);
            },
          },
        },
      },
      properties: {
        description: 'properties',
        tests: {
          layout: {
            description: 'should reflect changed layout',
            test: async () => {
              this.component.layout = 'persona';
              await elementUpdated(this.component);
              expect(this.component.layout).to.equal('persona');
            },
          },
          value: {
            description: 'should reflect changed value',
            test: async () => {
              this.component.value = 'test-value';
              await elementUpdated(this.component);
              expect(this.component.value).to.equal('test-value');
            },
          },
          lazy: {
            description: 'should reflect changed lazy',
            test: async () => {
              this.component.lazy = true;
              await elementUpdated(this.component);
              expect(this.component.lazy).to.be.true;
            },
          },
          tertiaryText: {
            description: 'should reflect changed tertiary text',
            test: async () => {
              // Test setting property
              this.component.tertiaryText = 'Test Tertiary Text';
              await elementUpdated(this.component);
              expect(this.component.tertiaryText).to.equal('Test Tertiary Text');

              // Test clearing the property
              this.component.tertiaryText = undefined;
              await elementUpdated(this.component);
              expect(this.component.tertiaryText).to.be.undefined;

              // Test setting a different value
              this.component.tertiaryText = 'Another Text';
              await elementUpdated(this.component);
              expect(this.component.tertiaryText).to.equal('Another Text');
            },
          },
          disabled: {
            description: 'should reflect changed disabled',
            test: async () => {
              this.component.disabled = true;
              await elementUpdated(this.component);
              expect(this.component.disabled).to.be.true;
              expect(this.component.hasAttribute('disabled')).to.be.true;
            },
          },
          unread: {
            description: 'should reflect changed unread state',
            test: async () => {
              // Test setting unread property
              this.component.unread = true;
              await elementUpdated(this.component);
              expect(this.component.unread).to.be.true;

              // Test clearing unread property
              this.component.unread = false;
              await elementUpdated(this.component);
              expect(this.component.unread).to.be.false;

              // Test toggling again
              this.component.unread = true;
              await elementUpdated(this.component);
              expect(this.component.unread).to.be.true;
            },
          },
          selected: {
            description: 'should update selected property',
            test: async () => {
              // Set initial state explicitly
              this.component.selected = false;
              await elementUpdated(this.component);
              expect(this.component.selected).to.equal(false);

              // Toggle selected on
              this.component.selected = true;
              await elementUpdated(this.component);
              expect(this.component.selected).to.equal(true);

              // Toggle selected off again
              this.component.selected = false;
              await elementUpdated(this.component);
              expect(this.component.selected).to.equal(false);
            },
          },
          open: {
            description: 'should reflect changed open state',
            test: async () => {
              // Get test item with children for proper open/close behavior
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Set open to true
              testItem!.open = true;
              await elementUpdated(testItem!);

              expect(testItem!.open).to.be.true;

              // Check if has children to see if attribute should be reflected
              // The open attribute may only be reflected if the item has children
              if (testItem!.querySelector(this.TREE_ITEM_SELECTOR)) {
                expect(testItem!.hasAttribute('open')).to.be.true;
              }

              // Set open to false
              testItem!.open = false;
              await elementUpdated(testItem!);

              expect(testItem!.open).to.be.false;
              expect(testItem!.hasAttribute('open')).to.be.false;
            },
          },
        },
      },
      events: {
        description: 'events',
        tests: {
          disabledStateBlocks: {
            description: 'disabled state should prevent events and interaction',
            test: async () => {
              // Get the test item
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Set up event monitoring
              let eventFired = false;
              testItem!.addEventListener('tree-item-open-change', () => {
                eventFired = true;
              });

              // Ensure it's initially closed
              testItem!.open = false;
              await elementUpdated(testItem!);

              // Make the item disabled
              testItem!.disabled = true;
              await elementUpdated(testItem!);

              // Get container and try to click it
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.click();
              await elementUpdated(testItem!);

              // Check that no event was fired and the state did not change
              expect(eventFired).to.be.false;
              expect(testItem!.open).to.be.false;

              // Try keyboard events too
              const enterEvent = new KeyboardEvent('keydown', {
                key: 'Enter',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(enterEvent);
              await elementUpdated(testItem!);

              // Verify still no change
              expect(eventFired).to.be.false;
              expect(testItem!.open).to.be.false;
            },
          },
          treeItemOpenChange: {
            description: 'should emit tree-item-open-change event when toggled',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Register event listener
              let eventFired = false;
              let eventDetail: boolean | undefined;

              testItem!.addEventListener('tree-item-open-change', ((e: Event) => {
                eventFired = true;
                eventDetail = (e as CustomEvent).detail;
              }) as EventListener);

              // Ensure it's initially closed
              testItem!.open = false;
              await elementUpdated(testItem!);

              // Toggle open to trigger the event
              testItem!.open = true;
              await elementUpdated(testItem!);

              // Verify the event was fired with correct detail
              expect(eventFired).to.be.true;
              expect(eventDetail).to.equal(true);
            },
          },
        },
      },
      keyboard: {
        description: 'keyboard interactions',
        tests: {
          enterKey: {
            description: 'should toggle open state when Enter key is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Monitor for the tree-item-open-change event
              let eventFired = false;
              testItem!.addEventListener('tree-item-open-change', () => {
                eventFired = true;
              });

              // Get the container element which receives keyboard events
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;

              // Ensure it's initially closed and has children
              testItem!.open = false;
              await elementUpdated(testItem!);

              // Add focus to simulate proper keyboard interaction
              container.focus();

              // Simulate Enter key press
              const enterEvent = new KeyboardEvent('keydown', {
                key: 'Enter',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(enterEvent);
              await elementUpdated(testItem!);

              // Verify the item is now open and event fired
              expect(testItem!.open).to.be.true;
              expect(eventFired).to.be.true;
            },
          },
          enterKeySingleSelect: {
            description:
              'in single selection mode, Enter toggles selection (aria-selected) without opening the item and renders a radio control',
            test: async () => {
              // Arrange: use the test item and enable single selection on the owning tree
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              const tree = testItem!.closest(this.TREE_SELECTOR);
              expect(tree).to.exist;

              tree!.setAttribute('selection-mode', 'single');
              tree!.setAttribute('selectable', 'all');
              // Wait for the tree to process attribute->property reflection
              await elementUpdated(tree as Element);
              // Force the item to re-render so it reads the tree state and renders selection control
              testItem!.requestUpdate();
              await elementUpdated(testItem!);

              // Ensure closed and unselected to start
              testItem!.open = false;
              testItem!.selected = false;
              await elementUpdated(testItem!);

              // A radio control should render in single-select mode
              const selectionControl = testItem!.shadowRoot?.querySelector('.tree-item-select');
              expect(selectionControl, 'expected a selection control').to.exist;
              expect(selectionControl!.tagName.toLowerCase()).to.equal(this.RADIO_SELECTOR);

              // Act: press Enter on the container
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;
              container.focus();
              const enterEvent = new KeyboardEvent('keydown', {
                key: 'Enter',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(enterEvent);
              await elementUpdated(testItem!);

              // Assert: selected toggled on, open remains false (no expansion on Enter in single-select)
              expect(testItem!.selected).to.be.true;
              expect(testItem!.open).to.be.false;

              // aria-selected should be reflected on the host in single-select mode
              expect(testItem!.getAttribute('aria-selected')).to.equal('true');

              // The radio should now be checked
              const radioChecked = (selectionControl as unknown as { checked?: boolean })?.checked;
              expect(radioChecked).to.equal(true);
            },
          },
          spaceKey: {
            description: 'should toggle open state when Space key is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Monitor for the tree-item-open-change event
              let eventFired = false;
              testItem!.addEventListener('tree-item-open-change', () => {
                eventFired = true;
              });

              // Get the container element which receives keyboard events
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;

              // Ensure it's initially closed and has children
              testItem!.open = false;
              await elementUpdated(testItem!);

              // Add focus to simulate proper keyboard interaction
              container.focus();

              // Simulate Space key press
              const spaceEvent = new KeyboardEvent('keydown', {
                key: ' ',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(spaceEvent);
              await elementUpdated(testItem!);

              // Verify the item is now open and event fired
              expect(testItem!.open).to.be.true;
              expect(eventFired).to.be.true;
            },
          },
          arrowRight: {
            description: 'should open closed item with children when ArrowRight is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Get the container element which receives keyboard events
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;

              // Ensure it's initially closed
              testItem!.open = false;
              await elementUpdated(testItem!);

              // Simulate ArrowRight key press
              const arrowRightEvent = new KeyboardEvent('keydown', {
                key: 'ArrowRight',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(arrowRightEvent);
              await elementUpdated(testItem!);

              // Verify the item is now open
              expect(testItem!.open).to.be.true;
            },
          },
          arrowRightFocusFirstChild: {
            description: 'when already open, ArrowRight should move focus to first child',
            test: async () => {
              const parentItem = this.getTreeItemById('test-item');
              expect(parentItem).to.exist;
              const firstChild = this.getTreeItemById('child1');
              expect(firstChild).to.exist;

              // Ensure parent is open so branch focuses first child instead of opening
              parentItem!.open = true;
              await elementUpdated(parentItem!);

              // Spy on child's focus
              let focused = false;
              const originalFocus = firstChild!.focus;
              firstChild!.focus = function () {
                focused = true;
                return originalFocus.call(this);
              };

              const container = parentItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();

              const evt = new KeyboardEvent('keydown', {
                key: 'ArrowRight',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(evt);
              await elementUpdated(parentItem!);

              expect(focused).to.be.true;
              firstChild!.focus = originalFocus;
            },
          },
          arrowLeft: {
            description: 'should close open item with children when ArrowLeft is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Get the container element which receives keyboard events
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;

              // Ensure it's initially open
              testItem!.open = true;
              await elementUpdated(testItem!);

              // Simulate ArrowLeft key press
              const arrowLeftEvent = new KeyboardEvent('keydown', {
                key: 'ArrowLeft',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(arrowLeftEvent);
              await elementUpdated(testItem!);

              // Verify the item is now closed
              expect(testItem!.open).to.be.false;
            },
          },
          arrowLeftFocusParentOnLeaf: {
            description: 'on a leaf item, ArrowLeft should focus its parent',
            test: async () => {
              const parentItem = this.getTreeItemById('test-item');
              expect(parentItem).to.exist;
              const leafChild = this.getTreeItemById('child2'); // child2 has no children
              expect(leafChild).to.exist;

              // Ensure parent is open so the leaf is visible
              parentItem!.open = true;
              await elementUpdated(parentItem!);

              // Spy on parent focus
              let parentFocused = false;
              const originalFocus = parentItem!.focus;
              parentItem!.focus = function () {
                parentFocused = true;
                return originalFocus.call(this);
              };

              const container = leafChild!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();
              const evt = new KeyboardEvent('keydown', {
                key: 'ArrowLeft',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(evt);
              await elementUpdated(leafChild!);

              expect(parentFocused).to.be.true;
              parentItem!.focus = originalFocus;
            },
          },
          arrowDown: {
            description: 'should focus next item when ArrowDown is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Get the child item that should be focused
              const childItem = this.getTreeItemById('child1');
              expect(childItem).to.exist;

              // Make sure parent is open so child is visible
              testItem!.open = true;
              await elementUpdated(testItem!);

              // Setup spy to verify focus change
              let childFocused = false;
              const originalFocus = childItem!.focus;
              childItem!.focus = function () {
                childFocused = true;
                return originalFocus.call(this);
              };

              // Get container and focus on parent
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();

              // Simulate ArrowDown key press
              const arrowDownEvent = new KeyboardEvent('keydown', {
                key: 'ArrowDown',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(arrowDownEvent);
              await elementUpdated(testItem!);

              // Verify child was focused
              expect(childFocused).to.be.true;

              // Restore original function
              childItem!.focus = originalFocus;
            },
          },
          arrowUp: {
            description: 'should focus previous item when ArrowUp is pressed',
            test: async () => {
              // Get the child item to start from
              const childItem = this.getTreeItemById('child1');
              expect(childItem).to.exist;

              // Get the parent item that should be focused when going up
              const parentItem = this.getTreeItemById('test-item');
              expect(parentItem).to.exist;

              // Make sure parent is open so child is visible
              parentItem!.open = true;
              await elementUpdated(parentItem!);

              // Setup spy to verify focus change on parent
              let parentFocused = false;
              const originalFocus = parentItem!.focus;
              parentItem!.focus = function () {
                parentFocused = true;
                return originalFocus.call(this);
              };

              // Get container and focus on child
              const container = childItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();

              // Simulate ArrowUp key press
              const arrowUpEvent = new KeyboardEvent('keydown', {
                key: 'ArrowUp',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(arrowUpEvent);
              await elementUpdated(childItem!);

              // Verify parent was focused
              expect(parentFocused).to.be.true;

              // Restore original function
              parentItem!.focus = originalFocus;
            },
          },
          home: {
            description: 'should focus first item when Home key is pressed',
            test: async () => {
              // Get the test item that has children
              const testItem = this.getTreeItemById('child1');
              expect(testItem).to.exist;

              // Get the first item in tree
              const firstItem = this.getTreeItemById('test-item');
              expect(firstItem).to.exist;

              // Setup spy to verify focus change
              let firstFocused = false;
              const originalFocus = firstItem!.focus;
              firstItem!.focus = function () {
                firstFocused = true;
                return originalFocus.call(this);
              };

              // Get container and focus on child
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();

              // Simulate Home key press
              const homeEvent = new KeyboardEvent('keydown', {
                key: 'Home',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(homeEvent);
              await elementUpdated(testItem!);

              // Verify first item was focused
              expect(firstFocused).to.be.true;

              // Restore original function
              firstItem!.focus = originalFocus;
            },
          },
          end: {
            description: 'should focus last item when End key is pressed',
            test: async () => {
              // Get the test item (first item)
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Make sure parent is open so children are visible
              testItem!.open = true;
              await elementUpdated(testItem!);

              // Find all visible tree items to determine the actual last one
              const tree = testItem!.closest(this.TREE_SELECTOR);
              const allTreeItems = Array.from(tree!.querySelectorAll(this.TREE_ITEM_SELECTOR)).filter(
                item => !item.hasAttribute('hidden') && item.getAttribute('aria-hidden') !== 'true'
              ) as FluentTreeItem[];

              // Get the actual last item
              const lastItem = allTreeItems[allTreeItems.length - 1];
              expect(lastItem).to.exist;

              // Setup spy to verify focus change on last item
              let lastFocused = false;
              const originalFocus = lastItem!.focus;
              lastItem!.focus = function () {
                lastFocused = true;
                return originalFocus.call(this);
              };

              // Get container and focus on first item
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              container.focus();

              // Simulate End key press
              const endEvent = new KeyboardEvent('keydown', {
                key: 'End',
                bubbles: true,
                cancelable: true,
                composed: true,
              });
              container.dispatchEvent(endEvent);
              await elementUpdated(testItem!);

              // Verify last item was focused
              expect(lastFocused).to.be.true;

              // Restore original function
              lastItem!.focus = originalFocus;
            },
          },
          tabIntoFirstItem: {
            description: 'when tabbed into, the first item receives focus',
            test: async () => {
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Verify first item has tabindex="0"
              const container = testItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(container).to.exist;
              expect(container.getAttribute('tabindex')).to.equal('0');

              // Focus the first item
              testItem!.focus();
              await elementUpdated(testItem!);

              // Verify that focus is on the tree item (browser focuses the host element)
              expect(document.activeElement).to.equal(testItem);
            },
          },
          tabOutLosesFocus: {
            description: 'when tabbed out of the tree, focus moves to external elements',
            test: async () => {
              const testItem = this.getTreeItemById('test-item');
              expect(testItem).to.exist;

              // Focus the item
              testItem!.focus();
              await elementUpdated(testItem!);

              // Verify focus is on the tree item
              expect(document.activeElement).to.equal(testItem);

              // Create an external focusable element
              const externalButton = document.createElement('button');
              externalButton.textContent = 'External';
              externalButton.id = 'external-button-test';
              document.body.appendChild(externalButton);

              try {
                // Move focus to the external element (simulating Tab out)
                externalButton.focus();
                await elementUpdated(testItem!);

                // Verify that focus is on the external button
                expect(document.activeElement).to.equal(externalButton);

                // Move focus back to the tree item
                testItem!.focus();
                await elementUpdated(testItem!);

                // Verify focus returned to the tree item
                expect(document.activeElement).to.equal(testItem);
              } finally {
                // Clean up
                document.body.removeChild(externalButton);
              }
            },
          },
          shiftTabReturnToFirstItem: {
            description: 'when shift+tab is pressed and focus is not on first item, focus returns to first item',
            test: async () => {
              const firstItem = this.getTreeItemById('test-item');
              const child1 = this.getTreeItemById('child1');

              expect(firstItem).to.exist;
              expect(child1).to.exist;

              // Ensure first item is expanded so child is visible
              firstItem!.open = true;
              await elementUpdated(firstItem!);

              // Focus the child item
              child1!.focus();
              await elementUpdated(child1!);
              expect(document.activeElement).to.equal(child1);

              // Verify first item has tabindex="0" (in the tab order)
              const firstItemContainer = firstItem!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(firstItemContainer.getAttribute('tabindex')).to.equal('0');

              // Verify child item has tabindex="-1" (not in tab order, but can be focused programmatically)
              const childContainer = child1!.shadowRoot?.querySelector('.tree-item-container') as HTMLElement;
              expect(childContainer.getAttribute('tabindex')).to.equal('-1');

              // Move focus back to the first item (simulating shift-tab behavior)
              firstItem!.focus();
              await elementUpdated(firstItem!);

              // Verify focus is now on the first item
              expect(document.activeElement).to.equal(firstItem);
            },
          },
        },
      },
      lazy: {
        description: 'lazy loading',
        tests: {
          expandEmitsOnceAndShowsSpinner: {
            description:
              'expanding a lazy item sets loading=true, emits tree-item-lazy-load once, and shows a spinner replacing the chevron',
            test: async () => {
              let tree = this.component.closest(this.TREE_SELECTOR) as HTMLElement | null;
              if (!tree) {
                tree = document.createElement(this.TREE_SELECTOR);
                document.body.appendChild(tree);
              }
              // Create a fresh lazy item with no children
              const lazyItem = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
              lazyItem.id = 'lazy-test';
              lazyItem.lazy = true;
              lazyItem.textContent = 'Lazy Item';
              tree.appendChild(lazyItem);
              await elementUpdated(lazyItem);

              // Listen for the custom event
              let count = 0;
              let lastDetail: { item: FluentTreeItem } | undefined;
              tree.addEventListener(
                'tree-item-lazy-load',
                (e: Event) => {
                  count += 1;
                  lastDetail = (e as CustomEvent<{ item: FluentTreeItem }>).detail;
                },
                { once: false }
              );

              // Expand via container click (mouse parity)
              const container = lazyItem.shadowRoot!.querySelector('.tree-item-container') as HTMLElement;
              container.click();
              await elementUpdated(lazyItem);

              // Assertions
              expect(lazyItem.open).to.equal(false);
              expect(lazyItem.loading).to.equal(true);
              expect(count).to.equal(1);
              expect(lastDetail?.item).to.equal(lazyItem);

              // Spinner replaces chevron
              const spinnerHost = lazyItem.shadowRoot!.querySelector('.tree-item-spinner');
              expect(spinnerHost).to.exist;
              const spinnerEl = spinnerHost!.querySelector(this.SPINNER_SELECTOR);
              expect(spinnerEl).to.exist;
              const chevron = lazyItem.shadowRoot!.querySelector('.tree-item-chevron');
              expect(chevron).to.not.exist;

              // aria-busy present while loading
              expect(container.getAttribute('aria-busy')).to.equal('true');
            },
          },
          addingChildClearsLoading: {
            description: 'adding a child element clears loading after slotchange',
            test: async () => {
              let tree = this.component.closest(this.TREE_SELECTOR) as HTMLElement | null;
              if (!tree) {
                tree = document.createElement(this.TREE_SELECTOR);
                document.body.appendChild(tree);
              }
              // Reuse or create the lazy item
              let lazyItem = tree.querySelector('#lazy-test') as FluentTreeItem | null;
              if (!lazyItem) {
                lazyItem = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
                lazyItem.id = 'lazy-test';
                lazyItem.lazy = true;
                lazyItem.textContent = 'Lazy Item';
                tree.appendChild(lazyItem);
                await elementUpdated(lazyItem);
              }

              // Start loading by expanding
              const container = lazyItem.shadowRoot!.querySelector('.tree-item-container') as HTMLElement;
              container.click();
              await elementUpdated(lazyItem);
              expect(lazyItem.loading).to.equal(true);

              // Append a child to trigger slotchange
              const child = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
              child.setAttribute('slot', 'tree-item');
              child.textContent = 'Loaded Child';

              const slot = lazyItem.shadowRoot!.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
              const slotChanged = new Promise<void>(resolve => {
                const handler = () => {
                  slot.removeEventListener('slotchange', handler);
                  resolve();
                };
                slot.addEventListener('slotchange', handler);
              });

              lazyItem.appendChild(child);
              await slotChanged;
              await elementUpdated(lazyItem);

              // Loading cleared and chevron returns
              expect(lazyItem.loading).to.equal(false);
              const chevron = lazyItem.shadowRoot!.querySelector('.tree-item-chevron');
              expect(chevron).to.exist;
              const spinner = lazyItem.shadowRoot!.querySelector('.tree-item-spinner');
              expect(spinner).to.not.exist;
              expect(container.hasAttribute('aria-busy')).to.equal(false);
            },
          },
          removeLazyPreventsFurtherEmits: {
            description: 'removing lazy disables future lazy behavior and no events are emitted afterward',
            test: async () => {
              let tree = this.component.closest(this.TREE_SELECTOR) as HTMLElement | null;
              if (!tree) {
                tree = document.createElement(this.TREE_SELECTOR);
                document.body.appendChild(tree);
              }
              let lazyItem = tree.querySelector('#lazy-test') as FluentTreeItem | null;
              if (!lazyItem) {
                lazyItem = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
                lazyItem.id = 'lazy-test';
                lazyItem.lazy = true;
                lazyItem.textContent = 'Lazy Item';
                tree.appendChild(lazyItem);
                await elementUpdated(lazyItem);
              }

              // Ensure it has at least one child loaded from previous test; otherwise add now
              if (!lazyItem.querySelector(this.TREE_ITEM_SELECTOR)) {
                const child = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
                child.setAttribute('slot', 'tree-item');
                child.textContent = 'Loaded Child';
                lazyItem.appendChild(child);
                await elementUpdated(lazyItem);
              }

              // Remove lazy
              lazyItem.lazy = false;
              await elementUpdated(lazyItem);

              let emitted = false;
              const onEvent = () => (emitted = true);
              tree.addEventListener('tree-item-lazy-load', onEvent, { once: true });

              // Collapse then expand again
              lazyItem.open = false;
              await elementUpdated(lazyItem);
              const container = lazyItem.shadowRoot!.querySelector('.tree-item-container') as HTMLElement;
              container.click();
              await elementUpdated(lazyItem);
              expect(emitted).to.equal(false);
            },
          },
          duplicateExpandDoesNotReemit: {
            description: 're-expanding while loading does not emit a second event',
            test: async () => {
              let tree = this.component.closest(this.TREE_SELECTOR) as HTMLElement | null;
              if (!tree) {
                tree = document.createElement(this.TREE_SELECTOR);
                document.body.appendChild(tree);
              }

              // Create a fresh lazy item that stays loading (no children appended)
              const lazy2 = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
              lazy2.id = 'lazy-sticky';
              lazy2.lazy = true;
              lazy2.textContent = 'Lazy Sticky';
              tree.appendChild(lazy2);
              await elementUpdated(lazy2);

              let count = 0;
              const onEvent = () => (count += 1);
              tree.addEventListener('tree-item-lazy-load', onEvent);

              const container = lazy2.shadowRoot!.querySelector('.tree-item-container') as HTMLElement;

              // First expand -> emit once
              container.click();
              await elementUpdated(lazy2);
              expect(lazy2.open).to.equal(false); // Lazy items stay closed until children are loaded
              expect(lazy2.loading).to.equal(true);
              expect(count).to.equal(1);

              // Collapse while still loading
              container.click();
              await elementUpdated(lazy2);
              expect(lazy2.open).to.equal(false);

              // Re-expand while loading remains true -> should not emit again
              container.click();
              await elementUpdated(lazy2);
              expect(lazy2.open).to.equal(false);
              expect(count).to.equal(1);
            },
          },
          keyboardParity: {
            description: 'keyboard expand triggers lazy behavior and aria attributes are set',
            test: async () => {
              const tree = this.component.closest(this.TREE_SELECTOR)!;
              let item = tree.querySelector('#lazy-sticky') as FluentTreeItem | null;
              if (!item) {
                item = document.createElement(this.TREE_ITEM_SELECTOR) as FluentTreeItem;
                item.id = 'lazy-sticky';
                item.lazy = true;
                item.textContent = 'Lazy Sticky';
                tree.appendChild(item);
                await elementUpdated(item);
              }
              const container = item.shadowRoot!.querySelector('.tree-item-container') as HTMLElement;
              container.focus();
              const evt = new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, composed: true });
              container.dispatchEvent(evt);
              await elementUpdated(item);

              expect(item.open).to.equal(false);
              expect(item.loading).to.equal(true);
              expect(item.getAttribute('aria-expanded')).to.equal('false');
              expect(container.getAttribute('aria-busy')).to.equal('true');
            },
          },
        },
      },
    });
  }
}
