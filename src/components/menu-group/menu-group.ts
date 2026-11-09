// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreMenuGroup, CoreMenuItem } from '@charm-ux/core';
import { FluentMenu } from '../menu/menu.js';
import { FluentMenuItem } from '../menu-item/menu-item.js';
import styles from './menu-group.styles.js';

/**
 * MenuGroup component that allows grouping of menu items with optional selection behavior.
 *
 * @tag fui-menu-group
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/jFWrkFq61GDdOhPlsz6AtX/Menu?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency menu-item
 *
 * @cssproperty --menu-group-heading-padding-x - The horizontal padding of the menu group heading.
 * @cssproperty --menu-group-heading-padding-y - The vertical padding of the menu group heading.
 * @cssproperty --menu-group-heading-size - The font size of the menu group heading.
 * @cssproperty --menu-group-heading-weight - The font weight of the menu group heading.
 * @cssproperty --menu-group-heading-line-height - The line height of the menu group heading.
 * @cssproperty --menu-group-heading-margin - The margin of the menu group heading.
 * @cssproperty --menu-group-base-padding-x - The horizontal padding of the menu group base.
 * @cssproperty --menu-group-base-padding-y - The vertical padding of the menu group base.
 *
 * @event menu-group-select - Emitted when a menu item is selected within the group.
 **/
export class FluentMenuGroup extends CoreMenuGroup {
  public static override styles = [...super.styles, styles];
  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentMenuItem];
  }

  /** Handles selection behavior based on group type. */
  protected override handleSelection(event: Event) {
    if (!this.select) return;

    const target = event.target as CoreMenuItem;
    if (!this.menuItems.includes(target)) return;

    if (this.select === 'single' && target.role === 'menuitemradio') {
      if (this.selectedItem && this.selectedItem !== target) {
        this.selectedItem.removeAttribute('checked');
      }
      this.selectedItem = target;
      this.selectedItem.setAttribute('checked', '');
    } else if (this.select === 'multiple' && target.role === 'menuitemcheckbox') {
      if (target.hasAttribute('checked')) {
        target.removeAttribute('checked');
      } else {
        target.setAttribute('checked', '');
      }
      const menu = target.closest('[menu]') as FluentMenu;
      if (menu) {
        requestAnimationFrame(() => {
          menu.open = true;
        });
      }
    }

    this.emit('menu-group-select', { detail: { selectedItem: target } });
  }
}

export interface SelectedMenuItem {
  selectedItem: FluentMenuItem;
}

export default FluentMenuGroup;
