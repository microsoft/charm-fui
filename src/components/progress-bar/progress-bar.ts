// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreProgressBar } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import styles from './progress-bar.styles.js';

/**
 * Progress bar is used to visualize a known percentage value (determinate) or to represent an unspecified wait time (indeterminate).
 *
 * @tag fui-progress-bar
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/FTmzcDfWNwjzwv1ENsLWy4/ProgressBar?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --progress-bar-animation - The animation for the indeterminate state.
 * @cssproperty --progress-bar-border-radius - The border radius of the progress bar.
 * @cssproperty --progress-bar-height - The height of the progress bar.
 * @cssproperty --progress-bar-icon-color - The color of the validation icon.
 * @cssproperty --progress-bar-indicator-color - The color of the progress indicator.
 * @cssproperty --progress-bar-track-color - The color of the progress track.
 **/
export class FluentProgressBar extends CoreProgressBar {
  public static override styles = [...super.styles, styles];

  /** The shape of the bar and track.*/
  @property({ reflect: true }) public shape?: 'rounded' | 'square';

  /** The thickness of the progress bar.*/
  @property({ reflect: true }) public thickness?: 'medium' | 'large';

  /** Defines the color theme of the progress bar. */
  @property({ reflect: true }) public color?: 'brand' | 'error' | 'warning' | 'success';
}

export default FluentProgressBar;
