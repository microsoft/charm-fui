// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html, literal } from 'lit/static-html.js';
import { LitElement } from 'lit';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property } from 'lit/decorators.js';
import { FluentIcon } from '../icon/icon.js';
import styles from './nav-item.styles.js';

export type TargetTypes = '_blank' | '_self' | '_parent' | '_top';

/**
 * A nav item represents a single item in a nav menu.
 *
 * @tag fui-nav-item
 * @since 1.0.0
 * @status early-release
 *
 * @slot icon - Utilized for specifying the icon of the nav item.
 * @slot label - Utilized for specifying the label of the nav item.
 * @slot expand-icon - Utilized for specifying the expand icon of the nav item.
 * @slot collapse-icon - Utilized for specifying the collapse icon of the nav item.
 *
 * @event nav-item-select - Dispatched when the nav item is selected.
 * @event nav-item-expand - Dispatched when the nav item is expanded.
 *
 * @cssproperty --nav-item-width - The width of the nav item.
 * @cssproperty --nav-item-height - The height of the nav item.
 * @cssproperty --nav-item-indicator-color - The color of the active indicator of the nav item.
 * @cssproperty --nav-item-indicator-transition - The transition of the nav item indicator.
 * @cssproperty --nav-item-transition - The transition of the nav item.
 * @cssproperty --nav-item-bg-color - The background color of the nav item.
 * @cssproperty --nav-item-fg-color - The foreground color of the nav item.
 * @cssproperty --nav-item-hover-bg-color - The background color of the nav item when hovered.
 * @cssproperty --nav-item-hover-fg-color - The foreground color of the nav item when hovered.
 * @cssproperty --nav-item-active-bg-color - The background color of the nav item when active.
 * @cssproperty --nav-item-active-fg-color - The foreground color of the nav item when active.
 * @cssproperty --nav-item-icon-size - The size of the icon of the nav item.
 **/
export class FluentNavItem extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'nav-item';
  public static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  /** Represents whether the nav item is currently disabled. */
  @property({ type: Boolean, reflect: true })
  public disabled?: boolean;

  /** Represents the href of the nav item. */
  @property({ reflect: true })
  public href?: string;

  /** Represents the label of the nav item. */
  @property({ reflect: true })
  public label?: string;

  /** Represents whether the nav item is split control. */
  @property({ type: Boolean, reflect: true })
  public split?: boolean;

  /** Represents the target of the nav item. */
  @property({ reflect: true })
  public target?: TargetTypes;

  /** Label for the expand toggle button */
  @property({ reflect: true, attribute: 'toggle-label' })
  public toggleLabel?: string;

  /** Represents whether the nav item has child items. */
  protected hasChildItem?: boolean;

  /** Represents whether the nav item is currently expanded. */
  protected _expanded = false;

  /*
   * Represents whether the nav item is currently selected.
   */
  protected _selected = false;

  /** Represents the selected child index. */
  protected selectedChildIndex?: number;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }

  /** Represents the expanded state of the component. */
  @property({ type: Boolean, reflect: true })
  public get expanded(): boolean {
    return this._expanded;
  }

  /** Represents whether the nav item is currently active. */
  @property({ type: Boolean, reflect: true })
  public get selected(): boolean {
    return this._selected;
  }

  /** Sets the expanded state of the nav item. */
  public set expanded(value: boolean) {
    this._expanded = value;
    this.toggleExpandState();
    this.toggleChildVisibility();
  }

  /** Sets the selected state of the nav item */
  public set selected(value: boolean) {
    this._selected = value;
    this.updateSelectedStateOnIcon();
    if (!this.selected && !this.expanded) {
      this.selectedChildIndex = undefined;
    }
    this.emit('nav-item-select');
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
  }

  /** Focuses the appropriate control element based on the split property. */
  public focusControl() {
    const control = this.shadowRoot?.querySelector(this.split ? '.toggle-button' : '.control') as HTMLElement;
    control?.focus();
  }

  /** Overrides the focus method to focus the control element. */
  public override focus() {
    super.focus();
    const control = this.shadowRoot?.querySelector('.control') as HTMLElement;
    control?.focus();
  }

  protected override updated(changedProperties: Map<string | number | symbol, unknown>) {
    super.updated(changedProperties);
    if (changedProperties.has('selected')) {
      this.updateSelectedStateOnIcon();
    }
  }

  /** Updates the selected state on the slotted icon. */
  protected updateSelectedStateOnIcon() {
    const slot = this.shadowRoot?.querySelector('slot[name="icon"]') as HTMLSlotElement;
    const assignedNodes = slot?.assignedElements({ flatten: true }) || [];
    const icon = assignedNodes.find(node => node.hasAttribute('icon')) as HTMLElement;

    if (!icon) {
      return;
    }

    if (icon) {
      if (this._selected) {
        icon.setAttribute('selected', '');
      } else {
        icon.removeAttribute('selected');
      }
    }
  }

  /** Toggles the visibility of the child items. */
  protected toggleChildVisibility() {
    this.querySelectorAll<HTMLElement>('[nav-item]').forEach(item => {
      item.hidden = !this.expanded;
    });
  }

  /** Handles click events on the nav item and toggles the expansion state of the item. */
  protected handleNavItemClick(event: MouseEvent): void {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const target = event.currentTarget as HTMLElement;

    if (target.classList.contains('toggle-button') || (this.hasChildItem && !this.split)) {
      this.expanded = !this.expanded;
    } else {
      this.selected = true;
    }
  }

  /** Responds to changes in the slot's content by updating component state based on the presence of assigned nodes. */
  protected handleSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    const nodes = slot.assignedElements({ flatten: true });
    this.hasChildItem = nodes.length > 0;

    nodes.forEach(child => {
      (child as HTMLElement).hidden = !this.expanded;
      (child as HTMLElement).setAttribute('child-item', '');
    });

    this.requestUpdate();
  }

  /** Toggles the expansion state of this nav item and manages the visibility of its child items. */
  protected toggleExpandState() {
    this.toggleChildVisibility();

    this.updateChildItemSelectionState();
    this.emit('nav-item-expand');
  }

  /** Updates the selection state of child items based on the expansion state of the nav item. */
  protected updateChildItemSelectionState() {
    const childItems = Array.from(this.querySelectorAll('[nav-item]')) as FluentNavItem[];

    if (!this.expanded) {
      const selectedChild = childItems.find(child => child.selected);
      if (selectedChild && childItems.includes(selectedChild)) {
        this.selected = true;

        this.selectedChildIndex = childItems.indexOf(selectedChild);
      }
    } else {
      this.selectChild(childItems);
    }
  }

  /** Selects the child item based on the selectedChildIndex. */
  protected selectChild(childItems: FluentNavItem[]) {
    if (this.selectedChildIndex !== undefined) {
      const childToFocus = childItems[this.selectedChildIndex];
      if (childToFocus) {
        childToFocus.addEventListener('nav-item-select', this.preventEventPropagation);
        childToFocus.selected = true;
        childToFocus.removeEventListener('nav-item-select', this.preventEventPropagation);
        this.selected = false;
      }
      this.selectedChildIndex = undefined;
    }
  }

  /** Prevents the event propagation. */
  protected preventEventPropagation(event: Event) {
    event.stopPropagation();
  }

  /** Generates a template for the toggle icon used in the nav item. */
  protected toggleChildIconTemplate() {
    return html`
    <span class="toggle-icon">
      <slot name="${this.expanded ? 'expand-icon' : 'collapse-icon'}">
        <${this.scope.tag('icon')}
            class="chevron-right"
            part="nav-item-chevron"
            name="chevron-right"
            ></${this.scope.tag('icon')}>
          </slot>
        </span>
    `;
  }

  /** Generates a template for the toggle icon used in the nav item. */
  protected navItemToggleChildTemplate() {
    return html`
      <button
        class="toggle-button"
        part="nav-item-toggle-button"
        @click=${this.handleNavItemClick}
        aria-label="${ifDefined(this.toggleLabel)}"
        aria-expanded="${this.expanded ? 'true' : 'false'}"
      >
        ${this.toggleChildIconTemplate()}
      </button>
    `;
  }

  /** Generates a template for the control tag used in the nav item. */
  protected navItemControlTagTemplate(iconInside: boolean) {
    const isLink = !!this.href;
    const tag = isLink ? literal`a` : literal`button`;

    return html`
      <${tag}
        class="control"
        part="nav-item-control"
        aria-disabled=${ifDefined(this.disabled)}
        aria-expanded=${ifDefined(this.hasChildItem && !this.href ? String(!!this.expanded) : 'undefined')}
        aria-current=${ifDefined(isLink && this.selected ? 'page' : undefined)}
        href=${ifDefined(isLink && !this.disabled ? this.href : undefined)}
        target=${ifDefined(isLink && !this.disabled ? this.target : undefined)}
        @click=${this.handleNavItemClick}
      >
        <div class="icon" aria-hidden="true"><slot name="icon"></slot></div>
        <div class="label"><slot name="label">${this.label}</slot></div>
        ${iconInside && this.hasChildItem ? html`${this.toggleChildIconTemplate()}` : ''}
      </${tag}>
    `;
  }

  /** Generates a template for the split control used in the nav item. */
  protected navItemSplitControlTemplate() {
    return html`
      ${this.navItemControlTagTemplate(false)} ${this.hasChildItem ? this.navItemToggleChildTemplate() : ''}
    `;
  }

  /** Generates a template for the single button control used in the nav item. */
  protected navItemSingleButtonTemplate() {
    return html` ${this.navItemControlTagTemplate(true)} `;
  }

  /** Generates a template for the nav item. */
  protected navItemTemplate() {
    return html`
      <div class="base" part="nav-item-base">
        <div class="control-container" part="nav-item-control-container">
          ${this.split ? this.navItemSplitControlTemplate() : this.navItemSingleButtonTemplate()}
        </div>
        <div class="child-items" part="child-items" role="list">
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `;
  }

  protected override render() {
    return this.navItemTemplate();
  }
}

export default FluentNavItem;
