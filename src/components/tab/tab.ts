// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreTab } from '@charm-ux/core';
import styles from './tab.styles.js';

/**
 * Tab is a sub element that is used within Tabs. This sub components represents the clickable options that a end user may choose from.
 *
 * @tag fui-tab
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/dK5AnDvvnSTWV9lduQWeDk/TabList?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --tab-hover-indicator-active-bg-color - The background color of the hover indicator when the tab is active.
 * @cssproperty --tab-hover-indicator-bg-color - The background color of the hover indicator when the tab is hovered.
 * @cssproperty --tab-hover-indicator-border-radius - The border radius of the hover indicator.
 * @cssproperty --tab-hover-indicator-thickness - The thickness of the hover indicator.
 * @cssproperty --tab-fg-color - The foreground color of the tab.
 * @cssproperty --tab-active-fg-color - The foreground color when the tab is active.
 * @cssproperty --tab-disabled-fg-color - The foreground color when the tab is disabled.
 * @cssproperty --tab-hover-fg-color - The foreground color when the tab is hovered.
 **/
export class FluentTab extends CoreTab {
  public static override styles = [...super.styles, styles];

  public override connectedCallback() {
    super.connectedCallback();
    requestAnimationFrame(() => this.updateStrokeWidth());
  }

  /** Updates the stroke width of the selected tab based on current font size */
  protected updateStrokeWidth() {
    const fontSize = window.getComputedStyle(this).fontSize;
    const strokeWidth = parseFloat(fontSize) / 20; //arbitrary 20, can be adjusted based on design needs
    this.style.setProperty('--tab-text-stroke-width', `${strokeWidth}px`);
  }
}

export default FluentTab;
