// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import CharmFocusableElement from '@charm-ux/core/dist/base/focusable-element/charm-focusable-element.js';
import { startTemplate as coreStartTemplate } from '@charm-ux/core/dist/templates/start.js';
import styles from './tag.styles.js';

/**
 * A Tag provides a visual representation of an attribute, person, or asset.
 *
 * @tag fui-tag
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/0JIwHyPDlwQXbssABMSd3h/Tag-(previously-Pill)?m=auto
 *
 * @event dismiss - custom event that indicates when the dismiss icon has been clicked
 *
 * @slot default - The primary content of the tag.
 * @slot start - Visual prefix icon or similar element.
 * @slot dismiss-icon - Slot for the dismiss icon.
 *
 * @csspart tag-base - The component's base wrapper.
 * @csspart tag-start - The container that wraps the prefix.
 * @csspart tag-primary - The container for the primary content.
 * @csspart tag-secondary - The container for the secondary content.
 * @csspart tag-dismiss-icon - The container that wraps the dismiss icon.
 *
 * @cssproperty --tag-avatar-size - determines the size of the avatar if present.
 * @cssproperty --tag-avatar-font-size - determines the font size of the avatar if present.
 * @cssproperty --tag-bg-color - determines the background color.
 * @cssproperty --tag-border-color - determines the border color.
 * @cssproperty --tag-border-radius - determines the border radius.
 * @cssproperty --tag-border-style - determines the border style.
 * @cssproperty --tag-border-width - determines the border width.
 * @cssproperty --tag-fg-color - determines the foreground color.
 * @cssproperty --tag-disabled-bg-color - determines the background color when disabled.
 * @cssproperty --tag-disabled-border-color - determines the border color when disabled.
 * @cssproperty --tag-disabled-fg-color - determines the foreground color when disabled.
 * @cssproperty --tag-hover-bg-color - determines the background color when hovered.
 * @cssproperty --tag-hover-border-color - determines the border color when hovered.
 * @cssproperty --tag-hover-fg-color - determines the foreground color when hovered.
 * @cssproperty --tag-focus-bg-color - determines the background color when focused.
 * @cssproperty --tag-focus-border-color - determines the border color when focused.
 * @cssproperty --tag-focus-fg-color - determines the foreground color when focused.
 * @cssproperty --tag-active-bg-color - determines the background color when active.
 * @cssproperty --tag-active-border-color - determines the border color when active.
 * @cssproperty --tag-active-fg-color - determines the foreground color when active.
 * @cssproperty --tag-dismiss-fg-hover-color - determines the dismiss icon foreground color when hovered.
 * @cssproperty --tag-dismiss-fg-active-color - determines the dismiss icon foreground color when active.
 **/
export class FluentTag extends CharmFocusableElement {
  public static override styles = [...super.styles, styles];

  public static override baseName = 'tag';

  /** A Tag can have filled, outline, or brand experience */
  @property({ type: String, reflect: true })
  public appearance?: 'brand' | 'filled' | 'outline';

  /** A Tag can be dismissible */
  @property({ type: Boolean, reflect: true })
  public dismissible?: boolean;

  /** A Tag can have rounded or circular shape */
  @property({ reflect: true })
  public shape?: 'circular' | 'rounded';

  /** A Tag has three sizes */
  @property({ reflect: true })
  public size?: 'medium' | 'small' | 'extra-small';

  /** A tag can have secondary text */
  @property({ type: String, reflect: true, attribute: 'secondary-text' })
  public secondaryText?: string;

  /** A tag can be disabled */
  @property({ type: Boolean, reflect: true })
  public disabled?: boolean;

  @property({ attribute: 'dismiss-label' })
  public dismissLabel?: string;

  /** Emits a "dismiss" event when dismiss is clicked */
  protected handleDismiss(e: MouseEvent) {
    if (this.disabled) {
      e.preventDefault();
      e.stopImmediatePropagation();
    } else {
      if (this.dismissible) {
        this.emit('dismiss');
      }
    }
  }

  /** Generates the template for the tag */
  protected tagTemplate() {
    return html`
      <button class="tag-base" part="tag-base" ?disabled=${this.disabled} @click=${this.handleDismiss}>
        ${this.startTemplate()} ${this.contentTemplate()} ${this.dismissIconTemplate()}
      </button>
    `;
  }

  /** Generates the start template */
  protected startTemplate() {
    return coreStartTemplate('tag-start');
  }

  /** Generates the template for the primary and secondary content */
  protected contentTemplate() {
    return html`
      <span class="primary" part="tag-primary">
        <slot class="primary"></slot>
      </span>
      ${this.secondaryText && html`<span class="secondary" part="tag-secondary">${this.secondaryText}</span>`}
    `;
  }

  /** Generates the close icon template */
  protected dismissIconTemplate() {
    return this.dismissible
      ? html`<span class="dismiss-icon" part="tag-dismiss-icon" role="img" aria-label=${
          this.dismissLabel ?? 'remove'
        }><slot name="dismiss-icon"><${this.scope.tag('icon')} name="dismiss"></${this.scope.tag('icon')}></slot></span>`
      : '';
  }

  protected override render() {
    return this.tagTemplate();
  }
}

export default FluentTag;
