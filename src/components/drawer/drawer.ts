// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import { CharmElement } from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import CharmDismissibleElement from '@charm-ux/core/dist/base/dismissible-element/charm-dismissible-element.js';
import { HasSlotController } from '@charm-ux/core';
import { live } from 'lit/directives/live.js';
import { FluentDialog } from '../dialog/dialog.js';
import { FluentPushPane } from '../push-pane/push-pane.js';
import { FluentIcon } from '../icon/icon.js';
import styles from './drawer.styles.js';

export type { DialogRequestCloseEvent } from '@charm-ux/core';

/**
 * The Drawer gives users a quick entry point to configuration and information. It should be used when retaining context is beneficial to users.
 *
 * @tag fui-drawer
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/V2sDk36xZfp8tFhb53DfsT/Drawer-(Overlay-%26-Inline)?node-id=317-111659&t=l2ZYgK3gBqH3Q0p8-1
 *
 * @cssproperty --drawer-dialog-header-flex-direction - The flex direction of the dialog header.
 * @cssproperty --drawer-padding-x - The padding on the x-axis of the drawer.
 * @cssproperty --drawer-padding-y - The padding on the y-axis of the drawer.
 * @cssproperty --drawer-bg-color - The background color of the drawer.
 * @cssproperty --drawer-fg-color - The foreground color of the drawer.
 * @cssproperty --drawer-body-font-size - The font size of the drawer body.
 * @cssproperty --drawer-body-font-weight - The font weight of the drawer body.
 * @cssproperty --drawer-body-height - The height of the drawer body.
 * @cssproperty --drawer-body-line-height - The line height of the drawer body.
 * @cssproperty --drawer-header-font-size - The font size of the drawer header.
 * @cssproperty --drawer-header-font-weight - The font weight of the drawer header.
 * @cssproperty --drawer-header-line-height - The line height of the drawer header.
 * @cssproperty --drawer-body-spacing-top - Spacing between drawer header and body.
 * @cssproperty --drawer-dialog-toolbar-height - The height of the dialog toolbar.
 * @cssproperty --drawer-push-pane-body-margin-inline - The margin on the inline axis of the push pane body.
 * @cssproperty --drawer-push-pane-closed-button - The display of the push pane close button.
 * @cssproperty --drawer-dialog-backdrop-color - The backdrop color of the dialog.
 *
 * @dependency icon
 * @dependency dialog
 * @dependency push-pane
 *
 * @event drawer-show - Emitted when the drawer opens.
 * @event drawer-after-show - Emitted after the drawer opens and all transitions are complete.
 * @event drawer-hide - Emitted when the drawer closes.
 * @event drawer-after-hide - Emitted after the drawer closes and all transitions are complete.
 * @event {DialogRequestCloseEvent} drawer-request-close - Emitted when the user attempts to close the dialog. If the event is canceled, the dialog will not close.
 *
 * @csspart drawer-overlay - The dialog element.
 * @csspart drawer-inline - The push pane element.
 *
 **/

export class FluentDrawer extends CharmDismissibleElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'drawer';

  /** The label for the push pane close button. */
  @property({ attribute: 'close-button-label', reflect: true })
  public closeButtonLabel?: string;

  /** Controls the size of the drawer. */
  @property({ reflect: true })
  public size?: 'small' | 'medium' | 'large' | 'full';

  /** Position of the dialog. */
  @property({ reflect: true })
  public position?: 'start' | 'end' | 'bottom';

  /** The heading to display at the top of the pane opposite the close button. */
  @property({ reflect: true })
  public heading?: string;

  /** Indicates whether or not the component is inline. */
  @property({ type: Boolean, reflect: true })
  public inline?: boolean;

  /** Hides the close button when it is not focused. */
  @property({ type: Boolean, attribute: 'hide-close-button', reflect: true })
  public hideCloseButton?: boolean;

  /** Removes the header. This will also remove the default close button. If using prevent default on drawer-request-close please provide a way for the user to close the drawer. */
  @property({ attribute: 'no-header', type: Boolean, reflect: true })
  public noHeader?: boolean;

  @query('.inline-drawer')
  protected pane?: FluentPushPane;

  @query('.overlay-drawer')
  protected panel?: FluentDialog;

  protected readonly hasSlotController = new HasSlotController(this, 'actions', 'footer');

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon, FluentDialog, FluentPushPane];
  }

  // Use dialogs show/hide methods to allow transition to complete
  public override set open(value: boolean) {
    const wasOpen = this._open;
    super.open = value;
    if (!this.inline) {
      if (value && !wasOpen) {
        // Show dialog
        this.panel?.show();
      } else if (!value && wasOpen) {
        // Hide dialog
        this.panel?.hide();
      }
    }
  }
  // Must override getter when setter is overridden
  public override get open() {
    return this._open;
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('dialog-hide', e => this.handleHide(e));
    this.addEventListener('push-pane-hide', e => this.handleHide(e));
    this.addEventListener('dialog-after-hide', e => this.handleAfterHide(e));
    this.addEventListener('push-pane-after-hide', e => this.handleAfterHide(e));

    this.addEventListener('push-pane-show', e => this.handleShow(e));
    this.addEventListener('dialog-after-show', e => this.handleAfterShow(e));
    this.addEventListener('push-pane-after-show', e => this.handleAfterShow(e));

    this.addEventListener('dialog-request-close', e => this.handleRequestClose(e as CustomEvent));
  }

  protected handleRequestClose(e: CustomEvent) {
    e.stopPropagation();
    this.emitRequestClose((e.detail as { source?: string })?.source ?? 'close');
  }

  protected handleHide(e: Event) {
    this.open = false;
    e.stopPropagation();
  }

  protected handleAfterHide(e: Event) {
    e.stopPropagation();
    this.emitScopedEvent('after-hide');
  }

  protected handleShow(e: Event) {
    this.open = true;
    e.stopPropagation();
  }

  protected handleAfterShow(e: Event) {
    e.stopPropagation();
    this.emitScopedEvent('after-show');
  }

  /** Generates the template for the inline drawer by using the push pane component. */
  protected pushPaneTemplate() {
    return html`
     <${this.scope.tag('push-pane')}
        class="inline-drawer"
        part="drawer-inline"
        exportparts="drawer-inline"
        size=${this.size ?? 'medium'}
        position=${this.position ?? 'start'}
        heading=${this.heading}
        close-button-label=${this.closeButtonLabel}
        ?open=${this._open}
        ?no-header=${this.noHeader}
        ?hide-close-button=${this.hideCloseButton}
      >
        <slot name="heading" slot="heading"></slot>
        ${this.hasSlotController.hasNamedSlot('actions') ? html`<slot name="actions" slot="actions"></slot>` : ''}
        <slot></slot>
        <slot name="footer" slot="footer"></slot>
      </${this.scope.tag('push-pane')}>
    `;
  }

  /** Generates the template for the overlay drawer by using the dialog component. */
  protected panelTemplate() {
    return html`
     <${this.scope.tag('dialog')}
        class="overlay-drawer"
        part="drawer-overlay"
        exportparts="drawer-overlay"
        size=${this.size ?? 'medium'}
        position=${this.position ?? 'start'}
        heading=${live(this.heading)}
        close-button-label=${this.closeButtonLabel}
        ?hide-close-button=${this.hideCloseButton}
        ?no-header=${this.noHeader}
      >
        <slot name="heading" slot="heading"></slot>
        ${this.hasSlotController.hasNamedSlot('actions') ? html`<slot name="actions" slot="actions"></slot>` : ''}
        <slot></slot>
        <slot name="footer" slot="footer"></slot>
      </${this.scope.tag('dialog')}>
      `;
  }

  /** Generates the template for the drawer. */
  protected drawerTemplate() {
    return this.inline ? this.pushPaneTemplate() : this.panelTemplate();
  }

  protected override render() {
    return this.drawerTemplate();
  }
}

export default FluentDrawer;
