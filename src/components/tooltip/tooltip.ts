// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CoreTooltip } from '@charm-ux/core';
import styles from './tooltip.styles.js';

/**
 * Tooltips display informative text when users hover over, focus on, or tap an element.
 *
 * @tag fui-tooltip
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/oWREK4WSewfj6WfzBp0I4N/Tooltip?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --tooltip-arrow-border-color - The border color of the tooltip arrow.
 * @cssproperty --tooltip-arrow-size - The size of the tooltip arrow.
 * @cssproperty --tooltip-bg-color - The background color of the tooltip.
 * @cssproperty --tooltip-border-color - The border color of the tooltip.
 * @cssproperty --tooltip-border-radius - The border radius of the tooltip.
 * @cssproperty --tooltip-drop-shadow - The drop shadow of the tooltip.
 * @cssproperty --tooltip-fg-color - The foreground color of the tooltip.
 * @cssproperty --tooltip-hide-delay - The delay before the tooltip hides.
 * @cssproperty --tooltip-max-width - The maximum width of the tooltip.
 * @cssproperty --tooltip-padding - The padding of the tooltip.
 * @cssproperty --tooltip-padding-x - The horizontal padding of the tooltip.
 * @cssproperty --tooltip-padding-y - The vertical padding of the tooltip.
 * @cssproperty --tooltip-show-delay - The delay before the tooltip shows.
 * @cssproperty --tooltip-transition-in - The transition for showing the tooltip.
 * @cssproperty --tooltip-transition-out - The transition for hiding the tooltip.
 *
 */
export class FluentTooltip extends CoreTooltip {
  public static override styles = [...super.styles, styles];

  /** The tooltip's visual appearance. */
  @property({ type: String, reflect: true })
  public appearance?: 'inverted' | 'normal';

  public override connectedCallback(): void {
    super.connectedCallback();
    this.distance = 8;
  }
}

export default FluentTooltip;
