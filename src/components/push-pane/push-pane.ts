// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CharmElement, CorePushPane } from '@charm-ux/core';
import FluentIcon from '../icon/icon.js';
import styles from './push-pane.styles.js';

export type { PushPaneRequestCloseEvent } from '@charm-ux/core';

/**
 * Push pane is an inline drawer. Push Panes add a non-overlaying section to a page and are used when all of the page content needs to remain in view. Generally, push panes are used to provide additional context, for example, when combined with a table, a push-pane can be used to toggle additional information about the currently selected item.
 *
 * @tag fui-push-pane
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/V2sDk36xZfp8tFhb53DfsT/Drawer-(Overlay-%26-Inline)?node-id=317-111659&t=l2ZYgK3gBqH3Q0p8-1
 *
 * @dependency icon
 *
 * @cssproperty --push-pane-body-margin-bottom - The bottom margin of the push pane body.
 * @cssproperty --push-pane-body-margin-inline - The inline margin of the push pane body.
 * @cssproperty --push-pane-body-margin-top - The top margin of the push pane body.
 * @cssproperty --push-pane-body-padding-x - The horizontal padding of the push pane body.
 * @cssproperty --push-pane-body-padding-y - The vertical padding of the push pane body.
 * @cssproperty --push-pane-close-button-active-bg-color - The close button background color when active.
 * @cssproperty --push-pane-close-button-active-fg-color - The close button foreground color when active.
 * @cssproperty --push-pane-close-button-bg-color - The close button background color.
 * @cssproperty --push-pane-close-button-border-color - The close button border color.
 * @cssproperty --push-pane-close-button-fg-color - The close button foreground color.
 * @cssproperty --push-pane-close-button-focus-bg-color - The close button background color when focused.
 * @cssproperty --push-pane-close-button-focus-fg-color - The close button foreground color when focused.
 * @cssproperty --push-pane-close-button-hover-bg-color - The close button background color when hovered.
 * @cssproperty --push-pane-close-button-hover-fg-color - The close button foreground color when hovered.
 * @cssproperty --push-pane-content-margin-top - The top margin of the push pane content.
 * @cssproperty --push-pane-fg-color - The foreground color of the push pane.
 * @cssproperty --push-pane-footer-button-gap - The gap between footer buttons.
 * @cssproperty --push-pane-size - The current size of the push pane.
 * @cssproperty --push-pane-size-full - The push pane size when `size` is full.
 * @cssproperty --push-pane-size-large - The push pane size when `size` is large.
 * @cssproperty --push-pane-size-medium - The push pane size when `size` is medium.
 * @cssproperty --push-pane-size-small - The push pane size when `size` is small.
 * @cssproperty --push-pane-toolbar-button-gap - The gap between toolbar buttons.
 * @cssproperty --push-pane-transition - The transition applied to the push pane.
 **/
export class FluentPushPane extends CorePushPane {
  public static override styles = [...super.styles, styles];

  /** The size of the push pane. */
  @property({ reflect: true }) public size?: 'small' | 'medium' | 'large' | 'full';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentPushPane;
