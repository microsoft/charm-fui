// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreMenuItem } from '@charm-ux/core';
import { FluentIcon } from '../icon/icon.js';
import styles from './menu-item.styles.js';

/**
 * Menu items are used to compose menus and are intended to be used with the menu component.
 *
 * @tag fui-menu-item
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/jFWrkFq61GDdOhPlsz6AtX/Menu?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --menu-item-active-bg-color - The background color when active.
 * @cssproperty --menu-item-active-fg-color - The foreground color when active.
 * @cssproperty --menu-item-bg-color - The background color of the menu item.
 * @cssproperty --menu-item-border-radius - The border radius of the menu item.
 * @cssproperty --menu-item-disabled-bg-color - The background color when disabled.
 * @cssproperty --menu-item-disabled-fg-color - The foreground color when disabled.
 * @cssproperty --menu-item-fg-color - The foreground color of the menu item.
 * @cssproperty --menu-item-focus-outline-color - The outline color when focused.
 * @cssproperty --menu-item-focus-outline-offset - The outline offset when focused.
 * @cssproperty --menu-item-hover-bg-color - The background color when hovered.
 * @cssproperty --menu-item-hover-fg-color - The foreground color when hovered.
 * @cssproperty --menu-item-padding-x - The horizontal padding of the menu item.
 * @cssproperty --menu-item-padding-y - The vertical padding of the menu item.
 **/
export class FluentMenuItem extends CoreMenuItem {
  public static override styles = [...super.styles, styles];
  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentMenuItem;
