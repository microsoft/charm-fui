// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property, state, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { CharmElement } from '@charm-ux/core';
import CharmDismissibleElement from '@charm-ux/core/dist/base/dismissible-element/charm-dismissible-element.js';

import FluentCheckbox from '../checkbox/checkbox.js';
import FluentRadio from '../radio/radio.js';
import FluentSpinner from '../spinner/spinner.js';
import type { FluentTree } from '../tree/tree.js';
import { isTree, isTreeItem, DIRECT_CHILD_ITEMS_SELECTOR, TREE_SELECTOR, TREE_ITEM_SELECTOR } from '../tree/tree-dom';
import styles from './tree-item.styles';

export type TreeItemLayout = 'default' | 'persona';

export type TreeItemOpenChangeEvent = {
  target: FluentTreeItem;
  detail: boolean;
};

export type TreeItemSelectedChangeEvent = {
  target: FluentTreeItem;
  detail: boolean;
};

const ALLOWED_PARENT_TAGS = new Set(['fui-tree', 'fui-tree-item', 'cui-tree', 'cui-tree-item']);

/**
 * The TreeItem component represents a single item in a tree structure.
 *
 * @tag fui-tree-item
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/wAFNrxNWub0Cqva0rQkUWW/Tree?m=auto&t=TeO6P1EZEAgXZS9T-6
 *
 * @dependency icon
 * @dependency checkbox
 * @dependency radio
 * @dependency spinner
 *
 * @slot - The default slot for text content.
 * @slot subtext - Optional subtext content (persona layout only).
 * @slot before - Optional icon/avatar before content.
 * @slot after - Optional icons after content.
 * @slot end - Optional right-aligned elements (badges, tags).
 * @slot tree-item - Automatically slotted for nested tree items.
 *
 * @cssproperty --tree-item-height - Minimum height of a tree item row.
 * @cssproperty --tree-item-padding-inline - Inline (left/right) padding for a tree item.
 * @cssproperty --tree-item-padding-block - Block (top/bottom) padding for a tree item.
 * @cssproperty --tree-item-border-radius - Border radius of the tree item container.
 * @cssproperty --tree-item-content-gap - Gap between parts of the item (chevron, icon, text, after/end).
 * @cssproperty --tree-item-chevron-color - Color of the chevron icon.
 * @cssproperty --tree-item-text-font - Shorthand font for the primary text (weight, size, family).
 * @cssproperty --tree-item-text-color - Color of the primary text.
 * @cssproperty --tree-item-secondary-font - Shorthand font for secondary text (weight, size, family).
 * @cssproperty --tree-item-secondary-color - Color of the secondary text.
 * @cssproperty --tree-item-tertiary-font - Shorthand font for tertiary text (persona layout) (weight, size, family).
 * @cssproperty --tree-item-tertiary-color - Color of the tertiary text (persona layout).
 * @cssproperty --tree-item-level - The nesting level of the item (automatically set).
 * @cssproperty --tree-item-persona-subtext-height - Height for persona layout with subtext (automatically referenced).
 *
 * @event tree-item-open-change - Emitted when the open state changes.
 * @event tree-item-selected-change - Emitted when the selected state changes.
 * @event tree-item-lazy-load - Emitted when a lazy tree item needs to load its children.
 *
 * @csspart tree-item-container - The container element.
 * @csspart tree-item-chevron - The chevron icon.
 * @csspart tree-item-select - The selection control (checkbox/radio).
 * @csspart tree-item-before - The before slot container.
 * @csspart tree-item-avatar - The avatar container.
 * @csspart tree-item-text - The text content container.
 * @csspart tree-item-secondary-text - The secondary text container.
 * @csspart tree-item-after - The after slot container.
 * @csspart tree-item-tertiary-text - The tertiary text container.
 * @csspart tree-item-end - The end slot container.
 **/
export class FluentTreeItem extends CharmDismissibleElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'tree-item';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentCheckbox, FluentRadio, FluentSpinner];
  }

  /** The layout style of the tree item. */
  @property()
  public layout: TreeItemLayout = 'default';

  /** The tertiary text (ignored in default layout). */
  @property({ attribute: 'tertiary-text' })
  public tertiaryText?: string;

  /**
   * Stable identifier for this item.
   * If omitted, a deterministic path-based id is generated (for example: "0/2/1").
   * The path is derived from the index at each level of slotted siblings.
   */
  @property({ reflect: true })
  public value?: string;

  /** Whether the tree item defers loading its children until expansion. */
  @property({ type: Boolean, reflect: true })
  public lazy: boolean = false;

  /** True while an async lazy load is in progress. */
  @property({ type: Boolean, reflect: true })
  public loading: boolean = false;

  /** Whether the tree item is selected. */
  @property({ type: Boolean, reflect: true })
  public selected: boolean = false;

  /** Whether the tree item is disabled. */
  @property({ type: Boolean, reflect: true })
  public disabled: boolean = false;

  /** Whether a persona tree item is unread */
  @property({ type: Boolean, reflect: true })
  public unread: boolean = false;

  /** @internal */
  @property({ type: Boolean, attribute: 'data-first-item', reflect: true })
  private firstItem: boolean = false;

  /**
   * Whether this is a leaf node (has no children).
   * Used for selectable='leaf' logic.
   */
  public get isLeaf(): boolean {
    return !this.hasChildren;
  }

  /**
   * Whether this item currently has child tree items assigned to the `tree-item` slot.
   * Used to control chevron visibility and ARIA attributes.
   */
  @state()
  private hasChildren = false;

  /**
   * The current nesting level of this item within the tree (root is level 0).
   */
  @state()
  private level = 0;

  /**
   * The current text content of the tree-item, used for aria-labels on form controls.
   */
  @state()
  private label = '';

  /**
   * A reference to the inner focusable container that renders the item content.
   * Focus is managed on this element to show the proper focus ring and keyboard handling.
   */
  @query('.tree-item-container')
  private container!: HTMLElement;

  /**
   * A reference to the children slot used to render nested `fui-tree-item` elements.
   * This is observed to keep `hasChildren` and child levels in sync.
   */
  @query('slot[name="tree-item"]')
  private childrenSlot!: HTMLSlotElement;

  /**
   * A reference to the subtext slot used to detect if subtext content is present.
   */
  @query('slot[name="subtext"]')
  private subtextSlot!: HTMLSlotElement;

  /**
   * Internal flag used by the owning tree to suppress 'tree-item-selected-change'
   * when the tree is programmatically syncing selection state.
   */
  public suppressSelectedEvent: boolean = false;

  public constructor() {
    super();
    this.attachShadow({ mode: 'open', delegatesFocus: true });
  }

  public override connectedCallback() {
    super.connectedCallback();

    // Auto-slot when inserted directly under <fui-tree> / <fui-tree-item> or CUI variants
    const parentTag = this.parentElement?.localName;
    if (!this.hasAttribute('slot') && parentTag && ALLOWED_PARENT_TAGS.has(parentTag)) {
      this.setAttribute('slot', 'tree-item');
    }
    if (!this.hasAttribute('role')) this.setAttribute('role', 'treeitem');

    this.attachSlotListeners();
    this.updateLevel();

    // Generate a deterministic `value` if not provided
    if (this.value == undefined || this.value == null || this.value === '') {
      this.value = this.generateDeterministicPathId();
    }
  }

  /**
   * Lifecycle: called after the component's first render.
   * Ensures child state is initialized based on assigned elements.
   */
  public override firstUpdated() {
    super.firstUpdated();
    this.updateChildren();
    this.updatePersonaHeightFromSubtext();
  }

  /**
   * Lifecycle: called after updates. Re-evaluates slotted children to
   * keep `hasChildren`, `aria-expanded`, and child levels in sync.
   */
  public override updated(changedProperties: Map<string | number | symbol, unknown>) {
    super.updated(changedProperties);
    // Re-check children when the component updates
    this.updateChildren();

    // Update persona height when layout changes
    if (changedProperties.has('layout')) {
      this.updatePersonaHeightFromSubtext();
    }

    // Handle selection state changes
    if (changedProperties.has('selected')) {
      const oldSelected = changedProperties.get('selected') as boolean;
      if (oldSelected !== this.selected) {
        this.onSelectedChange(this.selected);
      }
    }

    // If lazy was removed, ensure no pending guard timer remains
    if (changedProperties.has('lazy')) {
      if (!this.lazy && this.loading) {
        // Keep loading until content changes
        // Ensure hasChildren is recomputed without lazy
        this.updateChildren();
      }
    }

    if (changedProperties.has('firstItem')) {
      // this.setAttribute('tabindex', this.firstItem ? '0' : '-1');
    }
  }

  /**
   * Focuses the inner container to present the correct focus visuals and
   * support keyboard interaction.
   */
  public override focus() {
    this.container?.focus();
  }

  /**
   * Called when the `open` state changes (from the base dismissible element).
   * - Syncs `aria-expanded` for accessibility when there are children
   * - Emits a component-specific `tree-item-open-change` event
   */
  protected override onOpenChange(open: boolean) {
    super.onOpenChange(open);

    // Update aria-expanded for accessibility when open state changes
    if (this.hasChildren) {
      this.setAttribute('aria-expanded', String(open));
    } else {
      this.removeAttribute('aria-expanded');
    }

    // Emit tree-specific event
    this.emit('tree-item-open-change', {
      detail: open,
    });
  }

  /**
   * Called when the `selected` state changes.
   * Emits a component-specific `tree-item-selected-change` event.
   */
  protected onSelectedChange(selected: boolean) {
    // Update aria-selected for single-select mode
    const tree = this.getOwningTree() as FluentTree | null;
    if (tree?.selectionMode === 'single') {
      if (selected) {
        this.setAttribute('aria-selected', 'true');
      } else {
        this.removeAttribute('aria-selected');
      }
    }

    // Only emit events if the tree is not in the middle of updating selection state
    // This prevents circular event loops during syncSelectionState operations
    if (this.suppressSelectedEvent || tree?.isUpdatingSelection) {
      // Reset the flag after skipping once
      this.suppressSelectedEvent = false;
      return;
    }

    // Emit tree-specific event only for real changes
    this.emit('tree-item-selected-change', {
      detail: selected,
    });
  }

  /** Returns true if the given slot has any element nodes or non-empty text assigned. */
  private slotHasContent(slot: HTMLSlotElement): boolean {
    const nodes = slot.assignedNodes({ flatten: true });
    return nodes.some(node => (node.nodeType === Node.ELEMENT_NODE ? true : Boolean(node.textContent?.trim())));
  }

  /** Handles slotchange events to keep children, persona, and loading states in sync. */
  private handleSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    const name = slot.name;

    // 1. Handle slot-specific behaviors
    switch (name) {
      case 'tree-item':
        this.updateChildren();
        break;
      case 'subtext':
        this.updatePersonaHeightFromSubtext();
        break;
      case '':
        const assigned = slot.assignedNodes();
        if (assigned.length) {
          this.label = assigned
            .map(a => a.textContent)
            .join(' ')
            .trim()
            .replace(/\s+/g, ' ');
        }
        break;
    }

    // 2. Handle behavior common to all slots
    if (this.loading && this.slotHasContent(slot)) {
      this.loading = false;
    }
  };

  /** Returns true when the persona subtext slot contains any non-empty text or nodes. */
  private hasSlottedSubtext(): boolean {
    const slot = this.subtextSlot || (this.shadowRoot?.querySelector('slot[name="subtext"]') as HTMLSlotElement);
    const nodes = slot?.assignedNodes() ?? [];
    return nodes.some(node => (node.nodeType === Node.TEXT_NODE ? Boolean(node.textContent?.trim()) : true));
  }

  /** Updates the computed height for persona layout based on whether subtext is present. */
  private updatePersonaHeightFromSubtext() {
    if (this.layout !== 'persona') {
      this.style.removeProperty('--tree-item-height');
      return;
    }

    // When there is subtext, read the size-specific token from parent
    // Otherwise set to persona base (40px)
    const hasSubtext = this.hasSlottedSubtext();
    const value = hasSubtext ? 'var(--tree-item-persona-subtext-height)' : '40px';
    this.style.setProperty('--tree-item-height', value);
  }

  /** Listens for changes to nested `tree-item` slot to keep child state in sync. */
  private attachSlotListeners() {
    const slot = this.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement | null;
    slot?.addEventListener('slotchange', () => this.updateChildren());
  }

  /** Recomputes nesting level from the nearest ancestor item and updates CSS/ARIA. */
  private updateLevel() {
    const parentItem = this.parentElement?.closest(TREE_ITEM_SELECTOR) as FluentTreeItem | null;
    const nextLevel = parentItem ? parentItem.level + 1 : 0;

    this.level = nextLevel;
    this.style.setProperty('--tree-item-level', String(nextLevel));
    this.setAttribute('aria-level', String(nextLevel + 1));
  }

  /**
   * Evaluates slotted child items and syncs related state:
   * - Tracks visible children and sets `hasChildren` (considers `lazy` true as expandable).
   * - Syncs `aria-expanded` when applicable.
   * - Assigns `aria-posinset`/`aria-setsize` to direct children and cascades level updates.
   */
  private updateChildren() {
    const slot =
      this.childrenSlot || (this.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement | null);

    const assigned = (slot?.assignedElements() ?? []) as Element[];

    // Only count visible tree items in the set
    const itemChildren = assigned.filter(
      (n): n is FluentTreeItem => isTreeItem(n) && n.getAttribute('aria-hidden') !== 'true' && !n.hasAttribute('hidden')
    );

    const prevHasChildren = this.hasChildren;
    // Treat lazy items as expandable even if children aren't rendered yet
    this.hasChildren = itemChildren.length > 0 || this.lazy;

    if (this.hasChildren) {
      this.setAttribute('aria-expanded', String(this.open));
    } else {
      this.removeAttribute('aria-expanded');
    }

    const setsize = itemChildren.length;
    itemChildren.forEach((el, idx) => {
      el.setAttribute('aria-posinset', String(idx + 1));
      el.setAttribute('aria-setsize', String(setsize));
      el.updateLevel(); // ensure nested levels are correct
      el.updateChildren(); // cascade
    });

    if (prevHasChildren !== this.hasChildren) {
      this.requestUpdate('hasChildren', prevHasChildren);
    }
  }

  /**
   * Handles clicks on the chevron toggle. Stops propagation so only
   * the toggle intent is handled, then toggles the open state when applicable.
   */
  private handleChevronClick = (event: Event) => {
    event.stopPropagation();
    if (this.hasChildren && !this.disabled && !this.isTreeDisabled()) {
      this.toggleOpen();
    }
  };

  /**
   * Handles clicks on the item container. Toggles selection when interactive,
   * and also toggles open state if the item has children.
   */
  private handleContainerClick = () => {
    if (!this.disabled && !this.isTreeDisabled()) {
      // Handle selection if selection mode is enabled
      const tree = this.getOwningTree() as FluentTree | null;
      if (tree && tree.selectionMode !== 'none') {
        // Check if this item can be selected based on selectable setting
        const canSelect = tree.selectable === 'all' || (tree.selectable === 'leaf' && this.isLeaf);
        if (canSelect) {
          this.toggleSelection();
        }
      }

      // Also toggle open state if has children
      if (this.hasChildren) {
        this.toggleOpen();
      }
    }
  };

  /**
   * Keyboard interaction model for navigating and expanding/collapsing items.
   * - ArrowRight: expand or move focus to first child
   * - ArrowLeft: collapse or move focus to parent
   * - ArrowUp/Down: move focus between visible items
   * - Home/End: jump to first/last visible item
   * - Enter/Space: toggle selection (if selectable) or toggle open
   */
  private handleKeyDown = (event: KeyboardEvent) => {
    if (this.disabled || this.isTreeDisabled()) return;

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        if (this.hasChildren) {
          if (!this.open) {
            this.toggleOpen();
          } else {
            this.focusFirstChild();
          }
        }
        break;
      case 'ArrowLeft':
        event.preventDefault();
        if (this.open && this.hasChildren) {
          this.toggleOpen();
        } else {
          this.focusParent();
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.focusNext();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusPrevious();
        break;
      case 'Home':
        event.preventDefault();
        this.focusFirst();
        break;
      case 'End':
        event.preventDefault();
        this.focusLast();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        // Handle selection if enabled and allowed
        const tree = this.getOwningTree() as FluentTree | null;
        if (tree && tree.selectionMode !== 'none') {
          const canSelect = tree.selectable === 'all' || (tree.selectable === 'leaf' && this.isLeaf);
          if (canSelect) {
            this.toggleSelection();
            break; // Don't also toggle open
          }
        }
        // Fall back to toggle open if selection not applicable
        this.toggleOpen();
        break;
    }
  };

  /** Toggles the `open` state if this item has child items. */
  private toggleOpen() {
    if (!this.hasChildren) return;

    const attemptingToOpen = !this.open;
    if (attemptingToOpen && this.lazy) {
      // Lazy behavior: start loading once, emit event, stay collapsed
      if (!this.loading) {
        this.loading = true;

        // Emit non-cancelable, bubbling, composed event
        this.emit('tree-item-lazy-load', {
          detail: { item: this },
        });
      }
      // Do not automatically expand even if already loading
      return;
    }

    // Normal toggle
    this.open = !this.open;
  }

  /** Toggles the selection state by delegating to the parent tree. */
  private toggleSelection() {
    const tree = this.getOwningTree() as FluentTree | null;
    if (tree && this.value) {
      tree.toggle(this.value);
    }
  }

  /** Moves focus to the first child item when expanded. */
  private focusFirstChild() {
    if (this.open && this.hasChildren) {
      const children = this.childrenSlot?.assignedElements() || [];
      const firstChild = children[0] as FluentTreeItem;
      firstChild?.focus();
    }
  }

  /** Moves focus to the nearest parent `fui-tree-item`, if present. */
  private focusParent() {
    let parent = this.parentElement;
    while (parent && !isTreeItem(parent)) {
      parent = parent.parentElement;
    }
    if (parent && isTreeItem(parent)) {
      parent.focus();
    }
  }

  /** Focus the next visible tree item in tree order. */
  private focusNext() {
    const items = this.getVisibleTreeItems();
    const idx = items.indexOf(this as FluentTreeItem);
    if (idx > -1 && idx < items.length - 1) {
      items[idx + 1].focus();
    }
  }

  /** Focus the previous visible tree item in tree order. */
  private focusPrevious() {
    const items = this.getVisibleTreeItems();
    const idx = items.indexOf(this as FluentTreeItem);
    if (idx > 0) {
      items[idx - 1].focus();
    }
  }

  /** Moves focus to the first tree item within the owning tree. */
  private focusFirst() {
    const items = this.getVisibleTreeItems();
    items[0]?.focus();
  }

  /** Moves focus to the last visible tree item within the owning tree. */
  private focusLast() {
    const items = this.getVisibleTreeItems();
    items[items.length - 1]?.focus();
  }

  /** Returns the nearest owning <fui-tree> for scoping navigation. */
  private getOwningTree(): Element | null {
    return this.closest(TREE_SELECTOR);
  }

  /** Returns true if the nearest owning tree is disabled. */
  private isTreeDisabled(): boolean {
    const tree = this.getOwningTree() as FluentTree | null;
    return Boolean(tree?.disabled);
  }

  /** Collects ancestor items (closest first) up to but not including the <fui-tree>. */
  private getAncestors(item: FluentTreeItem): FluentTreeItem[] {
    const ancestors: FluentTreeItem[] = [];
    let parent: HTMLElement | null = item.parentElement;
    while (parent && !isTree(parent)) {
      if (isTreeItem(parent)) {
        ancestors.push(parent as unknown as FluentTreeItem);
      }
      parent = parent.parentElement;
    }
    return ancestors;
  }

  /** Determines whether an item is visible: all ancestors must be open. */
  private isVisible(item: FluentTreeItem): boolean {
    const ancestors = this.getAncestors(item);
    return ancestors.every(a => a.open === true);
  }

  /** Returns all visible, enabled items in DOM order within the owning tree. */
  private getVisibleTreeItems(): FluentTreeItem[] {
    const tree = this.getOwningTree();
    if (!tree) return [];
    const all = Array.from(tree.querySelectorAll(TREE_ITEM_SELECTOR)) as FluentTreeItem[];
    return all.filter(i => this.isVisible(i) && !i.disabled);
  }

  /** Build a path-based id like "0/2/1" from root using only slotted children at each level. */
  private generateDeterministicPathId(): string {
    const segments: number[] = [];
    let parent: HTMLElement | null = this.parentElement;
    let child: HTMLElement | null = null;

    while (parent) {
      if (!isTree(parent) && !isTreeItem(parent)) break;

      const siblings = Array.from(parent.querySelectorAll(DIRECT_CHILD_ITEMS_SELECTOR)) as FluentTreeItem[];

      const target = (child ?? (this as unknown as FluentTreeItem)) as FluentTreeItem;
      const index = siblings.indexOf(target);
      segments.push(index);

      if (isTree(parent)) break;

      child = parent;
      parent = parent.parentElement;
    }

    return segments.reverse().join('/');
  }

  /** Returns the appropriate chevron SVG based on the current open state. */
  private getChevronIcon() {
    if (!this.hasChildren) return '';
    return this.open ? 'chevron-down' : 'chevron-right';
  }

  /**
   * Renders a selection control (checkbox/radio) when selection is enabled,
   * or returns empty string if selection is disabled or not applicable.
   */
  private renderSelectionControl() {
    const tree = this.getOwningTree() as FluentTree | null;
    if (!tree || tree.selectionMode === 'none') {
      return '';
    }

    // Check if this item can be selected based on selectable setting
    const canSelect = tree.selectable === 'all' || (tree.selectable === 'leaf' && this.isLeaf);
    if (!canSelect) {
      return '';
    }

    const disabled = this.disabled || tree.disabled;

    if (tree.selectionMode === 'multiselect') {
      // Determine if this item should be indeterminate (has some but not all children selected)
      const isIndeterminate = this.isIndeterminate();

      return html`
        <${this.scope.tag('checkbox')}
          label=${this.label}
          hide-label
          class="tree-item-select"
          part="tree-item-select"
          tabindex="-1"
          ?checked=${this.selected}
          ?indeterminate=${isIndeterminate}
          ?disabled=${disabled}
          @click=${this.handleSelectionControlClick}
        ></${this.scope.tag('checkbox')}>
      `;
    } else if (tree.selectionMode === 'single') {
      // Generate a unique name for the radio group scoped to this tree
      const treeId = tree.getAttribute('id') || `tree-${Date.now()}`;
      const radioGroupName = `${treeId}-selection`;

      return html`
        <${this.scope.tag('radio')}
          label=${this.label}
          hide-label
          class="tree-item-select"
          part="tree-item-select"
          tabindex="-1"
          name=${radioGroupName}
          value=${this.value}
          ?checked=${this.selected}
          ?disabled=${disabled}
          @click=${this.handleSelectionControlClick}
        ></${this.scope.tag('radio')}>
      `;
    }

    return '';
  }

  /**
   * Determines if this item should show indeterminate state (some but not all children selected).
   */
  private isIndeterminate(): boolean {
    if (!this.hasChildren) return false;

    const tree = this.getOwningTree() as FluentTree | null;
    if (!tree || tree.selectionMode !== 'multiselect') return false;

    // Get child items
    const childSlot = this.shadowRoot?.querySelector('slot[name="tree-item"]') as HTMLSlotElement;
    const childItems = (childSlot?.assignedElements() || []) as FluentTreeItem[];

    if (childItems.length === 0) return false;

    const selectedChildren = childItems.filter(child => child.selected);
    return selectedChildren.length > 0 && selectedChildren.length < childItems.length;
  }

  /**
   * Handles clicks on the selection control (checkbox/radio).
   */
  private handleSelectionControlClick = (event: Event) => {
    event.preventDefault(); // Prevent the default checkbox/radio behavior
    event.stopPropagation(); // Prevent triggering container click
    this.toggleSelection();
  };

  /**
   * Renders a chevron toggle when expandable, an unread indicator for leaf nodes,
   * or a spacer to preserve alignment for non-expandable items.
   */
  private renderChevron() {
    if (this.unread && !this.hasChildren) {
      return html`<div class="tree-item-unread-indicator" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="2" fill="#424242" />
        </svg>
      </div>`;
    }

    if (!this.hasChildren) {
      return html`<div class="tree-item-chevron-spacer" aria-hidden="true"></div>`;
    }

    // While loading, replace chevron with spinner occupying the same space
    // Spinner is hidden from AT while aria-busy is present on container
    const tree = this.getOwningTree() as FluentTree | null;
    if (this.loading) {
      return html`
        <div class="tree-item-spinner" aria-hidden="true">
          <${this.scope.tag('spinner')} size=${tree?.size === 'small' ? 'extra-tiny' : 'tiny'} aria-label="Loading"></${this.scope.tag('spinner')}>
        </div>
      `;
    }

    return html`
      <button
        class="tree-item-chevron"
        part="tree-item-chevron"
        aria-hidden="true"
        tabindex="-1"
        @click=${this.handleChevronClick}
      >
        <${this.scope.tag('icon')} name=${this.getChevronIcon()} aria-hidden="true"></${this.scope.tag('icon')}>
      </button>
    `;
  }

  /**
   * Renders the main item content. In `persona` layout, subtext renders as secondary text and
   * optional `tertiaryText` is displayed adjacent to the end slot.
   */
  private renderContent() {
    return html`
      <div class="tree-item-content">
        <slot name="before" class="tree-item-before" part="tree-item-before"></slot>

        <div class="tree-item-main">
          <div class="tree-item-text" part="tree-item-text">
            <slot @slotchange=${this.handleSlotChange}></slot>
            ${this.layout === 'persona'
              ? html`<slot
                  name="subtext"
                  class="tree-item-secondary-text"
                  part="tree-item-secondary-text"
                  @slotchange=${this.handleSlotChange}
                ></slot>`
              : ''}
          </div>
          <slot name="after" class="tree-item-after" part="tree-item-after"></slot>
        </div>

        <div class="tree-item-end-container">
          ${this.layout === 'persona' && this.tertiaryText
            ? html`<div class="tree-item-tertiary-text" part="tree-item-tertiary-text">${this.tertiaryText}</div>`
            : ''}
          <slot name="end" class="tree-item-end" part="tree-item-end"></slot>
        </div>
      </div>
    `;
  }

  /** Renders the container for nested items with role="group" and the `tree-item` slot. */
  private renderChildren() {
    return html`
      <div class="tree-item-children" role="group">
        <slot name="tree-item" @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
  }

  /** Root render: container + chevron + selection + content + children, with ARIA wiring. */
  protected override render() {
    const containerClasses = {
      'tree-item-container': true,
      'tree-item-container--disabled': this.disabled,
    };
    return html`
      <div
        class=${classMap(containerClasses)}
        part="tree-item-container"
        aria-selected=${ifDefined(this.selected ? 'true' : undefined)}
        aria-disabled=${this.disabled || this.isTreeDisabled() ? 'true' : 'false'}
        aria-busy=${ifDefined(this.loading ? 'true' : undefined)}
        tabindex=${this.firstItem ? '0' : '-1'}
        @click=${this.handleContainerClick}
        @keydown=${this.handleKeyDown}
      >
        ${this.renderChevron()} ${this.renderSelectionControl()} ${this.renderContent()}
      </div>
      ${this.renderChildren()}
    `;
  }
}

export default FluentTreeItem;
