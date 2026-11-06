// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreBreadcrumbItem } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import { FluentIcon } from '../icon/icon.js';
import styles from './breadcrumb-item.styles.js';

/**
 * Breadcrumb item is meant to be used with breadcrumb. Please refer to breadcrumb for more guidance.
 *
 * @tag fui-breadcrumb-item
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/kFS0a9HlhSRCtSUuZK2g4v/Breadcrumb?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --breadcrumb-item-font-size - The font size of the breadcrumb item.
 * @cssproperty --breadcrumb-item-font-weight - The font weight of the breadcrumb item.
 * @cssproperty --breadcrumb-item-fg-color - The foreground color of the breadcrumb item.
 * @cssproperty --breadcrumb-item-hover-bg-color - The background color when hovered.
 * @cssproperty --breadcrumb-item-hover-fg-color - The foreground color when hovered.
 * @cssproperty --breadcrumb-item-active-bg-color - The background color when active.
 * @cssproperty --breadcrumb-item-active-fg-color - The foreground color when active.
 * @cssproperty --breadcrumb-item-disabled-fg-color - The foreground color when disabled.
 **/
export class FluentBreadcrumbItem extends CoreBreadcrumbItem {
  public static override styles = [...super.styles, styles];

  /** The size of the breadcrumb. */
  @property({ reflect: true }) public size?: 'small' | 'medium' | 'large';

  /** Defines active state of the breadcrumb. */
  @property({ reflect: true, type: Boolean }) public active: boolean = false;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentBreadcrumbItem;
