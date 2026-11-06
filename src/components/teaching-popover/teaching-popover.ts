// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { CharmElement, HasSlotController } from '@charm-ux/core';
import Icon from '../icon/icon.js';
import { FluentPopOver } from '../pop-over/pop-over.js';
import styles from './teaching-popover.styles.js';

/**
 * A teaching popover displays educational content on top of other content to guide users through new features.
 * This component wraps the existing pop-over component and provides an extensible UI for onboarding.
 *
 * @tag fui-teaching-popover
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 * @dependency pop-over
 *
 * @slot - Default content slot, including inline links.
 * @slot anchor - Required. The element the teaching popover is anchored to. Extended from pop-over.
 * @slot header-icon - Optional. Icon displayed in the header.
 * @slot header-text - Optional string. Displays "Tips" (or similar) in the caption1 strong style.
 * @slot imagery - Optional. Centered image area (288px max width).
 * @slot heading - Required. Appears in subtitle2 style as the title.
 * @slot footer - Required. Button layout for actions.
 *
 * @csspart teaching-popover-header - Wraps icon + header text + dismiss button.
 * @csspart teaching-popover-body-wrapper - Wraps the entire teaching popover content.
 * @csspart teaching-popover-imagery - Wraps image or animation content.
 * @csspart teaching-popover-heading - Wraps the title text.
 * @csspart teaching-popover-body-text - Wraps the body copy.
 * @csspart teaching-popover-footer - Wraps footer layout and buttons.
 *
 * @cssproperty --teaching-popover-width - Width of the teaching popover (default: 320px).
 * @cssproperty --teaching-popover-padding - Padding of the teaching popover (default: 16px).
 * @cssproperty --teaching-popover-border-radius - Border radius of the teaching popover (default: 4px).
 * @cssproperty --teaching-popover-imagery-max-width - Maximum width of the imagery section (default: 288px).
 * @cssproperty --teaching-popover-shadow - Box shadow of the teaching popover (default: var(--shadow-16)).
 * @cssproperty --teaching-popover-header-bottom-spacing - Bottom spacing for the header section (default: 8px).
 * @cssproperty --teaching-popover-imagery-bottom-spacing - Bottom spacing for the imagery section (default: 12px).
 * @cssproperty --teaching-popover-heading-bottom-spacing - Bottom spacing for the heading section (default: 8px).
 * @cssproperty --teaching-popover-footer-top-spacing - Top spacing for the footer section (default: 24px).
 * @cssproperty --teaching-popover-arrow-size - Size of the arrow (inherited from pop-over).
 * @cssproperty --teaching-popover-bg-color - The background color of the pop-over and arrow (inherited from pop-over).
 * @cssproperty --teaching-popover-fg-color - The foreground color of the dialog (inherited from pop-over).
 * @cssproperty --teaching-popover-max-height - Maximum height of pop-over (inherited from pop-over).
 * @cssproperty --teaching-popover-hide-transition - Transition for hiding the pop-over (inherited from pop-over).
 * @cssproperty --teaching-popover-show-transition - Transition for showing the pop-over (inherited from pop-over).
 *
 * @event teaching-popover-show - Emitted when the teaching popover is shown.
 * @event teaching-popover-after-show - Emitted after the teaching popover is visible and all transitions are complete.
 * @event teaching-popover-hide - Emitted when the teaching popover closes.
 * @event teaching-popover-after-hide - Emitted after the teaching popover is closed and all transitions are complete.
 * @event teaching-popover-request-close - Emitted before the teaching popover is closed.
 */
export class FluentTeachingPopover extends FluentPopOver {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'teaching-popover';

  /** The header text. Displays a string like "Tips" in caption1 strong style. */
  @property({ attribute: 'header-text' })
  public headerText?: string = 'Tips';

  protected override readonly hasSlotController = new HasSlotController(
    this,
    'anchor',
    'header-icon',
    'header-text',
    'imagery',
    'heading',
    'footer'
  );

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Icon];
  }

  /** Handles dismiss button click */
  protected handleDismiss() {
    this.emitRequestClose('document');
  }

  /** Template for the header icon section */
  protected headerIconTemplate() {
    return html`
      <span
        class=${classMap({
          'header-icon': true,
          'visually-hidden': !this.hasSlotController.test('header-icon'),
        })}
      >
        <slot name="header-icon"></slot>
      </span>
    `;
  }

  /** Template for the header section */
  protected headerTemplate() {
    return html`
      <div class="header" part="teaching-popover-header">
        <div class="header-content">
          ${this.headerIconTemplate()}
          <span
            class=${classMap({
              'header-text': true,
              'visually-hidden': !(this.headerText || this.hasSlotController.test('header-text')),
            })}
          >
            <slot name="header-text">${this.headerText}</slot>
          </span>
        </div>
        <button class="dismiss-button" aria-label="Dismiss" role="button" @click=${this.handleDismiss}>
          <${this.scope.tag('icon')} name="dismiss" aria-hidden="true"></${this.scope.tag('icon')}>
        </button>
      </div>
    `;
  }

  /** Template for the imagery section */
  protected imageryTemplate() {
    return html`
      <div
        class=${classMap({
          imagery: true,
          'visually-hidden': !this.hasSlotController.test('imagery'),
        })}
        part="teaching-popover-imagery"
      >
        <slot name="imagery"></slot>
      </div>
    `;
  }

  /** Template for the heading section */
  protected headingTemplate() {
    return html`
      <div
        class=${classMap({
          heading: true,
          'visually-hidden': !(this.heading || this.hasSlotController.test('heading')),
        })}
        part="teaching-popover-heading"
      >
        <slot name="heading">${this.heading}</slot>
      </div>
    `;
  }

  /** Template for the body text section */
  protected bodyTextTemplate() {
    return html`
      <div class="body-text" part="teaching-popover-body-text">
        <slot></slot>
      </div>
    `;
  }

  /** Template for the footer section */
  protected footerTemplate() {
    return html`
      <div
        class=${classMap({
          footer: true,
          'visually-hidden': !this.hasSlotController.test('footer'),
        })}
        part="teaching-popover-footer"
      >
        <slot name="footer"></slot>
      </div>
    `;
  }

  /** Generates the template for the teaching popover body */
  protected override popoverBodyTemplate() {
    return html`
      <div
        class="teaching-popover-body-wrapper"
        part="teaching-popover-body-wrapper"
        @transitionend=${this.handleTransitionEnd}
      >
        ${this.headerTemplate()} ${this.imageryTemplate()} ${this.headingTemplate()} ${this.bodyTextTemplate()}
        ${this.footerTemplate()}
      </div>
    `;
  }

  /** Generates the template for the teaching popover */
  protected override popupControlTemplate() {
    return html`
      <dialog
        class="popup teaching-popover"
        open
        part="popup-base"
        role="dialog"
        aria-labelledby="teaching-popover-label"
        @transitionend=${this.handleTransitionEnd}
      >
        <span id="teaching-popover-label" class="visually-hidden">${this.headerText}</span>
        ${this.popoverBodyTemplate()} ${this.arrowTemplate()}
      </dialog>
    `;
  }
}

export default FluentTeachingPopover;
