// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreOverflow } from '@charm-ux/core';
import Button from '../button/button.js';
import Icon from '../icon/icon.js';
import Menu from '../menu/menu.js';
import MenuItem from '../menu-item/menu-item.js';
import styles from './overflow.styles.js';

/**
 * The Overflow component enables users to create overflow experiences with any component. Overflow will detect and hide overflowing elements in DOM and manage the overflow state.
 *
 * @tag fui-overflow
 * @since 1.0.0
 * @status early-release
 *
 * @dependency button
 * @dependency icon
 * @dependency menu
 * @dependency menu-item
 **/
export class FluentOverflow extends CoreOverflow {
  public static override styles = [...super.styles, styles];

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Button, Icon, Menu, MenuItem];
  }
}

export default FluentOverflow;
