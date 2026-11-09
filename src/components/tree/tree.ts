// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { PropertyValues } from 'lit';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { property, queryAssignedElements, query, state } from 'lit/decorators.js';
import styles from './tree.styles';
import { applyCssVars, TreeAppearance, TreeSize, APPEARANCE_TOKENS, SIZE_TOKENS } from './tree.tokens';
import type { FluentTreeItem } from '../tree-item/tree-item.js';
import FluentCheckbox from '../checkbox/checkbox.js';
import FluentRadio from '../radio/radio.js';
import { isTree, isTreeItem, TREE_ITEM_SELECTOR, treeItemByValue } from './tree-dom';

export type TreeSelectionMode = 'none' | 'single' | 'multiselect';
export type TreeSelectable = 'all' | 'leaf';

/**
 * The Tree component displays a hierarchical list structure for organizing and navigating data.
 *
 * @tag fui-tree
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/wAFNrxNWub0Cqva0rQkUWW/Tree?m=auto&t=TeO6P1EZEAgXZS9T-6
 *
 * @dependency tree-item
 * @dependency icon
 * @dependency checkbox
 * @dependency radio
 *
 * @cssproperty --tree-vertical-spacing - Vertical spacing between adjacent tree items and nested groups.
 * @cssproperty --tree-indentation - Horizontal indentation applied per nesting level for child items.
 * @cssproperty --tree-background-color - Background color of the tree container.
 *
 * @csspart tree-base - The root container of the tree.
 *
 * @slot tree-item - Automatically slotted tree items.
 *
 * Selection:
 * - Set `selection-mode` to "single" or "multiselect" to enable selection
 * - Set `selectable` to "all" (default) or "leaf" to control which items can be selected
 * - In multiselect mode, parent selection propagates to children and vice versa
 * - Use the selection API methods: select(), deselect(), toggle(), clearSelection(), getSelectedValues()
 *
 * Accessibility and keyboard navigation:
 * - This element renders the tree container with role="tree" and manages top-level ARIA set metadata.
 * - Keyboard navigation and item-level ARIA (e.g., aria-expanded, aria-selected) are managed by individual `fui-tree-item` elements.
 * - In single-select mode, uses aria-selected; in multiselect mode, relies on checkbox semantics
 **/
export class FluentTree extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'tree';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentCheckbox, FluentRadio];
  }

  /** The <slot name="tree-item"> element in the shadow root */
  @query('slot[name="tree-item"]')
  private _treeSlot!: HTMLSlotElement;

  /** Top-level items assigned to this tree */
  @queryAssignedElements({ slot: 'tree-item', selector: TREE_ITEM_SELECTOR })
  private _rootItems!: FluentTreeItem[];

  // Stable listener to add/remove cleanly
  private readonly _onTreeSlotChange = () => {
    this.updateTopLevelPositions();
    // Also update internal state when DOM changes, but only if not already updating
    if (!this.isUpdatingSelection) {
      this.syncSelectionState();
    }
  };

  /** The visual appearance of the tree. */
  @property({ reflect: true })
  public appearance: TreeAppearance = 'subtle';

  /** The size of the tree items. */
  @property({ reflect: true })
  public size: TreeSize = 'medium';

  /** The selection mode for tree items. */
  @property({ reflect: true, attribute: 'selection-mode' })
  public selectionMode: TreeSelectionMode = 'none';

  /** Which tree items can be selected (`all` items or only `leaf` items). */
  @property({ reflect: true })
  public selectable: TreeSelectable = 'all';

  /** Whether the tree is disabled. */
  @property({ type: Boolean, reflect: true })
  public disabled: boolean = false;

  /** Internal set tracking selected item values. */
  @state()
  private selectedValues = new Set<string>();

  /** Internal map of item values to parent values for efficient hierarchy navigation. */
  @state()
  private parentChildMap = new Map<string, { parent: string | null; children: Set<string> }>();

  /** Flag to prevent re-entrant selection updates during sync operations */
  public isUpdatingSelection = false;

  /**
   * Internal flag indicating ancestor state is being updated.
   * When true, descendant selection cascade must not be invoked.
   */
  private isUpdatingAncestors = false;

  /**
   * Lifecycle: before update. Applies CSS custom properties when `size` or `appearance` change
   * (and on first render) using token maps from `tree.tokens`.
   */
  protected override willUpdate(changedProperties: PropertyValues<this>) {
    if (!this.hasUpdated || changedProperties.has('size') || changedProperties.has('appearance')) {
      applyCssVars(this, {
        ...SIZE_TOKENS[this.size],
        ...APPEARANCE_TOKENS[this.appearance],
      });
    }
  }

  /**
   * Lifecycle: after first render. Computes ARIA set metadata for top-level items and
   * re-computes whenever the `tree-item` slot content changes.
   */
  public override firstUpdated() {
    super.firstUpdated();

    // Listen for future changes to top-level assigned items
    this._treeSlot?.addEventListener('slotchange', this._onTreeSlotChange);

    // Listen for selection changes from tree items
    this.addEventListener('tree-item-selected-change', this.handleTreeItemSelectionChange);

    // Defer the initial compute to ensure all children are rendered
    queueMicrotask(() => this.updateTopLevelPositions());
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    this._treeSlot?.removeEventListener('slotchange', this._onTreeSlotChange);
    this.removeEventListener('tree-item-selected-change', this.handleTreeItemSelectionChange);
  }

  /**
   * Computes `aria-posinset`, `aria-setsize`, and `aria-level` for direct children of the tree.
   * Hidden or `aria-hidden` items are excluded from the set to keep metadata accurate for assistive tech.
   */
  private updateTopLevelPositions() {
    const items =
      (this._rootItems ?? []).filter(el => el.getAttribute('aria-hidden') !== 'true' && !el.hasAttribute('hidden')) ||
      [];

    if (items.length === 0) return;

    // Clear 'data-first-item' from all items before setting it on the new first item
    items.forEach(el => el.removeAttribute('data-first-item'));

    items.forEach((el, idx) => {
      if (idx === 0) {
        el.setAttribute('data-first-item', '');
      }
      el.setAttribute('aria-posinset', String(idx + 1));
      el.setAttribute('aria-setsize', String(items.length));
      el.setAttribute('aria-level', '1');
      el.style.setProperty('--tree-item-level', '0');
    });

    // Update parent-child relationships when DOM structure changes
    this.updateParentChildMap();
  }

  /**
   * Builds a map of parent-child relationships for efficient hierarchy navigation.
   */
  private updateParentChildMap() {
    this.parentChildMap.clear();

    const processItem = (item: FluentTreeItem, parent: string | null = null) => {
      const value = item.value || '';
      const children = new Set<string>();

      // Get child items assigned to this item's tree-item slot
      const childSlot = item.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
      const childItems = (childSlot?.assignedElements() || []) as FluentTreeItem[];

      childItems.forEach(child => {
        const childValue = child.value || '';
        children.add(childValue);
        processItem(child, value);
      });

      this.parentChildMap.set(value, { parent, children });
    };

    // Process all root items
    (this._rootItems || []).forEach(item => {
      if (isTreeItem(item)) {
        processItem(item as FluentTreeItem);
      }
    });
  }

  /**
   * Handles selection change events from tree items.
   */
  private handleTreeItemSelectionChange = (event: Event) => {
    const customEvent = event as unknown as { target: FluentTreeItem; detail: boolean };
    if (this.isUpdatingSelection || this.selectionMode === 'none') {
      return;
    }

    const item = customEvent.target;
    const value = item.value || '';
    const selected = customEvent.detail;

    // If only leaves are selectable, ignore events from non-leaf items
    if (this.selectable === 'leaf' && !item.isLeaf) {
      return;
    }

    this.isUpdatingSelection = true;

    try {
      if (this.selectionMode === 'single') {
        this.handleSingleSelection(value, selected);
      } else if (this.selectionMode === 'multiselect') {
        this.handleMultiSelection(value, selected);
      }
    } finally {
      this.isUpdatingSelection = false;
    }
  };

  /**
   * Handles single selection mode logic.
   */
  private handleSingleSelection(value: string, selected: boolean) {
    if (selected) {
      // Clear all other selections
      this.selectedValues.clear();
      this.selectedValues.add(value);
    } else {
      this.selectedValues.delete(value);
    }
    this.syncSelectionState();
  }

  /**
   * Handles multiselect mode logic with parent-child propagation.
   */
  private handleMultiSelection(value: string, selected: boolean) {
    const item = this.querySelector(treeItemByValue(value)) as FluentTreeItem;
    if (!item) return;

    if (selected) {
      this.selectedValues.add(value);
      // If this is a parent item, select all its descendants
      if (!item.isLeaf && !this.isUpdatingAncestors) {
        this.selectDescendants(value, true);
      }
    } else {
      this.selectedValues.delete(value);
      // If this is a parent item, deselect all its descendants
      if (!item.isLeaf && !this.isUpdatingAncestors) {
        this.selectDescendants(value, false);
      }
    }

    // Update ancestors based on descendant state
    this.isUpdatingAncestors = true;
    try {
      this.updateAncestors(value);
    } finally {
      this.isUpdatingAncestors = false;
    }

    this.syncSelectionState();
  }

  /**
   * Recursively selects or deselects all descendants of the given item.
   */
  private selectDescendants(value: string, selected: boolean) {
    const itemInfo = this.parentChildMap.get(value);
    if (!itemInfo) return;

    itemInfo.children.forEach(childValue => {
      if (selected) {
        this.selectedValues.add(childValue);
      } else {
        this.selectedValues.delete(childValue);
      }
      // Recurse to grandchildren
      this.selectDescendants(childValue, selected);
    });
  }

  /**
   * Updates ancestor selection state based on descendant state.
   */
  private updateAncestors(value: string) {
    const itemInfo = this.parentChildMap.get(value);
    if (!itemInfo?.parent) return;

    const parentValue = itemInfo.parent;

    // Get actual child items to check their selection state
    const parentItem = this.querySelector(treeItemByValue(parentValue)) as FluentTreeItem;
    if (!parentItem) return;

    const childSlot = parentItem.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
    const childItems = (childSlot?.assignedElements() || []) as FluentTreeItem[];

    if (childItems.length === 0) {
      // No children, recurse up
      this.updateAncestors(parentValue);
      return;
    }

    // Count selected children
    const selectedChildCount = childItems.filter(child => this.selectedValues.has(child.value || '')).length;

    const wasParentSelected = this.selectedValues.has(parentValue);

    if (selectedChildCount === childItems.length) {
      // All children selected - parent should be selected (not indeterminate)
      this.selectedValues.add(parentValue);
    } else if (selectedChildCount === 0) {
      // No children selected - parent should not be selected
      this.selectedValues.delete(parentValue);
    } else {
      // Some but not all children selected - parent should not be in selectedValues
      // The UI will handle indeterminate state based on child state
      this.selectedValues.delete(parentValue);
    }

    // Only recurse up if the parent's selection state actually changed
    // This prevents unnecessary cascading updates
    const isParentSelectedNow = this.selectedValues.has(parentValue);
    if (wasParentSelected !== isParentSelectedNow) {
      this.updateAncestors(parentValue);
    }
  }

  /**
   * Synchronizes the internal selection state with all tree items.
   */
  private syncSelectionState() {
    const allItems = this.querySelectorAll(TREE_ITEM_SELECTOR) as NodeListOf<FluentTreeItem>;

    allItems.forEach(item => {
      const value = item.value || '';
      const shouldBeSelected = this.selectedValues.has(value);

      if (item.selected !== shouldBeSelected) {
        // During programmatic sync, suppress the item's event once
        const ti = item as FluentTreeItem;
        ti.suppressSelectedEvent = true;
        ti.selected = shouldBeSelected;

        // Request ancestor items to update so their indeterminate state
        // (computed from child.selected) refreshes even if their own
        // 'selected' property didn't change this tick.
        let parent: HTMLElement | null = ti.parentElement;
        while (parent && !isTree(parent)) {
          if (isTreeItem(parent)) {
            const pti = parent as unknown as FluentTreeItem;
            pti.requestUpdate();
          }
          parent = parent.parentElement;
        }
      }
    });
  }

  /**
   * Selects the item with the given value.
   */
  public select(value: string): void {
    if (this.selectionMode === 'none' || !value) return;

    const item = this.querySelector(treeItemByValue(value)) as FluentTreeItem;
    if (!item) return;

    // Check selectable constraints
    if (this.selectable === 'leaf' && !item.isLeaf) {
      return; // Item has children, cannot select in leaf mode
    }

    // Guard programmatic updates to avoid emitting feedback events
    this.isUpdatingSelection = true;
    try {
      if (this.selectionMode === 'single') {
        this.selectedValues.clear();
        this.selectedValues.add(value);
      } else if (this.selectionMode === 'multiselect') {
        this.selectedValues.add(value);
        // If this is a parent item, select all its descendants
        if (!item.isLeaf) {
          this.selectDescendants(value, true);
        }
        this.isUpdatingAncestors = true;
        try {
          this.updateAncestors(value);
        } finally {
          this.isUpdatingAncestors = false;
        }
      }
    } finally {
      this.isUpdatingSelection = false;
    }

    this.syncSelectionState();
  }

  /**
   * Deselects the item with the given value.
   */
  public deselect(value: string): void {
    if (this.selectionMode === 'none' || !value || !this.selectedValues.has(value)) return;

    // Guard programmatic updates to avoid emitting feedback events
    this.isUpdatingSelection = true;
    try {
      this.selectedValues.delete(value);

      if (this.selectionMode === 'multiselect') {
        const item = this.querySelector(treeItemByValue(value)) as FluentTreeItem;
        // If this is a parent item, deselect all its descendants
        if (item && !item.isLeaf) {
          this.selectDescendants(value, false);
        }
        this.isUpdatingAncestors = true;
        try {
          this.updateAncestors(value);
        } finally {
          this.isUpdatingAncestors = false;
        }
      }
    } finally {
      this.isUpdatingSelection = false;
    }

    this.syncSelectionState();
  }

  /**
   * Toggles the selection state of the item with the given value.
   */
  public toggle(value: string): void {
    if (this.selectedValues.has(value)) {
      this.deselect(value);
    } else {
      this.select(value);
    }
  }

  /**
   * Clears all selections.
   */
  public clearSelection(): void {
    this.isUpdatingSelection = true;
    try {
      this.selectedValues.clear();
    } finally {
      this.isUpdatingSelection = false;
    }
    this.syncSelectionState();
  }

  /**
   * Returns the selected values in document order.
   */
  public getSelectedValues(): string[] {
    const allItems = this.querySelectorAll(TREE_ITEM_SELECTOR) as NodeListOf<FluentTreeItem>;
    const selectedInOrder: string[] = [];

    allItems.forEach(item => {
      const value = item.value || '';
      if (this.selectedValues.has(value)) {
        selectedInOrder.push(value);
      }
    });

    return selectedInOrder;
  }

  /**
   * Renders the tree container.
   * - Applies `role="tree"`.
   * - Propagates `aria-disabled` from the `disabled` property.
   * - Hosts top-level `fui-tree-item` elements via the `tree-item` slot.
   */
  protected override render() {
    return html`
      <div class="tree" role="tree" part="tree-base" aria-disabled=${this.disabled ? 'true' : 'false'}>
        <slot name="tree-item"></slot>
      </div>
    `;
  }
}

export default FluentTree;
