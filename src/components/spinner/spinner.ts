// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreSpinner } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import styles from './spinner.styles.js';

/**
 * A spinner alerts a user that content is being loaded or processed and they should wait for the activity to complete.
 *
 * @tag fui-spinner
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/6kXOvdH8mTflgW2lGFYaEq/Spinner?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --spinner-gap - The gap between the spinner and its label.
 * @cssproperty --spinner-image-animation - The animation for the spinner image.
 * @cssproperty --spinner-indicator-animation - The animation for the spinner indicator.
 * @cssproperty --spinner-indicator-color - The color of the spinner indicator.
 * @cssproperty --spinner-label-color - The color of the spinner label.
 * @cssproperty --spinner-label-font-size - The font size of the spinner label.
 * @cssproperty --spinner-label-font-weight - The font weight of the spinner label.
 * @cssproperty --spinner-ring-size - The size of the spinner ring.
 * @cssproperty --spinner-stroke-dasharray - The stroke dash array of the spinner.
 * @cssproperty --spinner-stroke-dashoffset - The stroke dash offset of the spinner.
 * @cssproperty --spinner-track-color - The color of the spinner track.
 * @cssproperty --spinner-track-width - The width of the spinner track.
 **/
export class FluentSpinner extends CoreSpinner {
  public static override styles = [...super.styles, styles];

  /** Controls the size of the spinner. */
  @property({ reflect: true })
  public size?: 'extra-tiny' | 'tiny' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'huge';

  /** Controls the appearance of the spinner. */
  @property({ reflect: true })
  public appearance?: 'primary' | 'inverted';

  public override connectedCallback(): void {
    super.connectedCallback();
    this.labelPosition = 'after';
  }
}

export default FluentSpinner;
