// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreDisclosure } from '@charm-ux/core';
import styles from './disclosure.styles.js';

/**
 * Disclosure is used for composing collapsible components.
 *
 * @tag fui-disclosure
 * @since 1.0.0
 * @status early-release
 *
 * @slot - default - Content to be toggled.
 * @slot - trigger - Slot to provide a trigger to automatically toggle expandable region.
 *
 * @csspart disclosure-base - The component's base wrapper.
 * @csspart disclosure-content - Wrapper around the main slotted content.
 *
 * @cssproperty --disclosure-gap - controls the space between the trigger and the expandable content.
 * @cssproperty --disclosure-content-border - controls the border styles of expanded region.
 * @cssproperty --disclosure-content-border-radius - controls the border styles of expanded region.
 * @cssproperty --disclosure-bg-color - controls the background color of the expanded region.
 * @cssproperty --disclosure-fg-color - controls the text color of the expanded region.
 * @cssproperty --disclosure-closed-max-height - controls the height of the collapsed region when it's closed (default is 0).
 * @cssproperty --disclosure-opened-max-height - controls the height of the collapsed region when it's opened.
 * @cssproperty --disclosure-open-transition - Transition for the content when opening.
 * @cssproperty --disclosure-close-transition - Transition for the content when closing,
 *
 * @event disclosure-show - Emitted when the disclosure begins to show.
 * @event disclosure-after-show - Emitted after the disclosure has shown and all animations are complete.
 * @event disclosure-hide - Emitted when the disclosure begins to hide.
 * @event disclosure-after-hide - Emitted after the disclosure has hidden and all animations are complete.
 **/

export class FluentDisclosure extends CoreDisclosure {
  public static override styles = [...super.styles, styles];
}

export default FluentDisclosure;
