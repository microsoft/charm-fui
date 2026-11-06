// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreMenu, type MenuRequestCloseEvent } from '@charm-ux/core';
import styles from './menu.styles.js';

export type { MenuRequestCloseEvent };

/**
 * A menu list displays a list of actions. It is usually rendered inside of the Menu component.
 *
 * @tag fui-menu
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/jFWrkFq61GDdOhPlsz6AtX/Menu?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --menu-bg-color - The background color of the menu.
 * @cssproperty --menu-border-radius - The border radius of the menu.
 * @cssproperty --menu-border-style - The border style of the menu.
 * @cssproperty --menu-min-width - The minimum width of the menu.
 * @cssproperty --menu-max-width - The maximum width of the menu.
 * @cssproperty --menu-popup-padding - The padding inside the menu popup.
 * @cssproperty --menu-shadow - The box shadow of the menu.
 **/

export class FluentMenu extends CoreMenu {
  public static override styles = [...super.styles, styles];
}

export default FluentMenu;
