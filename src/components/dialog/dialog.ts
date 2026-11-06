// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { type PropertyValues } from 'lit';
import { CharmElement, CoreDialog, DialogRequestCloseEvent } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import { FocusTrapController } from '../../controller/focus-trap.js';
import FluentIcon from '../icon/icon.js';
import styles from './dialog.styles.js';

export type { DialogRequestCloseEvent };

/**
 * Dialog is a window overlaid on either the primary window or another dialog window. Windows under a modal dialog are inert. That is, users cannot interact with content outside an active dialog window. Inert content outside an active dialog is typically visually obscured or dimmed so it is difficult to discern, and in some implementations, attempts to interact with the inert content cause the dialog to close.
 *
 * @tag fui-dialog
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/jtF47yOXDxkI00ZkydE999/Dialog?m=auto
 *
 * @dependency icon
 *
 * @cssproperty --dialog-backdrop-color - The backdrop overlay color.
 * @cssproperty --dialog-bg-color - The background color of the dialog.
 * @cssproperty --dialog-border-color - The border color of the dialog.
 * @cssproperty --dialog-border-radius - The border radius of the dialog.
 * @cssproperty --dialog-close-button-active-bg-color - The close button background color when active.
 * @cssproperty --dialog-close-button-active-fg-color - The close button foreground color when active.
 * @cssproperty --dialog-close-button-bg-color - The close button background color.
 * @cssproperty --dialog-close-button-border-color - The close button border color.
 * @cssproperty --dialog-close-button-border-radius - The close button border radius.
 * @cssproperty --dialog-close-button-fg-color - The close button foreground color.
 * @cssproperty --dialog-close-button-focus-bg-color - The close button background color when focused.
 * @cssproperty --dialog-close-button-focus-fg-color - The close button foreground color when focused.
 * @cssproperty --dialog-close-button-hover-bg-color - The close button background color when hovered.
 * @cssproperty --dialog-close-button-hover-fg-color - The close button foreground color when hovered.
 * @cssproperty --dialog-fg-color - The foreground color of the dialog.
 * @cssproperty --dialog-max-width - The maximum width of the dialog.
 * @cssproperty --dialog-padding-x - The horizontal padding of the dialog.
 * @cssproperty --dialog-padding-y - The vertical padding of the dialog.
 * @cssproperty --dialog-shadow - The box shadow of the dialog.
 * @cssproperty --dialog-size - The current size of the dialog.
 * @cssproperty --dialog-size-full - The size of the dialog when the `size` is full.
 * @cssproperty --dialog-size-large - The size of the dialog when the `size` is large.
 * @cssproperty --dialog-size-medium - The size of the dialog when the `size` is medium.
 * @cssproperty --dialog-size-small - The size of the dialog when the `size` is small.
 * @cssproperty --dialog-transition - The transition applied to the dialog.
 **/
export class FluentDialog extends CoreDialog {
  public static override styles = [...super.styles, styles];

  /** Keeps keyboard focus within the dialog while it is open. */
  @property({ attribute: 'trap-focus', type: Boolean })
  public trapFocus = false;

  protected readonly focusTrapController = new FocusTrapController(this);

  /** The size of the dialog when the `position` is not center. */
  @property({ reflect: true }) public size?: 'small' | 'medium' | 'large' | 'full';

  protected override onOpenChange(open: boolean) {
    if (open && this.trapFocus) {
      this.focusTrapController.activate();
    } else if (!open) {
      this.focusTrapController.deactivate();
    }

    super.onOpenChange(open);
  }

  protected override updated(changedProperties: PropertyValues) {
    super.updated(changedProperties);

    if (!this.open || !changedProperties.has('trapFocus')) return;

    if (this.trapFocus) {
      this.focusTrapController.activate();
    } else {
      this.focusTrapController.deactivate();
    }
  }

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentDialog;
