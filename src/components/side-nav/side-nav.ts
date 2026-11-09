// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { FluentNavItem } from '../nav-item/nav-item.js';
import styles from './side-nav.styles.js';

/**
 * A side nav component that displays a list of nav items.
 *
 * @tag fui-side-nav
 * @since 1.0.0
 * @status early-release
 *
 * @slot - Utilized for specifying the side nav items.
 * @slot heading - Utilized for specifying the heading of the side nav.
 * @slot footer - Utilized for specifying the footer of the side nav.
 *
 * @cssproperty --side-nav-bg-color - The background color of the side nav component.
 * @cssproperty --side-nav-fg-color - The foreground color of the side nav component.
 * @cssproperty --side-nav-padding - The padding of the side nav component.
 *
 * @csspart side-nav-base - The root container of the side nav.
 * @csspart side-nav-content - The content wrapper.
 * @csspart side-nav-list-items - The list items container.
 **/
export class FluentSideNav extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'side-nav';

  /** Represents the expand mode for the side nav. */
  @property({ reflect: true, attribute: 'expand-mode' })
  public expandMode?: 'single' | 'multiple';

  /** Represents the size of the nav item component. */
  @property({ reflect: true })
  public size?: 'small' | 'medium';

  /** Represents the currently selected nav item. */
  @state()
  public selectedItem?: FluentNavItem;

  /** Represents all nav items. */
  protected allItems: Array<FluentNavItem> = [];

  /** Represents the index of the currently focused nav item. */
  protected focusIndex = 0;

  /** Represents the currently focused nav item. */
  protected focusItem: FluentNavItem | null = null;

  /** Represents the selected state of the side nav component. */
  protected isUpdatingSelected = false;

  /** Represents the expanded state of the side nav component. */
  protected isUpdatingExpanded = false;

  /** Represents the index of the currently focused split nav item. */
  protected splitFocusIndex = 0;

  /** Represents the nav items. */
  protected visibleItems: Array<FluentNavItem> = [];

  public override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('nav-item-select', this.handleItemSelection);
    this.addEventListener('nav-item-expand', this.handleItemExpanded);
    this.addEventListener('keydown', this.handleSideNavKeyDown);
    this.addEventListener('focusin', this.handleFocusIn);
    this.addEventListener('focusout', this.handleFocusOut);
  }

  public override willUpdate(changedProperties: Map<string | number | symbol, unknown>): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has('size')) {
      this.updateItems();
    }
    if (changedProperties.has('selectedItem') && this.selectedItem) {
      this.handleItemSelection();
    }
  }

  /** Handles the keydown event for the side nav component. */
  protected handleSideNavKeyDown(e: KeyboardEvent) {
    if (e.defaultPrevented || this.visibleItems === undefined) {
      return;
    }

    const item = e.target as FluentNavItem;

    switch (e.key) {
      case 'ArrowDown':
        this.moveFocus(e, item, 'down');
        break;
      case 'ArrowUp':
        this.moveFocus(e, item, 'up');
        break;
      case 'End':
        // set focus on last item
        this.setFocus(this.visibleItems.length - 1);
        e.preventDefault();
        break;
      case 'Home':
        // set focus on first item
        this.setFocus(0);
        e.preventDefault();
        break;
      case 'Tab':
        if (e.shiftKey) {
          this.handleShiftTabOut(e);
        }
        break;
    }
  }

  protected handleShiftTabOut(e: KeyboardEvent) {
    const currentFocusedElement = document.activeElement as HTMLElement;

    if (this.contains(currentFocusedElement)) {
      e.preventDefault();
      currentFocusedElement.blur();
    }
  }

  /** Handles the movement of focus within the side nav component. */
  protected moveFocus(e: KeyboardEvent, item: FluentNavItem, direction: 'up' | 'down') {
    const increment = direction === 'down' ? 1 : -1;
    let targetIndex = this.focusIndex + increment;

    targetIndex = this.getWrappedIndex(targetIndex);

    const nextItem = this.visibleItems[targetIndex];

    if (direction === 'down') {
      if (item.split && this.splitFocusIndex === 0) {
        item.focusControl();
        this.splitFocusIndex = 1;
      } else {
        this.setFocus(this.focusIndex + 1);
        this.splitFocusIndex = 0;
      }
    } else {
      if (nextItem.split && this.splitFocusIndex === 0) {
        nextItem.focusControl();
        nextItem.tabIndex = 0;
        item.tabIndex = -1;
        this.splitFocusIndex = 1;
        this.focusIndex = targetIndex;
      } else if (this.splitFocusIndex === 1) {
        this.setFocus(this.focusIndex);
        this.splitFocusIndex = 0;
      } else {
        this.setFocus(this.focusIndex - 1);
        this.splitFocusIndex = 0;
      }
    }

    this.focusItem = this.visibleItems[this.focusIndex];
    e.preventDefault();
  }

  /** Sets the focus on the nav item at the specified index. */
  protected setFocus(targetIndex: number) {
    if (this.visibleItems[this.focusIndex]) {
      this.visibleItems[this.focusIndex].setAttribute('tabindex', '-1');
    }

    targetIndex = this.getWrappedIndex(targetIndex);

    // Focus the target item in the visibleItems array
    const item = this.visibleItems[targetIndex];
    if (item) {
      item.setAttribute('tabindex', '0');
      item.focus();
      this.focusIndex = targetIndex;
      this.focusItem = this.visibleItems[this.focusIndex];
    }
  }

  /** Returns the wrapped index of the nav item. */
  protected getWrappedIndex(index: number): number {
    if (index >= this.visibleItems.length) {
      return 0;
    }
    if (index < 0) {
      return this.visibleItems.length - 1;
    }
    return index;
  }

  /** Handles the selection of a nav item. */
  protected handleItemSelection(event?: Event) {
    if (this.isUpdatingSelected) {
      return;
    }

    let selectedItem: FluentNavItem | null = null;

    if (event) {
      this.isUpdatingSelected = true;
      selectedItem = event.target as FluentNavItem;

      if (!selectedItem.selected) {
        this.isUpdatingSelected = false;
        return;
      }
    } else {
      selectedItem = this.selectedItem as FluentNavItem;
    }

    // Reset all items' tabindex, selected state, and manage lastSelectedChildId for collapsed groups
    this.visibleItems.forEach(item => {
      item.selected = false;
      item.setAttribute('tabindex', '-1');
    });

    // Set the selected state and tabindex for the targeted item
    selectedItem.selected = true;
    selectedItem.setAttribute('tabindex', '0');

    // Set focusIndex to the index of the selected item
    this.focusIndex = this.visibleItems.indexOf(selectedItem);
    this.focusItem = this.visibleItems[this.focusIndex];

    this.isUpdatingSelected = false;
    this.requestUpdate();
  }

  /** Handles the expansion of nav items based on the configured expand mode. */
  protected handleItemExpanded(event: Event) {
    if (this.isUpdatingExpanded) {
      return;
    }
    this.isUpdatingExpanded = true;
    const expandedItem = event.target as FluentNavItem;
    const previousExpandedItem = this.querySelector('[nav-item][expanded]') as FluentNavItem;

    if (this.expandMode === 'single' && expandedItem.expanded && previousExpandedItem) {
      previousExpandedItem.expanded = false;

      if (this.focusIndex > this.visibleItems.indexOf(previousExpandedItem)) {
        const children = previousExpandedItem.querySelectorAll('[nav-item]');
        this.focusIndex -= children.length;
      }
    }

    this.isUpdatingExpanded = false;
    event.stopPropagation();
    this.updateItems();
  }

  /** Handles the focusin event for the side nav component. */
  protected handleFocusIn(event: FocusEvent) {
    if (!this.contains(event.relatedTarget as Node)) {
      this.updateFocusableTabIndex();
      this.focusCurrentItem();
    }
  }

  /** Updates the tabindex for all nav items based on the current focus index. */
  protected updateFocusableTabIndex() {
    this.visibleItems.forEach((item, index) => {
      item.setAttribute('tabindex', index === this.focusIndex ? '0' : '-1');
    });
  }

  /** Focuses the currently selected nav item. */
  protected focusCurrentItem() {
    if (this.visibleItems.length > 0 && this.visibleItems[this.focusIndex]) {
      this.visibleItems[this.focusIndex].focus();
    }
  }

  /** Handles the focusout event for the side nav component. */
  protected handleFocusOut(e: FocusEvent) {
    if (this.contains(e.relatedTarget as Node)) return;
    this.resetTabIndexes();

    const currentItem = this.visibleItems[this.focusIndex];
    if (currentItem) {
      // Set tabindex of the current focused item to 0
      currentItem.setAttribute('tabindex', '0');

      // If the current item is a child, ensure the parent item also has tabindex 0
      const parentItem = this.findParentItem(currentItem);
      if (parentItem) {
        parentItem.setAttribute('tabindex', '0');
      }
    }
  }

  /** Utility method to find the parent item of a given child item. */
  protected findParentItem(childItem: FluentNavItem): FluentNavItem | null {
    // Traverse upwards from the child item to find its parent
    let parent = childItem.parentNode;
    while (parent && parent !== this) {
      if (parent instanceof FluentNavItem) {
        return parent;
      }
      parent = parent.parentNode;
    }
    return null;
  }

  /** Handles the 'slotchange' event for the component. */
  protected handleSlotChange() {
    this.updateItemsAfterTimeout();
  }

  /** Updates the visible items and logs the result after a timeout. */
  protected updateItemsAfterTimeout() {
    setTimeout(() => {
      this.updateItems();
      if (this.visibleItems.length > 0) {
        this.resetTabIndexes();
        if (this.visibleItems[this.focusIndex]) {
          this.visibleItems[this.focusIndex].setAttribute('tabindex', '0');
        }
      }
    });
  }

  /** Resets tabindex for all nav items to -1. */
  protected resetTabIndexes() {
    this.visibleItems?.forEach(item => {
      item.setAttribute('tabindex', '-1');
    });
  }

  /** Updates the visible items based on the current state of the side nav component. */
  protected updateItems() {
    this.allItems = Array.from(this.querySelectorAll('[nav-item]')) as FluentNavItem[];
    this.visibleItems = this.allItems.filter(item => !item.hidden);

    this.allItems.forEach(item => {
      if (this.size) {
        item.setAttribute('size', this.size);
      } else {
        item.removeAttribute('size');
      }
    });
  }

  protected sideNavTemplate() {
    return html`
      <div class="base" part="side-nav-base">
        <nav class="content" part="side-nav-content">
          <slot name="heading"></slot>
          <div
            class="list-items"
            part="side-nav-list-items"
            role=${ifDefined(this.querySelector('[role="listitem"]') ? 'list' : undefined)}
          >
            <slot @slotchange="${this.handleSlotChange}"></slot>
          </div>
          <slot name="footer"></slot>
        </nav>
      </div>
    `;
  }

  protected override render() {
    return this.sideNavTemplate();
  }
}

export default FluentSideNav;
