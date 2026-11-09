// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CorePopup, HasSlotController } from '@charm-ux/core';
import { html } from 'lit/static-html.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { property, state } from 'lit/decorators.js';
import styles from './pop-over.styles.js';

export type popOverCloseSource = 'document' | 'trigger' | 'escape' | 'tab';

/**
 * A popover displays content on top of other content.
 *
 * @tag fui-pop-over
 * @since 1.0.0
 * @status early-release
 *
 * @dependency popup
 *
 * @slot - The content of the dialog.
 * @slot anchor - The element the pop-over is anchored to. Clicking this element will trigger it's visibility by default.
 * @slot heading - The pop-over heading text. Alternatively, you can use the `heading` attribute.
 *
 * @csspart pop-over-base - The component's base container.
 * @csspart pop-over-body - Body content of the pop-over.
 * @csspart pop-over-content - Container with the main content.
 * @csspart pop-over-dialog - The dialog component.
 * @csspart pop-over-dialog-wrapper - The dialog's wrapper.
 * @csspart pop-over-heading - Container of the heading text.
 * @csspart pop-over-overlay - The overlay that covers the screen when the pop-over is open.
 * @csspart pop-over-arrow - The arrow's container. Avoid setting `top|bottom|left|right` properties, as these values are assigned dynamically as the popup moves. This is most useful for applying a background color to match the popup, and maybe a border or box shadow.
 *
 * @cssproperty --pop-over-arrow-size - Size of the arrow.
 * @cssproperty --pop-over-border-radius - Border radius of dialog.
 * @cssproperty --pop-over-box-shadow - Box shadow of dialog.
 * @cssproperty --pop-over-bg-color - The background color of the pop-over and arrow.
 * @cssproperty --pop-over-fg-color - The foreground color of the dialog.
 * @cssproperty --pop-over-padding - Padding of pop-over.
 * @cssproperty --pop-over-max-height - Maximum height of pop-over.
 * @cssproperty --pop-over-hide-transition - Transition for hiding the pop-over.
 * @cssproperty --pop-over-show-transition - Transition for showing the pop-over.
 * @cssproperty --pop-over-width - Width of pop-over.
 *
 * @event popup-show @ignore
 * @event popup-after-show @ignore
 * @event popup-hide @ignore
 * @event popup-after-hide @ignore
 * @event pop-over-show - Emitted when the pop-over is shown.
 * @event pop-over-after-show - Emitted after the pop-over is visible and all transitions are complete.
 * @event pop-over-hide - Emitted when the pop-over closes.
 * @event pop-over-after-hide - Emitted after the pop-over is closed and all transitions are complete.
 * @event {{ source: 'document' | 'trigger' | 'escape'  }} popup-request-close - Emitted before the pop-over is closed. This may occur by clicking the document outside of the pop-over, clicking the trigger button, pressing the escape key, or clicking the close button.
 **/
export class FluentPopOver extends CorePopup {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'pop-over';

  /** The heading text. Alternatively, you can use the `heading` slot. */
  @property() public heading?: string;

  /** Set the popup to use a fixed position strategy. The default strategy works well in most cases, but if overflow is clipped, using a fixed position strategy can often workaround it. */
  @property({ type: Boolean, attribute: 'fixed-placement', reflect: true }) public fixedPlacement?: boolean;

  /** The amount of space between the arrow and the edges of the dialog. */
  @property({ attribute: 'arrow-offset', type: Number }) public arrowOffset?: number;

  /** The minimum amount of space allowed between the edge of the dialog and the edge of the viewport. */
  @property({ attribute: 'viewport-threshold', type: Number }) public viewportThreshold?: number;

  /** Hides the arrow. */
  @property({ type: Boolean, reflect: true, attribute: 'hide-arrow' }) public hideArrow = false;

  /** Appearance of the pop over. */
  @property({ reflect: true })
  public appearance?: 'default' | 'brand' | 'inverted';

  protected _triggerElement?: HTMLElement | null;
  protected readonly hasSlotController = new HasSlotController(this, 'anchor', 'heading');

  /** @internal - used to reference a pop-over trigger element */
  @state()
  protected get triggerElement(): HTMLElement | undefined {
    return this._triggerElement ?? undefined;
  }

  public constructor() {
    super();
    this.distance = 13;
    this.flip = true;
    this.flipFallbackStrategy = 'best-fit';
    this.shift = true;
    this.placement = 'bottom-start';
    this.flipPadding = 20;
    this.shiftPadding = 20;
    this.strategy = 'absolute';
    this.arrow = true;
    this.handleTriggerClick = this.handleTriggerClick.bind(this);
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();

    this.removeTriggerAria(this.triggerElement);
    this.triggerElement?.removeEventListener('click', this.handleTriggerClick);
  }

  public override firstUpdated(): void {
    super.firstUpdated();
    if (!this.open) {
      this.popup.hidden = true; // Hide the dialog initially
    }
  }

  public override async updated(changedProps: Map<string, unknown>): Promise<void> {
    await super.updated(changedProps);

    if (changedProps.has('viewportThreshold') && this.viewportThreshold !== undefined) {
      this.flipPadding = this.viewportThreshold;
      this.shiftPadding = this.viewportThreshold;
      this.autoSizePadding = this.viewportThreshold;
    }
    if (changedProps.has('hideArrow') && this.hideArrow) {
      this.arrow = false; // Disable arrow if hideArrow is true
    }
    if (changedProps.has('fixedPlacement') && this.fixedPlacement) {
      this.strategy = this.fixedPlacement ? 'fixed' : 'absolute';
    }
  }

  protected override async handleAnchorChange() {
    const oldAnchorElement = this.anchorEl;
    super.handleAnchorChange();
    this.triggerElement = this.anchorEl ?? null;
    this.triggerElementChanged(oldAnchorElement ?? null);
  }

  /** Handles the change of the triggerElement. */
  protected triggerElementChanged(oldTriggerElement: HTMLElement | null) {
    if (oldTriggerElement) {
      this.removeTriggerAria(this.triggerElement);
      oldTriggerElement.removeEventListener('click', this.handleTriggerClick);
    }

    if (this.triggerElement) {
      this.addTriggerAria(this.triggerElement);
      this.triggerElement.addEventListener('click', this.handleTriggerClick);
    }
  }

  /** @internal - used to reference a pop-over trigger element. */
  protected set triggerElement(value: HTMLElement | null) {
    const prev = this._triggerElement;
    this._triggerElement = value;
    this.triggerElementChanged(prev ?? null);
  }
  /** Handles the change of the open property. */
  protected override async onOpenChange(open: boolean) {
    super.onOpenChange(open);
    this.setTriggerAttribute(this.triggerElement!, 'expanded', open ? 'true' : 'false');
    if (open) {
      await this.updateComplete;
      this.setAttribute('tabindex', '-1'); // this is necessary for keydown event listeners
      await this.updateComplete;
      this.initialFocus();
    } else {
      this.removeAttribute('tabindex');
    }
  }

  /** Adds related aria attributes to the trigger. */
  protected addTriggerAria(element?: HTMLElement | null) {
    if (!element) return;
    this.setTriggerAttribute(element, 'expanded', this.open ? 'true' : 'false');
    this.setTriggerAttribute(element, 'haspopup', 'dialog');
  }

  /** Removes related aria attributes to the trigger. */
  protected removeTriggerAria(element?: HTMLElement | null) {
    if (!element) return;
    this.removeTriggerAttribute(element, 'expanded');
    this.removeTriggerAttribute(element, 'haspopup');
  }
  /** Sets the initial focus on the dialog. */
  protected initialFocus() {
    const autofocus: HTMLElement | null = this.querySelector('[autofocus]');
    if (autofocus) autofocus.focus({ preventScroll: true });
  }

  /** Handles clicking on the trigger. */
  protected handleTriggerClick() {
    this.toggle();
  }

  protected handleOverlayClick() {
    this.emitRequestClose('document');
  }

  /** Sets attribute on the trigger. */
  protected setTriggerAttribute(
    element: HTMLElement,
    attribute: 'expanded' | 'pressed' | 'label' | 'current' | 'haspopup' | 'controls',
    value: string
  ) {
    if (!element) return;

    if (element.hasAttribute('focusable') && (value === 'true' || value === 'false')) {
      element.toggleAttribute(attribute, value === 'true');
      return;
    }

    const attr = element.hasAttribute('focusable') ? attribute : `aria-${attribute}`;
    element.setAttribute(attr, value);
  }

  /** Removes attribute from the trigger. */
  protected removeTriggerAttribute(
    element: HTMLElement,
    attribute: 'expanded' | 'pressed' | 'label' | 'current' | 'haspopup' | 'controls'
  ) {
    if (!element) return;

    const attr = element.hasAttribute('focusable') ? attribute : `aria-${attribute}`;
    element.removeAttribute(attr);
  }

  /** Generates the template for the dialog. */
  protected popoverBodyTemplate() {
    const hasHeading = this.heading || this.hasSlotController.test('heading');
    return html`
      <div class="pop-over-body-wrapper" part="pop-over-body-wrapper" @transitionend=${this.handleTransitionEnd}>
        <h3 slot="heading" class="heading" part="pop-over-heading" ?hidden=${!hasHeading}>${this.heading}</h3>
        <slot class="body" part="pop-over-body"></slot>
      </div>
    `;
  }

  /** Generates the template for the pop-over. */
  protected override popupControlTemplate() {
    return html`
      <dialog
        class="popup"
        open
        part="popup-base"
        role=${ifDefined(this.contentRole)}
        aria-labelledby="popup-label"
        @transitionend=${this.handleTransitionEnd}
      >
        <span id="popup-label" class="visually-hidden">${this.label}</span>
        ${this.popoverBodyTemplate()} ${this.arrowTemplate()}
      </dialog>
    `;
  }
  protected override render() {
    return html`
      ${this.open && this.anchorEl
        ? html`<div class="overlay" part="pop-over-overlay" @click=${this.handleOverlayClick}></div>`
        : null}
      ${this.popupTemplate()}
    `;
  }
}

export default FluentPopOver;
