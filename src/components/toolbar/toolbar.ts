// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property } from 'lit/decorators.js';

import { CharmElement } from '@charm-ux/core';

import { FluentButtonGroup } from '../button-group/button-group.js';
import { FluentPopOver } from '../pop-over/pop-over.js';

import styles from './toolbar.styles.js';

/**
 * A Toolbar is a container for grouping a set of controls, often action controls (e.g. buttons) or input controls
 *
 * @tag fui-toolbar
 * @since 1.0.0
 * @status early-release
 *
 * @slot - Default slot for toolbar items.
 * @slot anchor - Slot for anchor element for floating toolbar.
 * @slot content -Slot for content at the end of the toolbar.
 *
 * @csspart toolbar-base - Allows for custom styles on toolbar base
 *
 * @cssproperty --toolbar-bg-color - background color of the toolbar
 * @cssproperty --toolbar-button-pressed-bg-color - background color of selected toolbar buttons
 * @cssproperty --toolbar-button-pressed-fg-color - foreground color of selected toolbar buttons
 * @cssproperty --toolbar-divider-color - color of toolbar dividers
 * @cssproperty --toolbar-divider-height - height of toolbar dividers
 * @cssproperty --toolbar-fg-color - foreground color of the toolbar
 * @cssproperty --toolbar-group-gap - space between child button groups
 * @cssproperty --toolbar-padding-x - toolbar horizontal padding
 * @cssproperty --toolbar-padding-y - toolbar vertical padding
 * @cssproperty --toolbar-transition-in - for floating toolbars, the enter transition
 * @cssproperty --toolbar-transition-out - for floating toolbars, the exit transition
 *
 * @event item-selected - For select toolbars, emitted when an item is selected.
 *
 * @dependency pop-over
 **/

export class FluentToolbar extends FluentButtonGroup {
  public static override baseName = 'toolbar';

  public static override styles = [...super.styles, styles];

  /**
   * The toolbar's height (default medium)
   **/
  @property({ type: String, reflect: true })
  public size?: 'small' | 'medium' | 'large';

  /**
   * Creates a floating toolbar
   **/
  @property({ type: Boolean, reflect: true })
  public floating?: boolean;

  @property()
  public anchor?: Element | string;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentPopOver];
  }
  constructor() {
    super();
    this.toolbar = true;
  }

  protected override setAttributes() {
    super.setAttributes();
    // Set child button attributes
    const buttonGroups = this.buttonGroups;
    buttonGroups.forEach(buttonGroup => {
      if (this.vertical) {
        buttonGroup.setAttribute('vertical', '');
      }
    });
    if (Array.from(this.slottedElements).some(el => el.hasAttribute('button-group-overflow'))) {
      this.toggleAttribute('has-overflow', true);
    }
  }
  protected floatingTemplate() {
    return html`
        <${this.scope.tag('pop-over')}
          part="toolbar-pop-over"
          fixed-placement
          hide-arrow
          anchor=${ifDefined(this.anchor)}
        >
          <slot name="anchor" slot="anchor"></slot>
          ${this.toolbarTemplate()}
        </${this.scope.tag('pop-over')}>
        `;
  }

  /** Generates the template for the inline drawer by using the push pane component. */
  protected toolbarTemplate() {
    return html`
      <div
        part="toolbar-base"
        class="button-group"
        role=${this.toolbar ? 'toolbar' : 'group'}
        aria-label=${ifDefined(this.label)}
      >
        <div class="main">
          <slot @slotchange=${this.initializeSlottedElements}></slot>
        </div>
        <div class="content">
          <slot name="content"></slot>
        </div>
      </div>
    `;
  }

  protected override buttonGroupTemplate() {
    return this.floating ? this.floatingTemplate() : this.toolbarTemplate();
  }
}
export default FluentToolbar;
