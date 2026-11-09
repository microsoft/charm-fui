// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { CoreAlert } from '@charm-ux/core';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import styles from './message-bar.styles.js';

/**
 * A message bar displays a brief, important message to the user, with optional actions and dismiss functionality.
 *
 * @tag fui-message-bar
 * @since 0.0.0
 * @status early-release
 * @figma https://www.figma.com/design/3SlxyaJA3tpLs5rVZ4oTVj/Avatar?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @slot - The default slot for the message content.
 * @slot icon - The icon displayed at the start of the message bar.
 * @slot heading - The heading text of the message bar.
 * @slot action - Action buttons displayed in the message bar.
 *
 * @csspart message-bar-base - The base wrapper of the message bar.
 * @csspart message-bar-icon - The icon container.
 * @csspart message-bar-message - The message text container.
 * @csspart message-bar-dismiss-button - The dismiss button.
 * @csspart message-bar-actions - The actions container.
 * @csspart message-bar-content - The content wrapper.
 *
 * @event message-bar-show - Emitted when the alert is opened.
 * @event message-bar-after-show - Emitted after the alert is opened and the transitions are complete.
 * @event message-bar-hide - Emitted when the alert is closed.
 * @event message-bar-after-hide - Emitted after the alert is closed and the transitions are complete.
 *
 * @cssproperty --message-bar-actions-gap - The gap between the message bar actions.
 * @cssproperty --message-bar-bg-color - The background color of the message bar.
 * @cssproperty --message-bar-border - The border of the message bar.
 * @cssproperty --message-bar-button-bg-color - The background color of the message bar button.
 * @cssproperty --message-bar-button-hover-bg-color - The background color of the message bar button on hover.
 * @cssproperty --message-bar-button-active-bg-color - The background color of the message bar button when active.
 * @cssproperty --message-bar-button-border - The border of the message bar button.
 * @cssproperty --message-bar-button-font-size - The font size of the message bar button.
 * @cssproperty --message-bar-button-padding - The padding of the message bar button.
 * @cssproperty --message-bar-fg-color - The foreground color of the message bar.
 * @cssproperty --message-bar-font-size - The font size of the message bar.
 * @cssproperty --message-bar-font-weight - The font weight of the message bar.
 * @cssproperty --message-bar-heading-font-size - The font size of the message bar heading.
 * @cssproperty --message-bar-heading-font-weight - The font weight of the message bar heading.
 * @cssproperty --message-bar-icon-fg-color - The foreground color of the message bar icon.
 * @cssproperty --message-bar-icon-margin - The margin of the message bar icon.
 * @cssproperty --message-bar-icon-size - The size of the message bar icon.
 * @cssproperty --message-bar-message-margin - The margin of the message bar message.
 * @cssproperty --message-bar-padding - The padding of the message bar.
 * @cssproperty --message-bar-transition - The transition of the message bar.
 * @cssproperty --message-bar-min-height - The minimum height of the message bar.
 * @cssproperty --message-bar-border-radius - The border radius of the message bar.
 * @cssproperty --message-bar-translate-y-start - The start of the y translation of the message bar.
 * @cssproperty --message-bar-translate-y-end - The end of the y translation of the message bar.
 **/
export class FluentMessageBar extends CoreAlert {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'message-bar';

  /** The intent of the message bar. */
  @property({ reflect: true })
  public intent?: 'success' | 'warning' | 'error' | 'info';

  /** The layout type of the message bar. */
  @property({ reflect: true })
  public layout?: 'single' | 'multi';

  /** The shape of the message bar. */
  @property({ reflect: true })
  public shape?: 'rounded' | 'square';

  /** The state of the message bar if it is compact. */
  @state()
  protected isCompact: boolean = false;

  private resizeObserver?: ResizeObserver;

  public override firstUpdated() {
    super.firstUpdated();
    this.handleResize();
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  protected handleResize() {
    if (!this.messageContainer) return;

    const initialLineHeight = parseInt(getComputedStyle(this.messageContent!).lineHeight);

    let storedCompactBaseWidth: number | null = null;

    this.resizeObserver = new ResizeObserver(entries => {
      const entry = entries[0];
      if (!entry) return;

      const { blockSize: height } = entry.borderBoxSize[0];
      const baseWidth = this.base?.offsetWidth || 0;

      if (!this.isCompact && height > initialLineHeight) {
        this.isCompact = true;
        storedCompactBaseWidth = baseWidth;
      } else if (this.isCompact && height <= initialLineHeight && baseWidth > storedCompactBaseWidth!) {
        this.isCompact = false;
      }
    });

    this.resizeObserver.observe(this.messageContainer);
  }

  /** Generates the template for the icon. */
  protected override iconTemplate() {
    return html` <div
      part="message-bar-icon"
      class="alert-icon"
      ?hidden=${!this.hasSlotController.hasNamedSlot('icon')}
    >
      <slot name="icon"></slot>
    </div>`;
  }

  /** Generates the template for the text in the content. */
  protected override textTemplate() {
    return html` <div part="message-bar-message" class="alert-message-container">
      <div class="alert-message-inner-container" tabindex="-1">
        <h3 class="alert-heading" ?hidden=${!(this.hasSlotController.hasNamedSlot('heading') || this.heading)}>
          <slot name="heading">${this.heading}</slot>
        </h3>
        <slot></slot>
      </div>
    </div>`;
  }

  /** Generates the template for the close button. */
  protected override dismissibleButtonTemplate() {
    return html` ${this.dismissible
      ? html`
        <button
        class="dismiss-button"
          part="message-bar-dismiss-button"
          @click=${this.hide}
        >
          <${this.scope.tag('icon')} name="dismiss" label=${this.closeLabel}>
          </${this.scope.tag('icon')}>
        </button>
      `
      : ''}`;
  }

  /** Generates the template for the action slot. */
  protected override actionTemplate() {
    return html` <div
      class=${classMap({
        'alert-actions': true,
      })}
      part="message-bar-actions"
    >
      <slot name="action"></slot>
    </div>`;
  }

  /** Generates the template for the content. */
  protected override contentTemplate() {
    return html` <div
      part="message-bar-content"
      class=${classMap({
        'alert-content': true,
        compact: this.isCompact,
      })}
    >
      ${this.iconTemplate()} ${this.textTemplate()} ${this.actionTemplate()} ${this.dismissibleButtonTemplate()}
    </div>`;
  }

  /** Generates the template for the alert. */
  protected override alertTemplate() {
    return html`
      <div class="alert-wrapper" @transitionend=${this.handleTransitionEnd}>
        <div
          part="message-bar-base"
          class=${classMap({
            alert: true,
            'has-actions': this.hasSlotController.test('action'),
          })}
          role="alert"
          aria-live=${this.politeness}
        >
          ${this.contentTemplate()}
        </div>
      </div>
    `;
  }
}

export default FluentMessageBar;
